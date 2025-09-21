# 📚 Guía Completa: Interacción con Contratos Inteligentes usando TypeScript

**Para principiantes en Web3, Contratos Inteligentes y TypeScript**

> 🎯 **Objetivo**: Aprender a interactuar con un contrato inteligente desplegado en una blockchain local usando TypeScript y ethers.js
> 
> ⚡ **¿Tienes prisa?** Ve a [QUICKSTART.md](QUICKSTART.md) para comandos rápidos de copiar y pegar.

## 🌟 ¿Qué aprenderás en este proyecto?

- 🔗 **Blockchain básica**: Cómo funciona una blockchain local
- 💡 **Contratos Inteligentes**: Qué son y cómo interactuar con ellos
- 📝 **TypeScript**: Programación tipada para Web3
- 🛠️ **Ethers.js**: La librería más popular para interactuar con Ethereum
- 🧪 **Testing**: Cómo probar interacciones con contratos
- 🚀 **Desarrollo local**: Usar herramientas como Anvil para desarrollo

## 🤔 Conceptos Básicos (Léeme si eres principiante)

### ¿Qué es un Contrato Inteligente?
Un **contrato inteligente** es un programa que se ejecuta en la blockchain. Es como una aplicación tradicional, pero:
- ✅ **Descentralizada**: No depende de un servidor central
- ✅ **Inmutable**: Una vez desplegada, no se puede cambiar fácilmente
- ✅ **Transparente**: Todo el código es visible públicamente
- ✅ **Automática**: Se ejecuta automáticamente cuando se cumplen las condiciones

### ¿Qué es Ethers.js?
**Ethers.js** es una librería de JavaScript/TypeScript que nos permite:
- 🔌 Conectarnos a la blockchain
- 📞 Llamar funciones de contratos inteligentes
- 💸 Enviar transacciones
- 👁️ Leer datos de la blockchain

### ¿Qué es TypeScript?
**TypeScript** es JavaScript con tipos, que nos ayuda a:
- 🛡️ Prevenir errores comunes
- 📖 Tener mejor documentación del código
- 🔍 Autocompletado inteligente en el editor

### ¿Qué es una Blockchain Local?
Es una blockchain que corre en tu computadora para desarrollo, como Anvil o Hardhat. Te permite:
- ⚡ Pruebas rápidas (no hay que esperar confirmaciones)
- 💰 ETH gratis para pruebas
- 🔄 Reiniciar el estado cuando quieras

## 📋 Requisitos Previos

### 🔧 Software Necesario

1. **Node.js** (versión 16 o superior)
   - **¿Qué es?**: Runtime de JavaScript que nos permite ejecutar código JS fuera del navegador
   - **¿Por qué?**: Necesario para ejecutar TypeScript y npm
   - **Instalación en Linux Mint/Ubuntu**:
     ```bash
     sudo apt update
     sudo apt install nodejs npm
     ```
   - **Verificar instalación**:
     ```bash
     node --version  # Debería mostrar v16.x.x o superior
     npm --version   # Debería mostrar la versión de npm
     ```

2. **Una Blockchain Local** ejecutándose en `http://127.0.0.1:8545`
   - **¿Qué opciones hay?**:
     - **Anvil** (recomendado - parte de Foundry)
     - **Hardhat Network**
     - **Ganache**
   - **¿Cómo iniciar Anvil?**:
     ```bash
     # Si tienes Foundry instalado:
     anvil
     ```

3. **El Contrato Storage desplegado**
   - **Dirección actual**: `0x5FbDB2315678afecb367f032d93F642f64180aa3`
   - **Cuenta que lo desplegó**: `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`
   - **Clave privada (SOLO para desarrollo)**: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`

### 🔐 Nota Importante sobre Seguridad
> ⚠️ **ADVERTENCIA**: Las claves privadas incluidas en este proyecto son SOLO para desarrollo local. 
> **NUNCA** las uses en mainnet o con dinero real. Son claves públicas conocidas.

## 🚀 Instalación y Configuración Paso a Paso

### Paso 1: Verificar Requisitos

**1.1 Verificar Node.js y npm**
```bash
node --version
npm --version
```

**¿Qué debería ver?**
```
# Ejemplo de salida esperada:
v20.19.2    # o cualquier versión 16+
11.5.2      # versión de npm
```

**Si no tienes Node.js instalado:**
```bash
# En Linux Mint/Ubuntu:
sudo apt update
sudo apt install nodejs npm

# Verificar nuevamente:
node --version && npm --version
```

**1.2 Verificar que tu blockchain local esté ejecutándose**
```bash
# Este comando verificará si hay una blockchain en el puerto 8545
curl -X POST -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}' \
  http://127.0.0.1:8545
```

**¿Qué debería ver?**
```json
{"jsonrpc":"2.0","id":1,"result":"0x1"}
```

**Si ves un error**, significa que no tienes una blockchain local ejecutándose. Necesitas:
- Iniciar Anvil: `anvil`
- O iniciar Hardhat: `npx hardhat node`
- O usar Ganache

### Paso 2: Navegar al Directorio del Proyecto

**2.1 Navegar al directorio**
```bash
cd /mnt/backups/emujicad/Documents/Blockchain_and_WEB3/curso/contratos/typescript-anvil-remix
```

**2.2 Verificar que estás en el lugar correcto**
```bash
pwd  # Mostrará la ruta actual
ls   # Mostrará los archivos del proyecto
```

**¿Qué debería ver con `ls`?**
```
node_modules/     # Dependencias del proyecto (podría no estar inicialmente)
package.json      # Configuración del proyecto
tsconfig.json     # Configuración de TypeScript
src/              # Código fuente
dist/             # Archivos compilados (se genera después)
README.md         # Este archivo
```

**¿Qué significa cada archivo?**
- **package.json**: Como el "menú" del proyecto, dice qué dependencias necesita y qué comandos puedes ejecutar
- **tsconfig.json**: Configuración para el compilador de TypeScript
- **src/**: Aquí está nuestro código fuente en TypeScript
- **dist/**: Aquí irá el código compilado a JavaScript (se crea automáticamente)

### Paso 3: Instalar Dependencias

**🤔 ¿Por qué necesito ejecutar `npm install`?**

Cuando descargas un proyecto de Node.js, NO viene con todas las librerías necesarias (sería muy pesado). En su lugar:

1. **package.json** contiene la "lista de compras" de dependencias
2. **npm install** va y descarga todas esas dependencias
3. **node_modules/** se crea con todas las librerías necesarias

**📦 ¿Qué dependencias vamos a instalar?**
- **ethers**: Para interactuar con la blockchain
- **typescript**: Para compilar TypeScript a JavaScript  
- **ts-node**: Para ejecutar TypeScript directamente (sin compilar)
- **@types/node**: Tipos de TypeScript para Node.js

**3.1 Instalar dependencias**
```bash
npm install
```

**¿Qué verás durante la instalación?**
```
added 29 packages, and audited 30 packages in 3s

3 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```

**3.2 Verificar qué se instaló**
```bash
ls -la
```

**Ahora deberías ver:**
- ✅ **node_modules/**: Carpeta con todas las dependencias (miles de archivos)
- ✅ **package-lock.json**: Archivo que "congela" las versiones exactas instaladas

**💡 Explicación rápida:**
- **node_modules/**: Como una "biblioteca" con todos los libros (dependencias) que necesita tu proyecto
- **package-lock.json**: Como un "recibo" que dice exactamente qué versión de cada libro compraste

**3.3 Problema común: Sistema de archivos con `noexec`**

> ⚠️ **Nota Importante**: Si tu proyecto está en un disco montado (como `/mnt/`), podrías tener problemas para ejecutar scripts directamente. **No te preocupes**, ya hemos solucionado esto en los scripts del proyecto.

Puedes verificar si tu sistema tiene esta restricción:
```bash
mount | grep $(df . | tail -1 | awk '{print $1}')
```

Si ves `noexec` en la salida, confirma que tenemos la solución aplicada.

### Paso 4: Compilar el Proyecto

**4.1 ¿Qué es compilar?**

TypeScript es como "JavaScript mejorado", pero los navegadores y Node.js solo entienden JavaScript puro. **Compilar** es convertir nuestro código TypeScript a JavaScript.

**📝 TypeScript (.ts)** → **🔄 Compilador (tsc)** → **📦 JavaScript (.js)**

**4.2 Compilar el proyecto**
```bash
npm run build
```

**¿Qué hace este comando internamente?**
- Ejecuta el compilador de TypeScript (`tsc`)
- Lee la configuración de `tsconfig.json`
- Convierte todos los archivos `.ts` de `src/` a archivos `.js` en `dist/`

**¿Qué verás?**
```
> storage-contract-interaction@1.0.0 build
> node node_modules/typescript/bin/tsc
```

**4.3 Verificar la compilación**
```bash
ls -la dist/
```

**Deberías ver archivos como:**
```
config.d.ts       # Declaraciones de tipos
config.js         # JavaScript compilado
config.js.map     # Mapa para debugging
index.d.ts        # Más declaraciones de tipos
index.js          # Código principal compilado
storageABI.js     # ABI compilado
```

**🤔 ¿Qué significan estos archivos?**
- **.js**: Código JavaScript compilado (lo que realmente ejecuta Node.js)
- **.d.ts**: "Planos" de TypeScript para que otros proyectos sepan cómo usar tu código
- **.js.map**: Ayuda a debuggear (conecta errores del .js con el .ts original)

### Paso 5: Verificar Blockchain Local

**5.1 Verificar que la blockchain esté ejecutándose**
```bash
# Este comando hace una "llamada RPC" a tu blockchain local
curl -X POST -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}' \
  http://127.0.0.1:8545
```

**📊 ¿Qué significa este comando?**
- **curl**: Herramienta para hacer peticiones HTTP
- **JSON-RPC**: Protocolo que usan las blockchains para comunicarse
- **eth_blockNumber**: Método que pregunta "cuál es el último bloque?"
- **127.0.0.1:8545**: Dirección local donde corre tu blockchain

**✅ Respuesta exitosa:**
```json
{"jsonrpc":"2.0","id":1,"result":"0x0"}
```
> **Nota**: `"0x0"` significa bloque 0 (en hexadecimal). Podría ser `"0x1"`, `"0x2"`, etc.

**❌ Si ves un error como:**
```
curl: (7) Failed to connect to 127.0.0.1 port 8545
```
**Significa que tu blockchain local NO está ejecutándose.** Necesitas iniciarla:
- **Con Anvil**: `anvil` (en otra terminal)
- **Con Hardhat**: `npx hardhat node`

**5.2 Verificar que el contrato esté desplegado**
```bash
# Verificar si hay código en la dirección del contrato
curl -X POST -H "Content-Type: application/json" \
  --data '{"jsonrpc":"2.0","method":"eth_getCode","params":["0x5FbDB2315678afecb367f032d93F642f64180aa3", "latest"],"id":1}' \
  http://127.0.0.1:8545
```

**✅ Si el contrato ESTÁ desplegado, verás:**
```json
{"jsonrpc":"2.0","id":1,"result":"0x6080604052348015..."}
```
> **Nota**: Una cadena larga de código hexadecimal significa que hay un contrato ahí.

**❌ Si el contrato NO está desplegado, verás:**
```json
{"jsonrpc":"2.0","id":1,"result":"0x"}
```
> **Nota**: `"0x"` (vacío) significa que no hay contrato en esa dirección.

### Paso 6: Verificar Configuración del Contrato

**6.1 Probar la conexión básica**
```bash
npm run dev info
```

**🔍 ¿Qué hace este comando?**
- Ejecuta nuestro código TypeScript con `ts-node`
- Se conecta a la blockchain local
- Lee información básica del contrato y wallet
- **NO modifica nada**, solo lee información

**✅ Si todo está bien configurado, verás algo como:**
```
📋 Información del Contrato:
🏠 Dirección del contrato: 0x5FbDB2315678afecb367f032d93F642f64180aa3
🔗 RPC URL: http://127.0.0.1:8545
👤 Dirección del wallet: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
💰 Balance del wallet: 10000.0 ETH
📦 Bloque actual: 0
```

**📚 ¿Qué significa cada línea?**
- **Dirección del contrato**: Dónde está nuestro contrato Storage en la blockchain
- **RPC URL**: Cómo nos conectamos a la blockchain
- **Dirección del wallet**: Nuestra "cuenta" que enviará transacciones
- **Balance del wallet**: Cuánto ETH tenemos para pagar gas
- **Bloque actual**: El último bloque minado en la blockchain

**❌ Si ves errores, verifica:**
1. ¿Está tu blockchain ejecutándose? (paso 5.1)
2. ¿Está el contrato desplegado? (paso 5.2)
3. ¿Compilaste el proyecto? (paso 4)

### Paso 6: Probar el Proyecto

**Ejecuta el demo completo:**
```bash
npm run dev demo
```

**O prueba comandos individuales:**
```bash
# Almacenar un valor
npm run store 42

# Recuperar el valor
npm run retrieve
```

### Paso 7: Verificar la Configuración Automáticamente con test-connection

Para facilitar aún más la validación de que todo tu entorno está correcto, hemos añadido un script de diagnóstico que lo comprueba todo de una sola vez.

**7.1 Ejecuta el script de prueba**
```bash
npm run test-connection
```

**🔍 ¿Qué hace este comando?**

Este script es tu mejor amigo para encontrar problemas. Realiza 5 pasos clave:
1.  **Conecta** con tu blockchain local (Anvil).
2.  **Verifica** que la red esté activa pidiendo el número de bloque.
3.  **Carga** tu billetera desde la clave privada en `config.ts`.
4.  **Comprueba** que la billetera tenga ETH de prueba.
5.  **Interactúa** con el contrato para asegurar que está desplegado y es accesible.

**✅ Si todo está bien, verás un resumen como este:**
```
🚀 Iniciando prueba de conexión y configuración...
==================================================

[Paso 1/5] 🔌 Conectando al proveedor de Ethereum...
✅ Conexión exitosa a la red: anvil (Chain ID: 31337)

[Paso 2/5] 🌐 Verificando el estado de la red...
✅ La red está activa. Bloque actual: 1

[Paso 3/5] 👛 Cargando la billetera...
✅ Billetera cargada para la dirección: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266

[Paso 4/5] 💰 Verificando el balance de la cuenta...
✅ Balance de la cuenta: 10000.0 ETH

[Paso 5/5] 📄 Interactuando con el contrato...
✅ Objeto de contrato creado para la dirección: 0x5FbDB2315678afecb367f032d93F642f64180aa3
   -> Intentando leer el valor actual con la función 'retrieve()' :..
✅ El contrato respondió. Valor actual almacenado: 0
==================================================

🎉 ¡Felicidades! Tu entorno está configurado correctamente.
```

**❌ Si algo falla**, el script se detendrá y te dará un mensaje de error específico, indicándote dónde puede estar el problema (por ejemplo, si Anvil no está corriendo, o si el contrato no fue desplegado).


## ⚡ Solución Rápida de Problemas

### ❌ Error: "command not found: npm"
```bash
# Instalar Node.js en Ubuntu/Linux Mint:
sudo apt update
sudo apt install nodejs npm
```

### ❌ Error: "ENOENT: no such file or directory"
```bash
# Asegúrate de estar en el directorio correcto:
pwd
# Debería mostrar: /mnt/backups/emujicad/Documents/Blockchain_and_WEB3/curso/contratos/typescript-anvil-remix
```

### ❌ Error: "could not detect network"
```bash
# Verificar que tu blockchain local esté corriendo:
curl http://127.0.0.1:8545
# Si no responde, inicia tu blockchain local (Anvil, Hardhat, etc.)
```

### ❌ Error: "Module not found"
```bash
# Reinstalar dependencias:
rm -rf node_modules package-lock.json
npm install
```

## 📁 Estructura del Proyecto

```
├── src/
│   ├── index.ts       # Archivo principal con lógica de interacción
│   ├── test-connection.ts # Script de diagnóstico para verificar la configuración
│   ├── storageABI.ts  # ABI del contrato Storage
│   └── config.ts      # Configuración del proyecto
├── dist/              # Archivos compilados (generado automáticamente)
├── package.json       # Configuración y scripts del proyecto
├── tsconfig.json      # Configuración de TypeScript
└── README.md          # Este archivo
```

## 🎯 Contrato Storage

El contrato tiene dos funciones principales:

- `store(uint256 num)`: Almacena un número en el contrato
- `retrieve()`: Recupera el número almacenado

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

## 🛠️ Comandos Disponibles

### Compilar el proyecto
```bash
npm run build
```

### Probar la conexión y configuración
```bash
npm run test-connection
```

### Almacenar un valor en el contrato
```bash
npm run store <valor>
```

**Ejemplo:**
```bash
npm run store 123
```

### Recuperar el valor almacenado
```bash
npm run retrieve
```

### Mostrar información del contrato
```bash
npm run dev info
```

### Ejecutar demo completo
```bash
npm run dev demo
```

### Ejecutar en modo desarrollo
```bash
npm run dev
```

## 📚 Ejemplos de Uso

### Ejemplo 1: Uso básico

```bash
# 1. Almacenar el valor 42
npm run store 42

# 2. Recuperar el valor almacenado
npm run retrieve
```

**Salida esperada:**
```
🔄 Almacenando valor: 42
⏳ Transacción enviada: 0x...
✅ Transacción confirmada en el bloque: 123
💰 Gas usado: 43724
🎉 Valor almacenado exitosamente! Hash: 0x...

🔍 Recuperando valor almacenado...
📊 Valor almacenado: 42
🎯 Valor recuperado: 42
```

### Ejemplo 2: Demo completo

```bash
npm run dev demo
```

Este comando ejecuta una demostración completa que:
1. Muestra información del contrato y wallet
2. Recupera el valor actual
3. Almacena un nuevo valor (42)
4. Recupera el nuevo valor

### Ejemplo 3: Usar la clase programáticamente

Puedes importar y usar la clase `StorageContract` en tu propio código:

```typescript
import StorageContract from './src/index';

async function ejemplo() {
  const storage = new StorageContract();
  
  // Almacenar un valor
  const hash = await storage.store(999);
  console.log('Transacción:', hash);
  
  // Recuperar el valor
  const valor = await storage.retrieve();
  console.log('Valor almacenado:', valor.toString());
  
  // Obtener información del contrato
  await storage.getContractInfo();
}

ejemplo().catch(console.error);
```

## ⚙️ Configuración

Las configuraciones se encuentran en `src/config.ts`:

```typescript
export const CONFIG = {
  RPC_URL: "http://127.0.0.1:8545",                                    // URL del RPC
  CONTRACT_ADDRESS: "0xd9145CCE52D386f254917e481eB44e9943F39138",      // Dirección del contrato
  PRIVATE_KEY: "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80", // Clave privada
  DEPLOYER_ADDRESS: "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"     // Dirección del deployador
};
```

### 🔐 Seguridad

**⚠️ IMPORTANTE**: Este proyecto incluye claves privadas para propósitos de desarrollo local. **NUNCA** uses estas claves en producción o mainnet.

## 🧪 Desarrollo

### Estructura de archivos

- **`src/index.ts`**: Contiene la clase principal `StorageContract` y la lógica CLI
- **`src/storageABI.ts`**: Define el ABI del contrato para interactuar con él
- **`src/config.ts`**: Configuraciones del proyecto (direcciones, RPC, etc.)

### Agregar nuevas funcionalidades

Para agregar nuevas funciones del contrato:

1. Actualiza el ABI en `src/storageABI.ts`
2. Agrega los métodos correspondientes en la clase `StorageContract`
3. Actualiza los comandos CLI en la función `main()`

## 🔧 Resolución de Problemas

### Error: "could not detect network"
- Verifica que tu blockchain local esté ejecutándose en `http://127.0.0.1:8545`
- Comprueba que el puerto no esté bloqueado por firewall

### Error: "contract runner does not support calling"
- Verifica que la dirección del contrato sea correcta
- Asegúrate de que el contrato esté desplegado en la red

### Error: "insufficient funds"
- Verifica que la dirección tenga suficiente ETH para gas
- En desarrollo local, asegúrate de usar una cuenta con fondos

### Error de compilación TypeScript
```bash
# Limpiar archivos compilados
npm run clean

# Recompilar
npm run build
```

## 📚 Recursos Adicionales

- [Documentación de ethers.js](https://docs.ethers.org/)
- [Documentación de TypeScript](https://www.typescriptlang.org/docs/)
- [Solidity Documentation](https://docs.soliditylang.org/)

## 🤝 Contribuir

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver el archivo `LICENSE` para más detalles.

--- 

¡Disfruta interactuando con tu contrato inteligente! 🎉
