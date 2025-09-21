# 🚀 Guía de Inicio Rápido

## ⚡ Comandos para Copiar y Pegar

### 1. Verificar Requisitos
```bash
node --version && npm --version
```
> Si aparece error, instalar Node.js:
```bash
sudo apt update && sudo apt install nodejs npm
```

### 2. Navegar al Proyecto
```bash
cd /mnt/backups/emujicad/Documents/Blockchain_and_WEB3/curso/contratos/typescript-anvil-remix
```

### 3. Instalar Dependencias
```bash
npm install
```

### 4. Verificar Blockchain Local
```bash
curl -X POST -H "Content-Type: application/json" --data '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}' http://127.0.0.1:8545
```

### 5. Probar el Proyecto
```bash
# Demo completo
npm run dev demo
```

## 🎯 Comandos Principales

```bash
# Almacenar un valor
npm run store 123

# Recuperar valor
npm run retrieve

# Ver información
npm run dev info

# Ayuda
npm run dev
```

## ❌ Si Algo Falla

```bash
# Limpiar y reinstalar
rm -rf node_modules package-lock.json
npm install

# Verificar blockchain
curl http://127.0.0.1:8545

# Verificar directorio
pwd
```

## ✅ Todo Listo
Si todos los comandos funcionan, ve al [README.md](README.md) para documentación completa.
