# HeirSats - Bitcoin Inheritance Templates

Una plataforma web para generar plantillas de herencia de Bitcoin usando Miniscript. Crea scripts seguros y direcciones P2WSH para diversos casos de uso de herencia criptográfica.

## 🚀 Características

- **6 Plantillas de Herencia**: Desde herencias simples hasta esquemas complejos con múltiples herederos
- **Seguridad Máxima**: Las claves privadas nunca salen de tu dispositivo
- **Miniscript Avanzado**: Utiliza la tecnología más avanzada para scripts de Bitcoin
- **Pagos en Bitcoin**: Sistema de pago integrado con BTCPay Server
- **PDF Descargable**: Genera documentación completa con instrucciones
- **Testnet Ready**: Prueba tus scripts antes de usar fondos reales
- **Responsive Design**: Funciona perfectamente en todos los dispositivos

## 📋 Plantillas Disponibles

### 1. Herencia Simple 👤
- **Caso de Uso**: El propietario puede gastar en cualquier momento, o el heredero después de 6 meses
- **Complejidad**: Baja
- **Requisitos**: Clave del propietario, clave del heredero, tiempo de espera

### 2. Herencia Multisig 👥
- **Caso de Uso**: Múltiples herederos con consenso requerido para reclamar los fondos
- **Complejidad**: Media
- **Requisitos**: Clave del propietario, múltiples claves de herederos, umbral de consenso

### 3. Herencia con Custodio 🏛️
- **Caso de Uso**: Un custodio autoriza al heredero después del período de espera
- **Complejidad**: Media
- **Requisitos**: Clave del propietario, clave del custodio, clave del heredero

### 4. Liberación Gradual 📅
- **Caso de Uso**: Los fondos se liberan en etapas a lo largo del tiempo
- **Complejidad**: Alta
- **Requisitos**: Clave del propietario, clave del heredero, múltiples tiempos de liberación

### 5. Herencia Filantrópica ❤️
- **Caso de Uso**: El heredero puede reclamar o los fondos van a caridad después de un tiempo
- **Complejidad**: Alta
- **Requisitos**: Clave del propietario, clave del heredero, clave de la caridad

### 6. Prueba de Vida 💓
- **Caso de Uso**: El propietario debe firmar periódicamente o el heredero puede reclamar
- **Complejidad**: Alta
- **Requisitos**: Clave del propietario, clave del heredero, intervalo de prueba de vida

## 🛠️ Instalación y Configuración

### Prerrequisitos

- Node.js 18+ 
- npm o yarn
- Git

### Instalación Local

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/heirsats.git
   cd heirsats
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Configura las variables de entorno**
   ```bash
   cp env.example .env.local
   ```
   
   Edita `.env.local` con tus configuraciones:
   ```env
   # BTCPay Server Configuration
   BTCPAY_SERVER_URL=https://your-btcpay-server.com
   BTCPAY_STORE_ID=your-store-id
   BTCPAY_API_KEY=your-api-key
   
   # Payment Configuration
   PAYMENT_AMOUNT_BTC=0.0001
   PAYMENT_CURRENCY=BTC
   
   # Next.js Configuration
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key
   
   # Bitcoin Network (testnet for development)
   BITCOIN_NETWORK=testnet
   ```

4. **Ejecuta el servidor de desarrollo**
   ```bash
   npm run dev
   ```

5. **Abre tu navegador**
   ```
   http://localhost:3000
   ```

### Despliegue en Vercel

1. **Conecta tu repositorio a Vercel**
   ```bash
   npx vercel
   ```

2. **Configura las variables de entorno en Vercel**
   - Ve a tu proyecto en Vercel Dashboard
   - Settings → Environment Variables
   - Añade todas las variables de `.env.local`

3. **Despliega**
   ```bash
   vercel --prod
   ```

## 🔧 Configuración de BTCPay Server

### 1. Instalar BTCPay Server

Puedes usar BTCPay Server de varias formas:

- **BTCPay Server Docker**: [Guía oficial](https://docs.btcpayserver.org/Docker/)
- **BTCPay Server VPS**: [Guía de instalación](https://docs.btcpayserver.org/Deployment/)
- **BTCPay Server SaaS**: [btcpayserver.org](https://btcpayserver.org/)

### 2. Configurar una Tienda

1. Accede a tu instancia de BTCPay Server
2. Ve a "Stores" → "Create a new store"
3. Configura la tienda con:
   - **Store Name**: HeirSats
   - **Default currency**: BTC
   - **Network**: Testnet (para desarrollo)

### 3. Obtener Credenciales API

1. Ve a tu tienda → "Manage" → "Access Tokens"
2. Crea un nuevo token con permisos:
   - `btcpay.store.canviewinvoices`
   - `btcpay.store.cancreateinvoice`
   - `btcpay.store.canviewpaymentrequests`

3. Copia el token y úsalo como `BTCPAY_API_KEY`

### 4. Configurar Webhooks (Opcional)

Para confirmaciones automáticas de pago:

1. Ve a "Manage" → "Webhooks"
2. Crea un webhook con:
   - **Payload URL**: `https://tu-dominio.com/api/webhooks/btcpay`
   - **Events**: `InvoiceSettled`, `InvoiceExpired`

## 🧪 Pruebas en Testnet

### 1. Configurar Wallet de Testnet

**Sparrow Wallet (Recomendado)**
1. Descarga desde [sparrowwallet.com](https://sparrowwallet.com/)
2. File → Preferences → Server → Testnet
3. Crea una nueva wallet

**Electrum**
1. Descarga desde [electrum.org](https://electrum.org/)
2. Network → Testnet
3. Crea una nueva wallet

### 2. Obtener Bitcoin de Prueba

**Faucets Recomendados:**
- [Mempool Testnet Faucet](https://testnet-faucet.mempool.co/) - 0.01 tBTC por día
- [Bitcoin Testnet Faucet](https://testnet.help/en/btcfaucet/testnet) - 0.001 tBTC por hora

### 3. Probar tu Script

1. **Genera una plantilla** en HeirSats
2. **Envía tBTC** a la dirección P2WSH generada
3. **Espera el tiempo de bloqueo** (si aplica)
4. **Prueba reclamar** usando las claves privadas correspondientes

### 4. Verificar en Block Explorer

- **Testnet Explorer**: [blockstream.info/testnet](https://blockstream.info/testnet)
- Busca tu transacción por ID o dirección

## 🔒 Seguridad

### Mejores Prácticas

- ✅ **Siempre prueba en testnet primero**
- ✅ **Nunca compartas claves privadas**
- ✅ **Haz copias de seguridad seguras**
- ✅ **Verifica las direcciones generadas**
- ✅ **Usa hardware wallets cuando sea posible**

### Advertencias Importantes

- ⚠️ **HeirSats es una herramienta educativa**
- ⚠️ **Verifica todos los scripts generados**
- ⚠️ **Los desarrolladores no se hacen responsables por pérdidas**
- ⚠️ **Usa solo fondos que puedas permitirte perder**

## 📚 Documentación Técnica

### Arquitectura

```
heirsats/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   ├── generate/          # Páginas de generación
│   └── globals.css        # Estilos globales
├── components/            # Componentes React
├── lib/                   # Utilidades y lógica
│   ├── miniscript/        # Generador Miniscript
│   ├── templates/         # Plantillas de herencia
│   ├── validation.ts      # Validación de datos
│   ├── security.ts        # Utilidades de seguridad
│   └── pdf-generator.ts   # Generador de PDFs
└── public/                # Archivos estáticos
```

### Tecnologías Utilizadas

- **Next.js 15**: Framework React con App Router
- **TypeScript**: Tipado estático
- **Tailwind CSS**: Estilos utilitarios
- **bitcoinjs-lib**: Biblioteca Bitcoin
- **jsPDF**: Generación de PDFs
- **CryptoJS**: Cifrado client-side
- **React Hook Form**: Manejo de formularios
- **Zod**: Validación de esquemas

### API Endpoints

- `POST /api/payment/create` - Crear solicitud de pago
- `GET /api/payment/status/[id]` - Verificar estado de pago
- `POST /api/webhooks/btcpay` - Webhook de BTCPay Server

## 🤝 Contribuir

### Cómo Contribuir

1. **Fork el repositorio**
2. **Crea una rama para tu feature**
   ```bash
   git checkout -b feature/nueva-funcionalidad
   ```
3. **Haz commit de tus cambios**
   ```bash
   git commit -m 'Añadir nueva funcionalidad'
   ```
4. **Push a la rama**
   ```bash
   git push origin feature/nueva-funcionalidad
   ```
5. **Abre un Pull Request**

### Estándares de Código

- Usa TypeScript para todo el código
- Sigue las reglas de ESLint y Prettier
- Escribe tests para nuevas funcionalidades
- Documenta cambios importantes

### Reportar Bugs

Usa el [sistema de issues](https://github.com/tu-usuario/heirsats/issues) para reportar bugs. Incluye:

- Descripción detallada del problema
- Pasos para reproducir
- Capturas de pantalla (si aplica)
- Información del navegador y sistema operativo

## 📄 Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## ⚠️ Descargo de Responsabilidad

HeirSats es una herramienta educativa y de demostración. Siempre verifica los scripts generados y prueba en testnet antes de usar fondos reales. Los desarrolladores no se hacen responsables por pérdidas de fondos.

## 📞 Soporte

- **Documentación**: [docs.heirsats.com](https://docs.heirsats.com)
- **Issues**: [GitHub Issues](https://github.com/tu-usuario/heirsats/issues)
- **Email**: support@heirsats.com
- **Twitter**: [@HeirSats](https://twitter.com/HeirSats)

## 🙏 Agradecimientos

- [Miniscript](https://bitcoin.sipa.be/miniscript/) por la especificación
- [BTCPay Server](https://btcpayserver.org/) por la infraestructura de pagos
- [Sparrow Wallet](https://sparrowwallet.com/) por el soporte a Miniscript
- La comunidad Bitcoin por la inspiración y feedback

---

**Hecho con ❤️ para la comunidad Bitcoin**