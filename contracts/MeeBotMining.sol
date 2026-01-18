// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract MeeBotMining is ERC20, Ownable, ReentrancyGuard {
    uint256 public constant MINE_RATE = 10 * 10**18; // ขุดได้ 10 MCB ต่อ 1 Block

    struct Miner {
        uint256 lastUpdateBlock;
        uint256 accumulatedRewards;
        bool isMining;
    }

    mapping(address => Miner) public miners;

    event StartedMining(address indexed user, uint256 startBlock);
    event ClaimedRewards(address indexed user, uint256 amount);

    constructor() ERC20("MeeCoin", "MCB") Ownable(msg.sender) {}

    // ⛏️ ฟังก์ชันเริ่มขุด
    function startMining() external {
        require(!miners[msg.sender].isMining, "Already mining!");

        miners[msg.sender].lastUpdateBlock = block.number;
        miners[msg.sender].isMining = true;

        emit StartedMining(msg.sender, block.number);
    }

    // 💰 ฟังก์ชันคำนวณเหรียญที่ค้างจ่าย
    function pendingRewards(address _user) public view returns (uint256) {
        Miner storage miner = miners[_user];
        if (!miner.isMining) return 0;

        uint256 blocksPassed = block.number - miner.lastUpdateBlock;
        return blocksPassed * MINE_RATE;
    }

    // 🎁 กดรับเหรียญที่ขุดได้
    function claim() external nonReentrant {
        uint256 reward = pendingRewards(msg.sender);
        require(reward > 0, "No rewards to claim");

        miners[msg.sender].lastUpdateBlock = block.number;
        _mint(msg.sender, reward);

        emit ClaimedRewards(msg.sender, reward);
    }
}