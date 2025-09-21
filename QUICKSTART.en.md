# 🚀 Quick Start Guide

## ⚡ Copy-Paste Commands

### 1. Verify Requirements
```bash
node --version && npm --version
```
> If an error appears, install Node.js:
```bash
sudo apt update && sudo apt install nodejs npm
```

### 2. Navigate to Project
```bash
cd /mnt/backups/emujicad/Documents/Blockchain_and_WEB3/curso/contratos/typescript-anvil-remix
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Verify Local Blockchain
```bash
curl -X POST -H "Content-Type: application/json" --data '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}' http://127.0.0.1:8545
```

### 5. Test the Project
```bash
# Full demo
npm run dev demo
```

## 🎯 Main Commands

```bash
# Store a value
npm run store 123

# Retrieve value
npm run retrieve

# View information
npm run dev info

# Help
npm run dev
```

## ❌ If Something Fails

```bash
# Clean and reinstall
rm -rf node_modules package-lock.json
npm install

# Verify blockchain
curl http://127.0.0.1:8545

# Verify directory
pwd
```

## ✅ All Set
If all commands work, go to [README.md](README.md) for full documentation.