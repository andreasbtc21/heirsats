import jsPDF from 'jspdf'
import { type GeneratedScript } from '@/lib/types'

export async function generatePDF(script: GeneratedScript): Promise<void> {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  let yPosition = 20

  // Helper function to add text with word wrapping
  const addText = (text: string, x: number, y: number, maxWidth: number, fontSize: number = 12) => {
    doc.setFontSize(fontSize)
    const lines = doc.splitTextToSize(text, maxWidth)
    doc.text(lines, x, y)
    return y + (lines.length * fontSize * 0.4) + 5
  }

  // Helper function to add a new page if needed
  const checkNewPage = (requiredSpace: number) => {
    if (yPosition + requiredSpace > pageHeight - 20) {
      doc.addPage()
      yPosition = 20
    }
  }

  // Title
  doc.setFontSize(20)
  doc.setFont('helvetica', 'bold')
  doc.text('HeirSats - Plantilla de Herencia Bitcoin', pageWidth / 2, yPosition, { align: 'center' })
  yPosition += 15

  // Template Info
  doc.setFontSize(16)
  doc.setFont('helvetica', 'bold')
  doc.text(`${script.template.icon} ${script.template.name}`, pageWidth / 2, yPosition, { align: 'center' })
  yPosition += 10

  doc.setFontSize(12)
  doc.setFont('helvetica', 'normal')
  yPosition = addText(script.template.description, 20, yPosition, pageWidth - 40)
  yPosition += 10

  // Generated Date
  doc.setFontSize(10)
  doc.setFont('helvetica', 'italic')
  doc.text(`Generado el: ${new Date(script.timestamp).toLocaleString()}`, 20, yPosition)
  yPosition += 15

  // Script Miniscript
  checkNewPage(50)
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text('Script Miniscript', 20, yPosition)
  yPosition += 10

  doc.setFontSize(10)
  doc.setFont('courier', 'normal')
  const scriptLines = doc.splitTextToSize(script.miniscript, pageWidth - 40)
  doc.text(scriptLines, 20, yPosition)
  yPosition += scriptLines.length * 4 + 15

  // P2WSH Address
  checkNewPage(30)
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text('Dirección P2WSH', 20, yPosition)
  yPosition += 10

  doc.setFontSize(10)
  doc.setFont('courier', 'normal')
  const addressLines = doc.splitTextToSize(script.p2wshAddress, pageWidth - 40)
  doc.text(addressLines, 20, yPosition)
  yPosition += addressLines.length * 4 + 15

  // Redeem Script
  checkNewPage(30)
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text('Redeem Script (Hex)', 20, yPosition)
  yPosition += 10

  doc.setFontSize(8)
  doc.setFont('courier', 'normal')
  const redeemLines = doc.splitTextToSize(script.redeemScript, pageWidth - 40)
  doc.text(redeemLines, 20, yPosition)
  yPosition += redeemLines.length * 3 + 15

  // Parameters Used
  checkNewPage(50)
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text('Parámetros Utilizados', 20, yPosition)
  yPosition += 10

  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  Object.entries(script.parameters).forEach(([key, value]) => {
    const label = script.template.fields.find(f => f.name === key)?.label || key
    yPosition = addText(`${label}: ${value}`, 20, yPosition, pageWidth - 40, 10)
  })
  yPosition += 10

  // Instructions
  checkNewPage(100)
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text('Instrucciones para Herederos', 20, yPosition)
  yPosition += 10

  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  script.template.instructions.forEach((instruction, index) => {
    yPosition = addText(`${index + 1}. ${instruction}`, 20, yPosition, pageWidth - 40, 10)
  })
  yPosition += 15

  // Testnet Instructions
  checkNewPage(80)
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text('Instrucciones para Pruebas en Testnet', 20, yPosition)
  yPosition += 10

  const testnetInstructions = [
    '1. Descarga Sparrow Wallet o Electrum',
    '2. Conecta a la red testnet de Bitcoin',
    '3. Crea una nueva wallet y obtén una dirección de prueba',
    '4. Envía algunos tBTC (Bitcoin de prueba) a la dirección P2WSH generada',
    '5. Prueba el proceso de reclamación usando las claves privadas correspondientes',
    '6. Verifica que el script funciona correctamente antes de usar fondos reales'
  ]

  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  testnetInstructions.forEach(instruction => {
    yPosition = addText(instruction, 20, yPosition, pageWidth - 40, 10)
  })
  yPosition += 15

  // Security Warnings
  checkNewPage(60)
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text('⚠️ Advertencias de Seguridad', 20, yPosition)
  yPosition += 10

  const securityWarnings = [
    '• Guarda este documento en un lugar seguro',
    '• Informa a tus herederos sobre la existencia de estos fondos',
    '• Asegúrate de que tengan acceso a las claves privadas necesarias',
    '• Prueba el proceso de reclamación en testnet primero',
    '• Considera usar hardware wallets para mayor seguridad',
    '• Haz copias de seguridad de las claves privadas'
  ]

  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  securityWarnings.forEach(warning => {
    yPosition = addText(warning, 20, yPosition, pageWidth - 40, 10)
  })
  yPosition += 15

  // Disclaimer
  checkNewPage(40)
  doc.setFontSize(10)
  doc.setFont('helvetica', 'italic')
  const disclaimer = 'Descargo de Responsabilidad: Este documento es generado por HeirSats como herramienta educativa. Siempre verifica los scripts generados y prueba en testnet antes de usar fondos reales. Los desarrolladores no se hacen responsables por pérdidas de fondos.'
  
  yPosition = addText(disclaimer, 20, yPosition, pageWidth - 40, 10)

  // Footer
  doc.setFontSize(8)
  doc.setFont('helvetica', 'normal')
  doc.text('Generado por HeirSats - https://heirsats.com', pageWidth / 2, pageHeight - 10, { align: 'center' })

  // Download the PDF
  const fileName = `heirsats-${script.template.id}-${new Date().toISOString().split('T')[0]}.pdf`
  doc.save(fileName)
}
