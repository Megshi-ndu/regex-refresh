// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;


import "@openzeppelin/contracts/token/ERC20/ERC20.sol";


contract CarbonToken is ERC20 {
address public admin;
constructor() ERC20("RegeFresh Token", "RFT") {
admin = msg.sender;
_mint(msg.sender, 1000000 * 10 ** decimals());
}


function mintReward(address to, uint256 amount) external {
require(msg.sender == admin, "only admin");
_mint(to, amount);
}
}