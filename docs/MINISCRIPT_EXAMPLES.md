# Ejemplos de Scripts Miniscript para Herencia

Este documento contiene ejemplos detallados de los scripts Miniscript generados por HeirSats para cada plantilla de herencia.

## 1. Herencia Simple

### Descripción
El propietario puede gastar en cualquier momento, o el heredero después de 6 meses.

### Script Miniscript
```
or_d(pk(02a1b2c3d4e5f6...),and_v(v:pkh(02f6e5d4c3b2a1...),older(25920)))
```

### Parámetros
- `02a1b2c3d4e5f6...`: Clave pública del propietario (comprimida)
- `02f6e5d4c3b2a1...`: Clave pública del heredero (comprimida)
- `25920`: Bloques de Bitcoin (6 meses ≈ 25,920 bloques)

### Interpretación
- `pk(owner)`: El propietario puede gastar con su clave privada
- `or_d`: Disjuntor (si la primera condición falla, evalúa la segunda)
- `pkh(heir)`: El heredero puede gastar con su clave privada
- `older(25920)`: Debe esperar 25,920 bloques (6 meses)

## 2. Herencia Multisig

### Descripción
Múltiples herederos con consenso requerido para reclamar los fondos.

### Script Miniscript
```
or_d(pk(02a1b2c3d4e5f6...),and_v(v:thresh(2,pkh(02f6e5d4c3b2a1...),pkh(02b2a1f6e5d4c3...),pkh(02c3b2a1f6e5d4...)),older(25920)))
```

### Parámetros
- `02a1b2c3d4e5f6...`: Clave pública del propietario
- `thresh(2,...)`: Umbral de 2 de 3 herederos
- `02f6e5d4c3b2a1...`: Clave pública del heredero 1
- `02b2a1f6e5d4c3...`: Clave pública del heredero 2
- `02c3b2a1f6e5d4...`: Clave pública del heredero 3
- `25920`: Bloques de espera (6 meses)

### Interpretación
- `thresh(2,pkh1,pkh2,pkh3)`: Al menos 2 de 3 herederos deben firmar
- Los herederos deben colaborar para reclamar los fondos
- Útil para distribuir responsabilidad entre múltiples personas

## 3. Herencia con Custodio

### Descripción
Un custodio autoriza al heredero después del período de espera.

### Script Miniscript
```
or_d(pk(02a1b2c3d4e5f6...),and_v(v:and_v(v:pkh(02c3b2a1f6e5d4...),v:pkh(02f6e5d4c3b2a1...)),older(25920)))
```

### Parámetros
- `02a1b2c3d4e5f6...`: Clave pública del propietario
- `02c3b2a1f6e5d4...`: Clave pública del custodio
- `02f6e5d4c3b2a1...`: Clave pública del heredero
- `25920`: Bloques de espera (6 meses)

### Interpretación
- `and_v(v:pkh(custodian),v:pkh(heir))`: Tanto el custodio como el heredero deben firmar
- El custodio actúa como verificador de la identidad del heredero
- Útil cuando se necesita un tercero confiable (abogado, notario)

## 4. Liberación Gradual

### Descripción
Los fondos se liberan en etapas a lo largo del tiempo.

### Script Miniscript
```
or_d(pk(02a1b2c3d4e5f6...),or_d(and_v(v:pkh(02f6e5d4c3b2a1...),older(12960)),and_v(v:pkh(02f6e5d4c3b2a1...),older(51840))))
```

### Parámetros
- `02a1b2c3d4e5f6...`: Clave pública del propietario
- `02f6e5d4c3b2a1...`: Clave pública del heredero
- `12960`: Primera liberación (3 meses)
- `51840`: Segunda liberación (12 meses)

### Interpretación
- `or_d`: Disjuntor anidado para múltiples opciones
- Primera opción: heredero puede reclamar después de 3 meses
- Segunda opción: heredero puede reclamar después de 12 meses
- Útil para herencias de grandes cantidades

## 5. Herencia Filantrópica

### Descripción
El heredero puede reclamar o los fondos van a caridad después de un tiempo.

### Script Miniscript
```
or_d(pk(02a1b2c3d4e5f6...),or_d(and_v(v:pkh(02f6e5d4c3b2a1...),older(25920)),and_v(v:pkh(02d4c3b2a1f6e5...),older(51840))))
```

### Parámetros
- `02a1b2c3d4e5f6...`: Clave pública del propietario
- `02f6e5d4c3b2a1...`: Clave pública del heredero
- `02d4c3b2a1f6e5...`: Clave pública de la caridad
- `25920`: Tiempo para heredero (6 meses)
- `51840`: Tiempo para caridad (12 meses)

### Interpretación
- El heredero tiene prioridad para reclamar en los primeros 6 meses
- Si no reclama, la caridad puede reclamar después de 12 meses
- Útil para combinar herencia familiar con donación benéfica

## 6. Prueba de Vida

### Descripción
El propietario debe firmar periódicamente o el heredero puede reclamar.

### Script Miniscript
```
or_d(pk(02a1b2c3d4e5f6...),or_d(and_v(v:pkh(02f6e5d4c3b2a1...),older(25920)),and_v(v:and_v(v:pkh(02f6e5d4c3b2a1...),older(51840)),v:checklocktimeverify)))
```

### Parámetros
- `02a1b2c3d4e5f6...`: Clave pública del propietario
- `02f6e5d4c3b2a1...`: Clave pública del heredero
- `25920`: Tiempo de espera inicial (6 meses)
- `51840`: Intervalo de prueba de vida (12 meses)
- `checklocktimeverify`: Verificación de tiempo de bloqueo

### Interpretación
- El propietario puede gastar en cualquier momento
- Si no hay actividad por 6 meses, el heredero puede reclamar
- Si no hay actividad por 12 meses, se requiere verificación adicional
- Útil para proteger contra secuestro o incapacidad

## Conversión de Tiempo a Bloques

Bitcoin produce aproximadamente un bloque cada 10 minutos:

- **1 hora** = 6 bloques
- **1 día** = 1,440 bloques
- **1 semana** = 10,080 bloques
- **1 mes** = 43,200 bloques (aproximado)
- **6 meses** = 259,200 bloques (aproximado)
- **1 año** = 525,600 bloques (aproximado)

## Validación de Scripts

### Herramientas Recomendadas

1. **Sparrow Wallet**: Soporte nativo para Miniscript
2. **Electrum**: Scripts personalizados
3. **Bitcoin Core**: Validación completa

### Comandos de Validación

```bash
# Validar script con Bitcoin Core
bitcoin-cli decodescript "script_hex"

# Verificar dirección P2WSH
bitcoin-cli validateaddress "tb1q..."
```

## Pruebas en Testnet

### 1. Generar Script
```javascript
const miniscript = "or_d(pk(02a1b2c3d4e5f6...),and_v(v:pkh(02f6e5d4c3b2a1...),older(100)))"
```

### 2. Crear Transacción de Prueba
```bash
# Enviar tBTC a la dirección P2WSH
bitcoin-cli -testnet sendtoaddress "tb1q..." 0.001
```

### 3. Esperar Bloques
```bash
# Generar bloques para acelerar el tiempo
bitcoin-cli -testnet generatetoaddress 100 "tb1q..."
```

### 4. Reclamar Fondos
```bash
# Crear transacción de gasto
bitcoin-cli -testnet createrawtransaction "inputs" "outputs"
```

## Consideraciones de Seguridad

### Validación de Claves Públicas
- Verificar formato (66 caracteres para comprimidas)
- Confirmar que no son claves privadas
- Validar que pertenecen a la red correcta

### Pruebas Exhaustivas
- Probar todos los caminos del script
- Verificar tiempos de bloqueo
- Confirmar que las claves funcionan

### Backup y Recuperación
- Guardar scripts en múltiples ubicaciones
- Documentar el proceso de reclamación
- Informar a los herederos sobre la existencia

## Recursos Adicionales

- [Miniscript Specification](https://bitcoin.sipa.be/miniscript/)
- [Bitcoin Script Documentation](https://en.bitcoin.it/wiki/Script)
- [P2WSH Guide](https://en.bitcoin.it/wiki/Pay_to_script_hash)
- [Testnet Faucets](https://en.bitcoin.it/wiki/Testnet#Faucets)
