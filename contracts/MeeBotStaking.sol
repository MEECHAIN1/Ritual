// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MeeBotStaking is Ownable {
    IERC721 public nft;

    struct Stake {
        uint256 tokenId;
        uint256 stakedAt;
    }

    mapping(address => Stake[]) public userStakes;

    constructor(address _nft) Ownable(msg.sender) {
        nft = IERC721(_nft);
    }

    function stake(uint256 tokenId) external {
        nft.transferFrom(msg.sender, address(this), tokenId);
        userStakes[msg.sender].push(Stake(tokenId, block.timestamp));
    }

    function unstake(uint256 index) external {
        Stake memory s = userStakes[msg.sender][index];
        nft.transferFrom(address(this), msg.sender, s.tokenId);
        
        userStakes[msg.sender][index] = userStakes[msg.sender][userStakes[msg.sender].length - 1];
        userStakes[msg.sender].pop();
    }

    function getStakes(address user) external view returns (Stake[] memory) {
        return userStakes[user];
    }
}
