// Explicaciones simples para usuarios no técnicos
export const FIELD_EXPLANATIONS = {
  // Claves públicas
  ownerKey: "🔑 Tu clave pública de Bitcoin (66 caracteres que empiezan con '02' o '03'). Es como tu dirección bancaria, pero para Bitcoin. La puedes obtener de tu billetera (wallet) en la sección 'Exportar clave pública'.",
  heirKey: "👤 La clave pública de la persona que heredará tus fondos. Debe ser una clave válida de Bitcoin de 66 caracteres. Pídele a tu heredero que te envíe su clave pública desde su billetera.",
  custodianKey: "🏛️ La clave pública de la persona o institución de confianza que custodiará tus fondos. Debe ser alguien que conozcas bien y que tenga experiencia con Bitcoin.",
  charityKey: "❤️ La clave pública de la organización benéfica que recibirá una parte de tus fondos. Contacta con la organización para obtener su clave pública oficial.",
  
  // Tiempo
  months: "⏰ Número de meses que deben pasar antes de que el heredero pueda acceder a los fondos. Ejemplo: 6 = 6 meses de espera.",
  years: "📅 Número de años que deben pasar antes de que el heredero pueda acceder a los fondos. Ejemplo: 2 = 2 años de espera.",
  days: "📆 Número de días que deben pasar antes de que el heredero pueda acceder a los fondos. Ejemplo: 30 = 30 días de espera.",
  
  // Porcentajes
  percentage: "📊 Porcentaje de fondos que se liberarán gradualmente. Ejemplo: 25 = 25% de los fondos se liberan cada vez.",
  charityPercentage: "💝 Porcentaje de fondos que irán a la organización benéfica. Ejemplo: 10 = 10% para caridad, 90% para el heredero.",
  
  // Nombres y descripciones
  heirName: "👨‍👩‍👧‍👦 Nombre completo de la persona que heredará tus fondos. Solo para tu referencia personal.",
  custodianName: "🏢 Nombre de la persona o institución que custodiará tus fondos. Solo para tu referencia personal.",
  charityName: "🌍 Nombre de la organización benéfica que recibirá una parte de tus fondos. Solo para tu referencia personal.",
  description: "📝 Descripción opcional de esta configuración de herencia para tu referencia personal. Ejemplo: 'Herencia para mi hijo Juan'.",
  
  // Configuraciones especiales
  threshold: "✍️ Número mínimo de firmas requeridas para autorizar una transacción. Ejemplo: 2 = se necesitan al menos 2 firmas de 3 posibles.",
  totalSigners: "👥 Número total de personas que pueden firmar transacciones. Ejemplo: 3 = 3 personas pueden firmar.",
  proofInterval: "🔄 Cada cuántos días debes demostrar que estás vivo. Ejemplo: 90 = cada 90 días debes confirmar que sigues vivo.",
  
  // Redes
  network: "🌐 Red de Bitcoin a usar. 'testnet' para pruebas (gratis), 'mainnet' para Bitcoin real (cuesta dinero).",
  
  // Otros
  email: "📧 Tu dirección de email para recibir notificaciones sobre el estado de tu herencia.",
  phone: "📱 Tu número de teléfono para contactos de emergencia.",
  backupKey: "🔄 Una clave pública adicional como respaldo en caso de que pierdas tu clave principal. Es opcional pero recomendado."
}

// Función para obtener la explicación de un campo
export function getFieldExplanation(fieldName: string): string {
  return FIELD_EXPLANATIONS[fieldName as keyof typeof FIELD_EXPLANATIONS] || 
    "Información adicional sobre este campo. Consulta la documentación para más detalles."
}
