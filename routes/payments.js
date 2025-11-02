// backend/routes/payments.js
import express from "express";
import Web3 from "web3";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import CarbonCredit from "../models/CarbonCredit.js";

dotenv.config();
const router = express.Router();

// Load environment variables
const { WEB3_PROVIDER, TOKEN_CONTRACT_ADDRESS, NFT_CONTRACT_ADDRESS, PRIVATE_KEY, JWT_SECRET } = process.env;

// Initialize web3 instance
const web3 = new Web3(new Web3.providers.HttpProvider(WEB3_PROVIDER));

// Load ABI files (these should be in backend/utils or compiled by Hardhat)
import tokenABI from "../utils/CarbonTokenABI.json" assert { type: "json" };
import nftABI from "../utils/FarmerNFTABI.json" assert { type: "json" };

const tokenContract = new web3.eth.Contract(tokenABI, TOKEN_CONTRACT_ADDRESS);
const nftContract = new web3.eth.Contract(nftABI, NFT_CONTRACT_ADDRESS);

// Middleware: verify JWT
const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(403).json({ message: "Missing authorization header" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

/**
 * @route POST /api/payments/reward
 * @desc Reward farmer with RegeTokens for verified carbon credits
 * @access Private
 */
router.post("/reward", authenticate, async (req, res) => {
  try {
    const { userId, carbonCreditId } = req.body;

    const user = await User.findById(userId);
    const credit = await CarbonCredit.findById(carbonCreditId);
    if (!user || !credit) return res.status(404).json({ message: "User or Carbon Credit not found" });

    const rewardTokens = credit.amount * 10; // 1 credit = 10 tokens
    const sender = web3.eth.accounts.privateKeyToAccount(PRIVATE_KEY);
    web3.eth.accounts.wallet.add(sender);

    const tx = tokenContract.methods.transfer(user.walletAddress, web3.utils.toWei(rewardTokens.toString(), "ether"));
    const gas = await tx.estimateGas({ from: sender.address });
    const receipt = await tx.send({ from: sender.address, gas });

    // Update user rewards in DB
    user.tokensEarned = (user.tokensEarned || 0) + rewardTokens;
    await user.save();

    return res.json({
      message: `Rewarded ${rewardTokens} RegeTokens to ${user.name}`,
      transactionHash: receipt.transactionHash,
    });
  } catch (err) {
    console.error("Error rewarding tokens:", err);
    res.status(500).json({ message: "Failed to process reward", error: err.message });
  }
});

/**
 * @route POST /api/payments/mint-nft
 * @desc Mint NFT as sustainability certificate for the farmer
 * @access Private
 */
router.post("/mint-nft", authenticate, async (req, res) => {
  try {
    const { userId, metadataURI } = req.body;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const sender = web3.eth.accounts.privateKeyToAccount(PRIVATE_KEY);
    web3.eth.accounts.wallet.add(sender);

    const tx = nftContract.methods.safeMint(user.walletAddress, metadataURI);
    const gas = await tx.estimateGas({ from: sender.address });
    const receipt = await tx.send({ from: sender.address, gas });

    // Save NFT record to user profile
    user.nftCertificates = user.nftCertificates || [];
    user.nftCertificates.push({
      tokenId: receipt.events.Transfer.returnValues.tokenId,
      metadataURI,
      txHash: receipt.transactionHash,
    });
    await user.save();

    res.json({
      message: `NFT minted successfully for
    ${user.name}`,
      tokenId: receipt.events.Transfer.returnValues.tokenId,
      transactionHash: receipt.transactionHash,
    });
  } catch (err) {
    console.error("Error minting NFT:", err);
    res.status(500).json({ message: "Failed to mint NFT", error: err.message });
  }
});

router.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

export default router;
