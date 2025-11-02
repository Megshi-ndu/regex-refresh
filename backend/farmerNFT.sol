// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;


import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";


contract FarmerNFT is ERC721, Ownable {
uint256 public nextId;
mapping(uint256 => string) public tokenURIMap;


constructor() ERC721("RegeFresh Farmer NFT", "RFN") {}


function mintFor(address to, string memory metadataUri) external onlyOwner returns (uint256) {
uint256 id = ++nextId;