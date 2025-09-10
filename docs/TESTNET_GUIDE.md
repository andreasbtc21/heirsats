# Guía Completa de Pruebas en Testnet

Esta guía te ayudará a probar tus scripts de herencia de Bitcoin en la testnet antes de usar fondos reales.

## ¿Qué es la Testnet?

La testnet es una red Bitcoin separada diseñada para pruebas. Usa Bitcoin de prueba (tBTC) que no tiene valor real, permitiendo experimentar sin riesgo.

### Características de la Testnet
- **Bitcoin de prueba**: tBTC sin valor real
- **Bloques más rápidos**: ~2 minutos vs 10 minutos
- **Faucets gratuitos**: Obtén tBTC gratis para pruebas
- **Misma funcionalidad**: Scripts y direcciones funcionan igual

## Configuración de Wallets

### 1. Sparrow Wallet (Recomendado)

**Descarga**: [sparrowwallet.com](https://sparrowwallet.com/)

**Configuración**:
1. Abre Sparrow Wallet
2. File → Preferences → Server
3. Selecciona "Testnet" en Network
4. Guarda los cambios

**Crear Wallet**:
1. File → New Wallet
2. Selecciona "Single Signature" o "Multi Signature"
3. Elige "New or Imported Software Wallet"
4. Guarda la frase semilla de forma segura

### 2. Electrum

**Descarga**: [electrum.org](https://electrum.org/)

**Configuración**:
1. Abre Electrum
2. Network → Testnet
3. Reinicia la aplicación

**Crear Wallet**:
1. File → New/Restore
2. Elige "Standard wallet"
3. Selecciona "Create a new seed"
4. Guarda la frase semilla

### 3. Bitcoin Core (Avanzado)

**Instalación**:
```bash
# Ubuntu/Debian
sudo apt-get install bitcoin

# macOS
brew install bitcoin

# Windows
# Descarga desde bitcoin.org
```

**Configuración**:
```bash
# Crear archivo de configuración
mkdir ~/.bitcoin
echo "testnet=1" > ~/.bitcoin/bitcoin.conf
echo "rpcuser=testnet" >> ~/.bitcoin/bitcoin.conf
echo "rpcpassword=testnet123" >> ~/.bitcoin/bitcoin.conf

# Iniciar nodo testnet
bitcoind -testnet -daemon
```

## Obtener Bitcoin de Prueba

### Faucets Recomendados

#### 1. Mempool Testnet Faucet
- **URL**: [testnet-faucet.mempool.co](https://testnet-faucet.mempool.co/)
- **Límite**: 0.01 tBTC por día
- **Requisitos**: Captcha simple

#### 2. Bitcoin Testnet Faucet
- **URL**: [testnet.help/en/btcfaucet/testnet](https://testnet.help/en/btcfaucet/testnet)
- **Límite**: 0.001 tBTC por hora
- **Requisitos**: Twitter o GitHub

#### 3. Coinfaucet
- **URL**: [coinfaucet.eu/en/btc-testnet](https://coinfaucet.eu/en/btc-testnet)
- **Límite**: 0.001 tBTC por hora
- **Requisitos**: Captcha

### Proceso de Solicitud

1. **Copia tu dirección de testnet** de tu wallet
2. **Ve al faucet** de tu elección
3. **Pega la dirección** en el campo correspondiente
4. **Completa el captcha** o verificación
5. **Espera la confirmación** (puede tomar unos minutos)
6. **Verifica en tu wallet** que recibiste los fondos

## Probar Scripts de Herencia

### Paso 1: Generar Plantilla

1. Ve a [HeirSats](https://heirsats.com)
2. Selecciona una plantilla de herencia
3. Ingresa claves públicas de prueba
4. Genera el script y dirección P2WSH

### Paso 2: Enviar Fondos de Prueba

1. **Copia la dirección P2WSH** generada
2. **Envía una pequeña cantidad** de tBTC (0.001-0.01)
3. **Espera confirmaciones** (1-2 confirmaciones son suficientes)
4. **Verifica en block explorer**:
   - [blockstream.info/testnet](https://blockstream.info/testnet)
   - [blockchain.info/testnet](https://blockchain.info/testnet)

### Paso 3: Probar Reclamación

#### Para Herencia Simple:
1. **Espera el tiempo de bloqueo** (si aplica)
2. **Usa Sparrow Wallet** para crear transacción de gasto
3. **Firma con la clave privada** del heredero
4. **Transmite la transacción**

#### Para Herencia Multisig:
1. **Espera el tiempo de bloqueo**
2. **Colabora con otros herederos** (simula con múltiples wallets)
3. **Crea transacción multisig**
4. **Recolecta firmas** de múltiples herederos
5. **Transmite la transacción**

### Paso 4: Verificar Resultado

1. **Confirma que la transacción** fue exitosa
2. **Verifica que los fondos** llegaron al destinatario
3. **Documenta el proceso** para referencia futura

## Comandos Útiles

### Bitcoin Core CLI

```bash
# Verificar balance
bitcoin-cli -testnet getbalance

# Obtener nueva dirección
bitcoin-cli -testnet getnewaddress

# Enviar transacción
bitcoin-cli -testnet sendtoaddress "dirección" 0.001

# Ver transacciones
bitcoin-cli -testnet listtransactions

# Generar bloques (solo para regtest)
bitcoin-cli -testnet generatetoaddress 1 "dirección"

# Decodificar script
bitcoin-cli -testnet decodescript "script_hex"

# Validar dirección
bitcoin-cli -testnet validateaddress "dirección"
```

### Sparrow Wallet

```bash
# Iniciar con testnet
java -jar sparrow-*.jar --testnet

# Ver logs
tail -f ~/.sparrow/logs/sparrow.log
```

## Solución de Problemas

### Problema: No recibo tBTC del faucet

**Soluciones**:
- Verifica que la dirección sea de testnet
- Espera más tiempo (puede tomar hasta 1 hora)
- Intenta con otro faucet
- Verifica que tu wallet esté sincronizado

### Problema: La transacción no se confirma

**Soluciones**:
- Aumenta la tarifa de transacción
- Espera más tiempo (testnet puede ser lenta)
- Verifica que la transacción sea válida
- Usa `generatetoaddress` si tienes un nodo local

### Problema: No puedo gastar desde P2WSH

**Soluciones**:
- Verifica que el script sea correcto
- Confirma que tienes las claves privadas correctas
- Asegúrate de que se cumplan las condiciones del script
- Revisa que el tiempo de bloqueo haya pasado

### Problema: Error de validación de script

**Soluciones**:
- Verifica el formato del script Miniscript
- Confirma que las claves públicas sean válidas
- Revisa que los tiempos estén en bloques correctos
- Prueba con un script más simple primero

## Mejores Prácticas

### Seguridad
- ✅ Usa claves de prueba, nunca las reales
- ✅ Verifica que estés en testnet antes de enviar fondos
- ✅ Prueba múltiples escenarios
- ✅ Documenta el proceso para tus herederos

### Pruebas
- ✅ Prueba con diferentes cantidades
- ✅ Verifica que los tiempos de bloqueo funcionen
- ✅ Prueba el proceso de reclamación completo
- ✅ Simula diferentes escenarios de herencia

### Documentación
- ✅ Guarda capturas de pantalla del proceso
- ✅ Anota los tiempos y fechas importantes
- ✅ Documenta las claves utilizadas (de prueba)
- ✅ Crea un manual para tus herederos

## Recursos Adicionales

### Block Explorers
- [Blockstream Testnet](https://blockstream.info/testnet)
- [Blockchain.info Testnet](https://blockchain.info/testnet)
- [BlockCypher Testnet](https://live.blockcypher.com/btc-testnet)

### Faucets
- [Mempool Faucet](https://testnet-faucet.mempool.co/)
- [Bitcoin Testnet Faucet](https://testnet.help/en/btcfaucet/testnet)
- [Coinfaucet](https://coinfaucet.eu/en/btc-testnet)

### Documentación
- [Bitcoin Testnet Wiki](https://en.bitcoin.it/wiki/Testnet)
- [Sparrow Wallet Docs](https://sparrowwallet.com/docs/)
- [Electrum Testnet Guide](https://electrum.readthedocs.io/en/latest/testnet.html)

### Comunidad
- [Bitcoin Stack Exchange](https://bitcoin.stackexchange.com/)
- [r/Bitcoin](https://reddit.com/r/Bitcoin)
- [Bitcoin Talk](https://bitcointalk.org/)

## Checklist de Pruebas

Antes de usar fondos reales, asegúrate de haber probado:

- [ ] Generación de script Miniscript
- [ ] Creación de dirección P2WSH
- [ ] Envío de fondos a la dirección
- [ ] Espera del tiempo de bloqueo (si aplica)
- [ ] Proceso de reclamación completo
- [ ] Verificación en block explorer
- [ ] Documentación del proceso
- [ ] Comunicación con herederos

---

**Recuerda**: La testnet es para pruebas. Nunca uses fondos reales sin haber probado exhaustivamente en testnet primero.
