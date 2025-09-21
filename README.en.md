# 📚 Complete Guide: Interacting with Smart Contracts using TypeScript

**For beginners in Web3, Smart Contracts, and TypeScript**

> 🎯 **Objective**: Learn how to interact with a smart contract deployed on a local blockchain using TypeScript and ethers.js
> 
> ⚡ **In a hurry?** Go to [QUICKSTART.en.md](QUICKSTART.en.md) for quick copy-paste commands.

## 🌟 What will you learn in this project?

- 🔗 **Basic Blockchain**: How a local blockchain works
- 💡 **Smart Contracts**: What they are and how to interact with them
- 📝 **TypeScript**: Typed programming for Web3
- 🛠️ **Ethers.js**: The most popular library for interacting with Ethereum
- 🧪 **Testing**: How to test interactions with contracts
- 🚀 **Local Development**: Using tools like Anvil for development

## 🤔 Basic Concepts (Read this if you are a beginner)

### What is a Smart Contract?
A **smart contract** is a program that runs on the blockchain. It's like a traditional application, but:
- ✅ **Decentralized**: It does not depend on a central server
- ✅ **Immutable**: Once deployed, it cannot be easily changed
- ✅ **Transparent**: All code is publicly visible
- ✅ **Automatic**: It executes automatically when conditions are met

### What is Ethers.js?
**Ethers.js** is a JavaScript/TypeScript library that allows us to:
- 🔌 Connect to the blockchain
- 📞 Call functions of smart contracts
- 💸 Send transactions
- 👁️ Read data from the blockchain

### What is TypeScript?
**TypeScript** is JavaScript with types, which helps us to:
- 🛡️ Prevent common errors
- 📖 Have better code documentation
- 🔍 Smart autocompletion in the editor

### What is a Local Blockchain?
It is a blockchain that runs on your computer for development, like Anvil or Hardhat. It allows you to:
- ⚡ Fast tests (no need to wait for confirmations)
- 💰 Free ETH for testing
- 🔄 Reset the state whenever you want

## 📋 Prerequisites

### 🔧 Required Software

1. **Node.js** (version 16 or higher)
   - **What is it?**: JavaScript runtime that allows us to run JS code outside the browser
   - **Why?**: Necessary to run TypeScript and npm
   - **Installation on Linux Mint/Ubuntu**:
     ```bash
     sudo apt update
     sudo apt install nodejs npm
     ```
   - **Verify installation**:
     ```bash
     node --version  # Should show v16.x.x or higher
     npm --version   # Should show the npm version
     ```

2. **A Local Blockchain** running at `http://127.0.0.1:8545`
   - **What are the options?**:
     - **Anvil** (recommended - part of Foundry)
     - **Hardhat Network**
     - **Ganache**
   - **How to start Anvil?**:
     ```bash
     # If you have Foundry installed:
     anvil
     ```

3. **The deployed Storage Contract**
   - **Current address**: `0x5FbDB2315678afecb367f032d93F642f64180aa3`
   - **Deployer account**: `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`
   - **Private key (ONLY for development)**: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`

### 🔐 Important Security Note
> ⚠️ **WARNING**: The private keys included in this project are for local development ONLY. 
> **NEVER** use them on mainnet or with real money. They are well-known public keys.

## 🚀 Step-by-Step Installation and Configuration

### Step 1: Verify Requirements

**1.1 Verify Node.js and npm**
```bash
node --version
npm --version
```

**What should I see?**
```
# Expected output example:
v20.19.2    # or any version 16+
11.5.2      # npm version
```

**If you don't have Node.js installed:**
```bash
# On Linux Mint/Ubuntu:
sudo apt update
sudo apt install nodejs npm

# Verify again:
node --version && npm --version
```

**1.2 Verify that your local blockchain is running**
```bash
# This command will check if there is a blockchain on port 8545
curl -X POST -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}' \
  http://127.0.0.1:8545
```

**What should I see?**
```json
{"jsonrpc":"2.0","id":1,"result":"0x1"}
```

**If you see an error**, it means you don't have a local blockchain running. You need to:
- Start Anvil: `anvil`
- Or start Hardhat: `npx hardhat node`
- Or use Ganache

### Step 2: Navigate to the Project Directory

**2.1 Navigate to the directory**
```bash
cd /mnt/backups/emujicad/Documents/Blockchain_and_WEB3/curso/contratos/typescript-anvil-remix
```

**2.2 Verify you are in the right place**
```bash
pwd  # Will show the current path
l s   # Will show the project files
```

**What should I see with `ls`?**
```
node_modules/     # Project dependencies (might not be there initially)
package.json      # Project configuration
tsconfig.json      # TypeScript configuration
src/              # Source code
dist/             # Compiled files (generated later)
README.md         # This file
```

**What does each file mean?**
- **package.json**: Like the project's "menu", it says what dependencies it needs and what commands you can run
- **tsconfig.json**: Configuration for the TypeScript compiler
- **src/**: Here is our source code in TypeScript
- **dist/**: The compiled JavaScript code will go here (created automatically)

### Step 3: Install Dependencies

**🤔 Why do I need to run `npm install`?**

When you download a Node.js project, it does NOT come with all the necessary libraries (it would be very heavy). Instead:

1. **package.json** contains the "shopping list" of dependencies
2. **npm install** goes and downloads all those dependencies
3. **node_modules/** is created with all the necessary libraries

**📦 What dependencies are we going to install?**
- **ethers**: To interact with the blockchain
- **typescript**: To compile TypeScript to JavaScript  
- **ts-node**: To run TypeScript directly (without compiling)
- **@types/node**: TypeScript types for Node.js

**3.1 Install dependencies**
```bash
npm install
```

**What will you see during installation?**
```
added 29 packages, and audited 30 packages in 3s

3 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```

**3.2 Verify what was installed**
```bash
l s -la
```

**Now you should see:**
- ✅ **node_modules/**: Folder with all dependencies (thousands of files)
- ✅ **package-lock.json**: File that "freezes" the exact installed versions

**💡 Quick explanation:**
- **node_modules/**: Like a "library" with all the books (dependencies) your project needs
- **package-lock.json**: Like a "receipt" that says exactly what version of each book you bought

**3.3 Common issue: Filesystem with `noexec`**

> ⚠️ **Important Note**: If your project is on a mounted drive (like `/mnt/`), you might have issues running scripts directly. **Don't worry**, we have already fixed this in the project's scripts.

You can check if your system has this restriction:
```bash
mount | grep $(df . | tail -1 | awk '{print $1}')
```

If you see `noexec` in the output, it confirms that our solution is applied.

### Step 4: Compile the Project

**4.1 What is compiling?**

TypeScript is like "enhanced JavaScript", but browsers and Node.js only understand pure JavaScript. **Compiling** is converting our TypeScript code to JavaScript.

**📝 TypeScript (.ts)** → **🔄 Compiler (tsc)** → **📦 JavaScript (.js)**

**4.2 Compile the project**
```bash
npm run build
```

**What does this command do internally?**
- Runs the TypeScript compiler (`tsc`)
- Reads the `tsconfig.json` configuration
- Converts all `.ts` files from `src/` to `.js` files in `dist/`

**What will you see?**
```
> storage-contract-interaction@1.0.0 build
> node node_modules/typescript/bin/tsc
```

**4.3 Verify the compilation**
```bash
l s -la dist/
```

**You should see files like:**
```
config.d.ts       # Type declarations
config.js         # Compiled JavaScript
config.js.map     # Map for debugging
index.d.ts        # More type declarations
index.js          # Compiled main code
storageABI.js     # Compiled ABI
```

**🤔 What do these files mean?**
- **.js**: Compiled JavaScript code (what Node.js actually runs)
- **.d.ts**: TypeScript "blueprints" so other projects know how to use your code
- **.js.map**: Helps with debugging (connects errors from .js to the original .ts)

### Step 5: Verify Local Blockchain

**5.1 Verify that the blockchain is running**
```bash
# This command makes an "RPC call" to your local blockchain
curl -X POST -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}' \
  http://127.0.0.1:8545
```

**📊 What does this command mean?**
- **curl**: Tool for making HTTP requests
- **JSON-RPC**: Protocol that blockchains use to communicate
- **eth_blockNumber**: Method that asks "what is the latest block?"
- **127.0.0.1:8545**: Local address where your blockchain is running

**✅ Successful response:**
```json
{"jsonrpc":"2.0","id":1,"result":"0x0"}
```
> **Note**: "0x0" means block 0 (in hexadecimal). It could be "0x1", "0x2", etc.

**❌ If you see an error like:**
```
curl: (7) Failed to connect to 127.0.0.1 port 8545
```
**It means your local blockchain is NOT running.** You need to start it:
- **With Anvil**: `anvil` (in another terminal)
- **With Hardhat**: `npx hardhat node`

**5.2 Verify that the contract is deployed**
```bash
# Check if there is code at the contract address
curl -X POST -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"eth_getCode","params":["0x5FbDB2315678afecb367f032d93F642f64180aa3", "latest"],"id":1}' \
  http://127.0.0.1:8545
```

**✅ If the contract IS deployed, you will see:**
```json
{"jsonrpc":"2.0","id":1,"result":"0x6080604052348015..."}
```
> **Note**: A long string of hexadecimal code means there is a contract there.

**❌ If the contract is NOT deployed, you will see:**
```json
{"jsonrpc":"2.0","id":1,"result":"0x"}
```
> **Note**: "0x" (empty) means there is no contract at that address.

### Step 6: Verify Contract Configuration

**6.1 Test the basic connection**
```bash
npm run dev info
```

**🔍 What does this command do?**
- Runs our TypeScript code with `ts-node`
- Connects to the local blockchain
- Reads basic information from the contract and wallet
- **DOES NOT modify anything**, just reads information

**✅ If everything is configured correctly, you will see something like:**
```
📋 Contract Information:
🏠 Contract address: 0x5FbDB2315678afecb367f032d93F642f64180aa3
🔗 RPC URL: http://127.0.0.1:8545
👤 Wallet address: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
💰 Wallet balance: 10000.0 ETH
📦 Current block: 0
```

**📚 What does each line mean?**
- **Contract address**: Where our Storage contract is on the blockchain
- **RPC URL**: How we connect to the blockchain
- **Wallet address**: Our "account" that will send transactions
- **Wallet balance**: How much ETH we have to pay for gas
- **Current block**: The last mined block on the blockchain

**❌ If you see errors, check:**
1. Is your blockchain running? (step 5.1)
2. Is the contract deployed? (step 5.2)
3. Did you compile the project? (step 4)

### Step 6: Test the Project

Run the full demo:
```bash
npm run dev demo
```

Or test individual commands:
```bash
# Store a value
npm run store 42

# Retrieve the value
npm run retrieve
```

### Step 7: Automatically Verify Configuration with test-connection

To make it even easier to validate that your entire environment is correct, we have added a diagnostic script that checks everything at once.

**7.1 Run the test script**
```bash
npm run test-connection
```

**🔍 What does this command do?**

This script is your best friend for finding problems. It performs 5 key steps:
1.  **Connects** to your local blockchain (Anvil).
2.  **Verifies** that the network is active by requesting the block number.
3.  **Loads** your wallet from the private key in `config.ts`.
4.  **Checks** that the wallet has test ETH.
5.  **Interacts** with the contract to ensure it is deployed and accessible.

**✅ If everything is correct, you will see a summary like this:**
```
🚀 Starting connection and configuration test...
==================================================

[Step 1/5] 🔌 Connecting to the Ethereum provider...
✅ Successful connection to network: anvil (Chain ID: 31337)

[Step 2/5] 🌐 Verifying network status...
✅ Network is active. Current block: 1

[Step 3/5] 👛 Loading wallet...
✅ Wallet loaded for address: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266

[Step 4/5] 💰 Verifying account balance...
✅ Account balance: 10000.0 ETH

[Step 5/5] 📄 Interacting with the contract...
✅ Contract object created for address: 0x5FbDB2315678afecb367f032d93F642f64180aa3
   -> Attempting to read current value with 'retrieve()' function...
✅ Contract responded. Current stored value: 0
==================================================

🎉 Congratulations! Your environment is set up correctly.
```

**❌ If something fails**, the script will stop and give you a specific error message, indicating where the problem might be (for example, if Anvil is not running, or if the contract was not deployed).


## ⚡ Quick Troubleshooting

### ❌ Error: "command not found: npm"
```bash
# Install Node.js on Ubuntu/Linux Mint:
sudo apt update
sudo apt install nodejs npm
```

### ❌ Error: "ENOENT: no such file or directory"
```bash
# Make sure you are in the correct directory:
pwd
# It should show: /mnt/backups/emujicad/Documents/Blockchain_and_WEB3/curso/contratos/typescript-anvil-remix
```

### ❌ Error: "could not detect network"
```bash
# Verify that your local blockchain is running at `http://127.0.0.1:8545`
# Check that the port is not blocked by a firewall
```

### ❌ Error: "Module not found"
```bash
# Reinstall dependencies:
rm -rf node_modules package-lock.json
npm install
```

## 📁 Project Structure

```
├── src/
│   ├── index.ts       # Main file with interaction logic
│   ├── test-connection.ts # Diagnostic script to verify configuration
│   ├── storageABI.ts  # ABI of the Storage contract
│   └── config.ts      # Project configuration
├── dist/              # Compiled files (auto-generated)
├── package.json       # Project configuration and scripts
├── tsconfig.json      # TypeScript configuration
└── README.md          # This file
```

## 🎯 Storage Contract

The contract has two main functions:

- `store(uint256 num)`: Stores a number in the contract
- `retrieve()`: Retrieves the stored number

```solidity
contract Storage {
    uint256 number;

    function store(uint256 num) public {
        number = num;
    }

    function retrieve() public view returns (uint256){
        return number;
    }
}
```

## 🛠️ Available Commands

### Compile the project
```bash
npm run build
```

### Test the connection and configuration
```bash
npm run test-connection
```

### Store a value in the contract
```bash
npm run store <value>
```

**Example:**
```bash
npm run store 123
```

### Retrieve the stored value
```bash
npm run retrieve
```

### Show contract information
```bash
npm run dev info
```

### Run full demo
```bash
npm run dev demo
```

### Run in development mode
```bash
npm run dev
```

## 📖 Usage Examples

### Example 1: Basic usage

```bash
# 1. Store the value 42
npm run store 42

# 2. Retrieve the stored value
npm run retrieve
```

**Expected output:**
```
🔄 Storing value: 42
⏳ Transaction sent: 0x...
✅ Transaction confirmed in block: 123
💰 Gas used: 43724
🎉 Value stored successfully! Hash: 0x...

🔍 Retrieving stored value...
📊 Stored value: 42
🎯 Retrieved value: 42
```

### Example 2: Full demo

```bash
npm run dev demo
```

This command runs a full demonstration that:
1. Shows contract and wallet information
2. Retrieves the current value
3. Stores a new value (42)
4. Retrieves the new value

### Example 3: Use the class programmatically

You can import and use the `StorageContract` class in your own code:

```typescript
import StorageContract from './src/index';

async function example() {
  const storage = new StorageContract();
  
  // Store a value
  const hash = await storage.store(999);
  console.log('Transaction:', hash);
  
  // Retrieve the value
  const value = await storage.retrieve();
  console.log('Stored value:', value.toString());
  
  // Get contract information
  await storage.getContractInfo();
}

example().catch(console.error);
```

## ⚙️ Configuration

Configurations are in `src/config.ts`:

```typescript
export const CONFIG = {
  RPC_URL: "http://127.0.0.1:8545",                                    // RPC URL
  CONTRACT_ADDRESS: "0xd9145CCE52D386f254917e481eB44e9943F39138",      // Contract address
  PRIVATE_KEY: "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80", // Private key
  DEPLOYER_ADDRESS: "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"     // Deployer address
};
```

### 🔐 Security

**⚠️ IMPORTANT:** This project includes private keys for local development purposes. **NEVER** use these keys in production or on mainnet.

## 🧪 Development

### File structure

- **`src/index.ts`**: Contains the main `StorageContract` class and CLI logic
- **`src/storageABI.ts`**: Defines the contract's ABI to interact with it
- **`src/config.ts`**: Project configurations (addresses, RPC, etc.)

### Add new features

To add new contract functions:

1. Update the ABI in `src/storageABI.ts`
2. Add the corresponding methods in the `StorageContract` class
3. Update the CLI commands in the `main()` function

## 🔧 Troubleshooting

### Error: "could not detect network"
- Verify that your local blockchain is running at `http://127.0.0.1:8545`
- Check that the port is not blocked by a firewall

### Error: "contract runner does not support calling"
- Verify that the contract address is correct
- Make sure the contract is deployed on the network

### Error: "insufficient funds"
- Verify that the address has enough ETH for gas
- In local development, make sure you are using an account with funds

### TypeScript compilation error
```bash
# Clean compiled files
npm run clean

# Recompile
npm run build
```

## 📚 Additional Resources

- [Ethers.js Documentation](https://docs.ethers.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Solidity Documentation](https://docs.soliditylang.org/)

## 🤝 Contributing

1. Fork the project
2. Create a branch for your feature (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is under the MIT license. See the `LICENSE` file for more details.

--- 

Enjoy interacting with your smart contract! 🎉