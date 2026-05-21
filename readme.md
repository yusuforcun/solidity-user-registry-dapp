# User Registry DApp

A Full-Stack Decentralized Application (DApp) that enables users to register and manage their identity profiles (Name and Age) directly on the Ethereum blockchain. Built with Solidity, JavaScript (Ethers.js v6), and plain HTML/CSS.

## Core Concepts Covered
* **Structs:** Grouping user profile attributes (`name`, `age`, `isRegistered`) into a single custom data type.
* **Mappings:** Binding user cüzdan addresses to their respective profile structures (`mapping(address => User)`).
* **Identity Management:** Implementing state-changing functions for user registration and view functions for fetching profile data.
* **Full-Stack Blockchain Integration:** Handling structural data return types dynamically on the frontend via Ethers.js v6.

## Tech Stack
* **Smart Contract:** Solidity `>=0.8.2 <0.9.0`
* **Frontend:** HTML5, CSS3
* **Blockchain Library:** Ethers.js (v6 CDN)
* **Wallet Integration:** MetaMask (Sepolia Testnet)

## Project Structure
```text
solidity-counter-dapp/
├── contract/
│   └── contract.sol      # Solidity Smart Contract
├── script/
│   └── app.js            # Web3 & Ethers.js Logic
├── index.html            # Main UI and Styling
└── readme.md             # Project Documentation