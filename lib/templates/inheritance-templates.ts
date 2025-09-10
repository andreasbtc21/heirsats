import { InheritanceTemplate } from '@/lib/types'

export const INHERITANCE_TEMPLATES: InheritanceTemplate[] = [
  {
    id: 'simple',
    name: 'Herencia Simple',
    description: 'El propietario puede gastar en cualquier momento, o el heredero después de 6 meses',
    icon: '👤',
    fields: [
      {
        name: 'ownerKey',
        label: 'Clave Pública del Propietario',
        type: 'text',
        required: true,
        placeholder: '02...',
        validation: {
          pattern: '^[0-9a-fA-F]{66}$',
          message: 'Debe ser una clave pública válida de 66 caracteres'
        }
      },
      {
        name: 'heirKey',
        label: 'Clave Pública del Heredero',
        type: 'text',
        required: true,
        placeholder: '02...',
        validation: {
          pattern: '^[0-9a-fA-F]{66}$',
          message: 'Debe ser una clave pública válida de 66 caracteres'
        }
      },
      {
        name: 'months',
        label: 'Meses de Espera',
        type: 'number',
        required: true,
        placeholder: '6',
        validation: {
          min: 1,
          max: 120,
          message: 'Debe estar entre 1 y 120 meses'
        }
      }
    ],
    miniscriptGenerator: 'simple',
    instructions: [
      'El propietario puede gastar los fondos en cualquier momento',
      'Si el propietario no está disponible, el heredero puede reclamar después del tiempo de espera',
      'Guarda las claves privadas de forma segura',
      'Informa al heredero sobre la existencia de estos fondos'
    ]
  },
  {
    id: 'multisig',
    name: 'Herencia Multisig',
    description: 'Múltiples herederos con consenso requerido para reclamar los fondos',
    icon: '👥',
    fields: [
      {
        name: 'ownerKey',
        label: 'Clave Pública del Propietario',
        type: 'text',
        required: true,
        placeholder: '02...',
        validation: {
          pattern: '^[0-9a-fA-F]{66}$',
          message: 'Debe ser una clave pública válida de 66 caracteres'
        }
      },
      {
        name: 'heirKeys',
        label: 'Claves Públicas de los Herederos (separadas por comas)',
        type: 'textarea',
        required: true,
        placeholder: '02..., 02..., 02...',
        validation: {
          message: 'Debe contener al menos 2 claves públicas válidas'
        }
      },
      {
        name: 'threshold',
        label: 'Umbral de Consenso',
        type: 'number',
        required: true,
        placeholder: '2',
        validation: {
          min: 2,
          max: 10,
          message: 'Debe estar entre 2 y el número de herederos'
        }
      },
      {
        name: 'months',
        label: 'Meses de Espera',
        type: 'number',
        required: true,
        placeholder: '6',
        validation: {
          min: 1,
          max: 120,
          message: 'Debe estar entre 1 y 120 meses'
        }
      }
    ],
    miniscriptGenerator: 'multisig',
    instructions: [
      'El propietario puede gastar los fondos en cualquier momento',
      'Los herederos necesitan alcanzar el umbral de consenso para reclamar',
      'Asegúrate de que todos los herederos tengan acceso a sus claves privadas',
      'Considera la distribución geográfica de los herederos'
    ]
  },
  {
    id: 'custodian',
    name: 'Herencia con Custodio',
    description: 'Un custodio autoriza al heredero después del período de espera',
    icon: '🏛️',
    fields: [
      {
        name: 'ownerKey',
        label: 'Clave Pública del Propietario',
        type: 'text',
        required: true,
        placeholder: '02...',
        validation: {
          pattern: '^[0-9a-fA-F]{66}$',
          message: 'Debe ser una clave pública válida de 66 caracteres'
        }
      },
      {
        name: 'custodianKey',
        label: 'Clave Pública del Custodio',
        type: 'text',
        required: true,
        placeholder: '02...',
        validation: {
          pattern: '^[0-9a-fA-F]{66}$',
          message: 'Debe ser una clave pública válida de 66 caracteres'
        }
      },
      {
        name: 'heirKey',
        label: 'Clave Pública del Heredero',
        type: 'text',
        required: true,
        placeholder: '02...',
        validation: {
          pattern: '^[0-9a-fA-F]{66}$',
          message: 'Debe ser una clave pública válida de 66 caracteres'
        }
      },
      {
        name: 'months',
        label: 'Meses de Espera',
        type: 'number',
        required: true,
        placeholder: '6',
        validation: {
          min: 1,
          max: 120,
          message: 'Debe estar entre 1 y 120 meses'
        }
      }
    ],
    miniscriptGenerator: 'custodian',
    instructions: [
      'El propietario puede gastar los fondos en cualquier momento',
      'El custodio y el heredero deben colaborar después del período de espera',
      'Elige un custodio confiable (abogado, notario, etc.)',
      'Asegúrate de que el custodio entienda sus responsabilidades'
    ]
  },
  {
    id: 'gradual',
    name: 'Liberación Gradual',
    description: 'Los fondos se liberan en etapas a lo largo del tiempo',
    icon: '📅',
    fields: [
      {
        name: 'ownerKey',
        label: 'Clave Pública del Propietario',
        type: 'text',
        required: true,
        placeholder: '02...',
        validation: {
          pattern: '^[0-9a-fA-F]{66}$',
          message: 'Debe ser una clave pública válida de 66 caracteres'
        }
      },
      {
        name: 'heirKey',
        label: 'Clave Pública del Heredero',
        type: 'text',
        required: true,
        placeholder: '02...',
        validation: {
          pattern: '^[0-9a-fA-F]{66}$',
          message: 'Debe ser una clave pública válida de 66 caracteres'
        }
      },
      {
        name: 'firstReleaseMonths',
        label: 'Primera Liberación (meses)',
        type: 'number',
        required: true,
        placeholder: '6',
        validation: {
          min: 1,
          max: 60,
          message: 'Debe estar entre 1 y 60 meses'
        }
      },
      {
        name: 'secondReleaseMonths',
        label: 'Segunda Liberación (meses)',
        type: 'number',
        required: true,
        placeholder: '12',
        validation: {
          min: 1,
          max: 120,
          message: 'Debe estar entre 1 y 120 meses'
        }
      }
    ],
    miniscriptGenerator: 'gradual',
    instructions: [
      'El propietario puede gastar los fondos en cualquier momento',
      'El heredero puede reclamar una parte después de la primera liberación',
      'El heredero puede reclamar el resto después de la segunda liberación',
      'Útil para herencias de grandes cantidades'
    ]
  },
  {
    id: 'philanthropic',
    name: 'Herencia Filantrópica',
    description: 'El heredero puede reclamar o los fondos van a caridad después de un tiempo',
    icon: '❤️',
    fields: [
      {
        name: 'ownerKey',
        label: 'Clave Pública del Propietario',
        type: 'text',
        required: true,
        placeholder: '02...',
        validation: {
          pattern: '^[0-9a-fA-F]{66}$',
          message: 'Debe ser una clave pública válida de 66 caracteres'
        }
      },
      {
        name: 'heirKey',
        label: 'Clave Pública del Heredero',
        type: 'text',
        required: true,
        placeholder: '02...',
        validation: {
          pattern: '^[0-9a-fA-F]{66}$',
          message: 'Debe ser una clave pública válida de 66 caracteres'
        }
      },
      {
        name: 'charityKey',
        label: 'Clave Pública de la Caridad',
        type: 'text',
        required: true,
        placeholder: '02...',
        validation: {
          pattern: '^[0-9a-fA-F]{66}$',
          message: 'Debe ser una clave pública válida de 66 caracteres'
        }
      },
      {
        name: 'heirMonths',
        label: 'Meses para Heredero',
        type: 'number',
        required: true,
        placeholder: '6',
        validation: {
          min: 1,
          max: 60,
          message: 'Debe estar entre 1 y 60 meses'
        }
      },
      {
        name: 'charityMonths',
        label: 'Meses para Caridad',
        type: 'number',
        required: true,
        placeholder: '12',
        validation: {
          min: 1,
          max: 120,
          message: 'Debe estar entre 1 y 120 meses'
        }
      }
    ],
    miniscriptGenerator: 'philanthropic',
    instructions: [
      'El propietario puede gastar los fondos en cualquier momento',
      'El heredero tiene prioridad para reclamar en el primer período',
      'Si el heredero no reclama, la caridad puede reclamar después',
      'Asegúrate de que la organización benéfica tenga la clave privada'
    ]
  },
  {
    id: 'proof-of-life',
    name: 'Prueba de Vida',
    description: 'El propietario debe firmar periódicamente o el heredero puede reclamar',
    icon: '💓',
    fields: [
      {
        name: 'ownerKey',
        label: 'Clave Pública del Propietario',
        type: 'text',
        required: true,
        placeholder: '02...',
        validation: {
          pattern: '^[0-9a-fA-F]{66}$',
          message: 'Debe ser una clave pública válida de 66 caracteres'
        }
      },
      {
        name: 'heirKey',
        label: 'Clave Pública del Heredero',
        type: 'text',
        required: true,
        placeholder: '02...',
        validation: {
          pattern: '^[0-9a-fA-F]{66}$',
          message: 'Debe ser una clave pública válida de 66 caracteres'
        }
      },
      {
        name: 'months',
        label: 'Meses de Espera Inicial',
        type: 'number',
        required: true,
        placeholder: '6',
        validation: {
          min: 1,
          max: 60,
          message: 'Debe estar entre 1 y 60 meses'
        }
      },
      {
        name: 'proofIntervalMonths',
        label: 'Intervalo de Prueba de Vida (meses)',
        type: 'number',
        required: true,
        placeholder: '12',
        validation: {
          min: 1,
          max: 120,
          message: 'Debe estar entre 1 y 120 meses'
        }
      }
    ],
    miniscriptGenerator: 'proof-of-life',
    instructions: [
      'El propietario puede gastar los fondos en cualquier momento',
      'El propietario debe proporcionar prueba de vida periódicamente',
      'Si no hay prueba de vida, el heredero puede reclamar',
      'Útil para proteger contra secuestro o incapacidad'
    ]
  }
]
