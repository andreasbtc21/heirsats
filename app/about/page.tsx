import { Shield, Zap, Lock, Users, Heart, Code } from 'lucide-react'

export const metadata = {
  title: 'Acerca de HeirSats - Bitcoin Inheritance Templates',
  description: 'Conoce más sobre HeirSats, la plataforma para generar plantillas de herencia de Bitcoin usando Miniscript.'
}

export default function AboutPage() {
  const features = [
    {
      icon: Shield,
      title: 'Seguridad Máxima',
      description: 'Las claves privadas nunca salen de tu dispositivo. Todo el procesamiento ocurre en el navegador.'
    },
    {
      icon: Zap,
      title: 'Miniscript Avanzado',
      description: 'Utilizamos la tecnología Miniscript más avanzada para scripts de Bitcoin seguros y eficientes.'
    },
    {
      icon: Lock,
      title: 'Client-Side',
      description: 'Todo el procesamiento de scripts y generación de direcciones ocurre en tu dispositivo.'
    },
    {
      icon: Users,
      title: 'Múltiples Casos de Uso',
      description: '6 plantillas diferentes para cubrir diversos escenarios de herencia de Bitcoin.'
    },
    {
      icon: Heart,
      title: 'Fácil de Usar',
      description: 'Interfaz intuitiva diseñada para usuarios no técnicos.'
    },
    {
      icon: Code,
      title: 'Open Source',
      description: 'Código abierto y transparente. Puedes verificar cada línea de código.'
    }
  ]

  const team = [
    {
      name: 'Equipo HeirSats',
      role: 'Desarrolladores',
      description: 'Apasionados por Bitcoin y la seguridad criptográfica.',
      image: '👥'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Acerca de HeirSats
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            HeirSats es una plataforma innovadora que permite crear plantillas de herencia 
            de Bitcoin usando la tecnología Miniscript más avanzada.
          </p>
        </div>

        {/* Mission */}
        <div className="card p-8 mb-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Nuestra Misión
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
              Democratizar el acceso a la herencia criptográfica segura. Creemos que todos 
              deberían poder proteger sus fondos de Bitcoin para el futuro, sin necesidad 
              de conocimientos técnicos avanzados.
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Características Principales
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-6 text-center">
                <div className="w-16 h-16 bg-bitcoin-100 dark:bg-bitcoin-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-bitcoin-600 dark:text-bitcoin-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technology */}
        <div className="card p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Tecnología
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Miniscript
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Miniscript es una representación legible y analizable de scripts de Bitcoin. 
                Permite crear scripts complejos de manera segura y verificable.
              </p>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>• Scripts legibles y analizables</li>
                <li>• Verificación automática de seguridad</li>
                <li>• Optimización automática de costos</li>
                <li>• Compatibilidad con wallets modernas</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                P2WSH (Pay-to-Witness-Script-Hash)
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                P2WSH es un tipo de dirección Bitcoin que permite scripts complejos 
                con mejor eficiencia y seguridad.
              </p>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>• Scripts complejos en la testnet</li>
                <li>• Menor costo de transacción</li>
                <li>• Mayor seguridad criptográfica</li>
                <li>• Soporte nativo en wallets modernas</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Nuestro Equipo
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card p-6 text-center">
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-bitcoin-500 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="card p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Nuestros Valores
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Seguridad
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                La seguridad es nuestra prioridad. Nunca comprometemos la privacidad de nuestros usuarios.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Transparencia
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Código abierto y transparente. Puedes verificar cada línea de código.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Accesibilidad
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Hacemos la tecnología avanzada accesible para todos, sin importar su nivel técnico.
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            ¿Tienes Preguntas?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Estamos aquí para ayudarte. Si tienes preguntas sobre HeirSats o necesitas 
            asistencia con tus plantillas de herencia, no dudes en contactarnos.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:support@heirsats.com"
              className="btn-primary inline-flex items-center px-6 py-3"
            >
              Contactar Soporte
            </a>
            <a
              href="https://github.com/tu-usuario/heirsats"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center px-6 py-3"
            >
              Ver en GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
