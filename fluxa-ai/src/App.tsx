import { Brain, Calendar, Clock, Phone, Mail, MapPin, CheckCircle, ArrowRight, Zap, Shield, Users, MessageCircle } from 'lucide-react';

export function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                FLUXA AI
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#inicio" className="text-gray-600 hover:text-violet-600 transition-colors font-medium">Inicio</a>
              <a href="#servicios" className="text-gray-600 hover:text-violet-600 transition-colors font-medium">Servicios</a>
              <a href="#beneficios" className="text-gray-600 hover:text-violet-600 transition-colors font-medium">Beneficios</a>
              <a href="#contacto" className="text-gray-600 hover:text-violet-600 transition-colors font-medium">Contacto</a>
            </div>
            <a href="#contacto" className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium hover:shadow-lg hover:shadow-violet-500/25 transition-all">
              Solicitar Demo
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="pt-24 pb-20 lg:pt-32 lg:pb-32 bg-gradient-to-br from-violet-50 via-indigo-50 to-purple-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-violet-100/50"></div>
        <div className="absolute top-20 right-20 w-72 h-72 bg-violet-200 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-30"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-sm font-medium">
                <Zap className="w-4 h-4" />
                <span>Inteligencia Artificial para Salud</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                El Bot de IA que tu{' '}
                <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                  Clínica en Murcia
                </span>{' '}
                necesita
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Automatiza la gestión de citas, consultas frecuentes y seguimiento de pacientes.
                Más tiempo para tus pacientes, menos carga administrativa.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#contacto" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl hover:shadow-violet-500/25 transition-all">
                  Solicitar Demo Gratis
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a href="#servicios" className="inline-flex items-center justify-center gap-2 bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold border border-gray-200 hover:border-violet-300 hover:bg-violet-50 transition-all">
                  Conocer Más
                </a>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-600 text-sm">Integración Rápida</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-600 text-sm">Soporte 24/7</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-600 text-sm">Datos Seguros</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative bg-white rounded-2xl shadow-2xl shadow-violet-500/10 p-8">
                <div className="absolute -top-4 -right-4 bg-green-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                  +60% ahorro
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-violet-50 rounded-xl">
                    <div className="w-10 h-10 bg-violet-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-5 h-5 text-violet-600" />
                    </div>
                    <div>
                      <p className="text-gray-800 font-medium">"Quiero pedir cita para mañana"</p>
                      <p className="text-xs text-gray-500 mt-1">Paciente • WhatsApp</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-indigo-50 rounded-xl ml-8">
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Brain className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-gray-800 font-medium">"Perfecto, tengo disponible a las 10:30h o 14:00h. ¿Cuál prefieres?"</p>
                      <p className="text-xs text-gray-500 mt-1">FLUXA Bot • Respuesta instantánea</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-green-50 rounded-xl">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-gray-800 font-medium">"Cita confirmada para mañana 10:30h con el Dr. García"</p>
                      <p className="text-xs text-gray-500 mt-1">Agenda sincronizada</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Soluciones de IA para tu Clínica
            </h2>
            <p className="text-lg text-gray-600">
              Automatiza los procesos más demandados de tu consulta con tecnología de inteligencia artificial avanzada
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white border border-gray-200 rounded-2xl p-8 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300">
              <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Calendar className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Citas 24/7</h3>
              <p className="text-gray-600 leading-relaxed">
                Bot inteligente que gestiona tu agenda en tiempo real, incluso fuera del horario comercial.
                Los pacientes reservan cuando quieren, sin esperas.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Agenda automática sin errores
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Recordatorios personalizados
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Reasignación inteligente
                </li>
              </ul>
            </div>

            <div className="group bg-white border border-gray-200 rounded-2xl p-8 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300">
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Asistente Médico</h3>
              <p className="text-gray-600 leading-relaxed">
                Respuestas inmediatas a las dudas frecuentes de tus pacientes.
                Información verificada y actualizada siempre disponible.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Preguntas frecuentes resueltas
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Indicaciones pre-visita
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Soporte multicanal
                </li>
              </ul>
            </div>

            <div className="group bg-white border border-gray-200 rounded-2xl p-8 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Seguimiento de Pacientes</h3>
              <p className="text-gray-600 leading-relaxed">
                Mantén informados a tus pacientes con actualizaciones personalizadas
                y mejora su experiencia en cada interacción.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Notificaciones automáticas
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Encuestas de satisfacción
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Gestión de citas de seguimiento
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Comparison Section */}
      <section id="beneficios" className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-violet-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              ¿Por qué elegir FLUXA AI?
            </h2>
            <p className="text-lg text-gray-600">
              Compara cómo FLUXA Bot transforma la gestión de tu clínica frente a los métodos tradicionales
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="grid lg:grid-cols-3">
              <div className="p-8 bg-gray-100">
                <h3 className="text-lg font-semibold text-gray-500">Característica</h3>
              </div>
              <div className="p-8 bg-gradient-to-br from-violet-600 to-indigo-600">
                <h3 className="text-lg font-semibold text-white">Con FLUXA Bot</h3>
              </div>
              <div className="p-8 bg-gray-200">
                <h3 className="text-lg font-semibold text-gray-600">Gestión Tradicional</h3>
              </div>
            </div>

            <div className="divide-y divide-gray-100">
              <div className="grid lg:grid-cols-3">
                <div className="p-8 bg-gray-50">
                  <h4 className="font-semibold text-gray-900">Disponibilidad</h4>
                  <p className="text-sm text-gray-500 mt-1">Horarios de atención</p>
                </div>
                <div className="p-8 bg-violet-50/50">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-violet-600" />
                    <span className="font-semibold text-violet-700">24 horas / 365 días</span>
                  </div>
                </div>
                <div className="p-8">
                  <span className="text-gray-600">Solo horario de oficina</span>
                </div>
              </div>

              <div className="grid lg:grid-cols-3">
                <div className="p-8 bg-gray-50">
                  <h4 className="font-semibold text-gray-900">Tiempo de Respuesta</h4>
                  <p className="text-sm text-gray-500 mt-1">Rapidez en atender</p>
                </div>
                <div className="p-8 bg-violet-50/50">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-green-500" />
                    <span className="font-semibold text-green-600">Instantáneo</span>
                  </div>
                </div>
                <div className="p-8">
                  <span className="text-gray-600">Varios minutos/horas</span>
                </div>
              </div>

              <div className="grid lg:grid-cols-3">
                <div className="p-8 bg-gray-50">
                  <h4 className="font-semibold text-gray-900">Coste Operativo</h4>
                  <p className="text-sm text-gray-500 mt-1">Inversión mensual</p>
                </div>
                <div className="p-8 bg-violet-50/50">
                  <div className="flex items-center gap-2">
                    <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      -60%
                    </div>
                    <span className="font-semibold text-green-600">Reducción</span>
                  </div>
                </div>
                <div className="p-8">
                  <span className="text-gray-600">Coste fijo elevado</span>
                </div>
              </div>

              <div className="grid lg:grid-cols-3">
                <div className="p-8 bg-gray-50">
                  <h4 className="font-semibold text-gray-900">Errores de Agenda</h4>
                  <p className="text-sm text-gray-500 mt-1">Confiabilidad</p>
                </div>
                <div className="p-8 bg-violet-50/50">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="font-semibold text-green-600">Cero errores (Sincronización IA)</span>
                  </div>
                </div>
                <div className="p-8">
                  <span className="text-gray-600">Posibles errores humanos</span>
                </div>
              </div>

              <div className="grid lg:grid-cols-3">
                <div className="p-8 bg-gray-50">
                  <h4 className="font-semibold text-gray-900">Seguridad de Datos</h4>
                  <p className="text-sm text-gray-500 mt-1">Protección de información</p>
                </div>
                <div className="p-8 bg-violet-50/50">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-violet-600" />
                    <span className="font-semibold text-violet-700">Cumplimiento RGPD</span>
                  </div>
                </div>
                <div className="p-8">
                  <span className="text-gray-600">Varía según sistema</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Focus Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-3xl blur-xl opacity-20"></div>
                <div className="relative bg-gradient-to-br from-violet-100 to-indigo-100 rounded-3xl p-12">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white rounded-2xl p-6 shadow-lg">
                      <div className="text-4xl font-bold text-violet-600">365</div>
                      <div className="text-sm text-gray-600 mt-1">Días disponible</div>
                    </div>
                    <div className="bg-white rounded-2xl p-6 shadow-lg">
                      <div className="text-4xl font-bold text-indigo-600">24h</div>
                      <div className="text-sm text-gray-600 mt-1">Respuesta inmediata</div>
                    </div>
                    <div className="bg-white rounded-2xl p-6 shadow-lg">
                      <div className="text-4xl font-bold text-purple-600">100%</div>
                      <div className="text-sm text-gray-600 mt-1">Integración</div>
                    </div>
                    <div className="bg-white rounded-2xl p-6 shadow-lg">
                      <div className="text-4xl font-bold text-pink-600">0</div>
                      <div className="text-sm text-gray-600 mt-1">Errores de agenda</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-sm font-medium">
                <MapPin className="w-4 h-4" />
                <span>Enfoque Regional - Región de Murcia</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Expertos en el ecosistema de salud murciano
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Entendemos las necesidades específicas de las clínicas y profesionales de la salud en Murcia.
                Nuestra solución está diseñada para adaptarse a la realidad del sector sanitario regional,
                combinando tecnología de vanguardia con la cercanía que caracteriza a nuestra tierra.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-gray-700">Conectamos con tu software médico actual de forma segura</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-gray-700">Personalizamos la solución según tu especialidad</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-gray-700">Soporte local en tu zona horaria y contexto sanitario</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 lg:py-32 bg-gradient-to-br from-violet-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-white space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold">
                Transforma la gestión de tu clínica hoy
              </h2>
              <p className="text-xl text-violet-100 leading-relaxed">
                Solicita una demo personalizada y descubre cómo FLUXA AI puede revolucionar
                la atención a tus pacientes en Murcia.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-violet-200">Teléfono</div>
                    <div className="font-semibold">+34 968 XXX XXX</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-violet-200">Email</div>
                    <div className="font-semibold">info@fluxaai.es</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-violet-200">Ubicación</div>
                    <div className="font-semibold">Región de Murcia, España</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Solicitar Demo Gratuita</h3>
              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nombre completo</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none transition-all"
                    placeholder="Dr./Dra. Juan García"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email de contacto</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none transition-all"
                    placeholder="jgarcia@clinica.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nombre de la clínica</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none transition-all"
                    placeholder="ClínicaSalud Murcia"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none transition-all"
                    placeholder="+34 600 000 000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">¿En qué podemos ayudarte?</label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none transition-all resize-none"
                    placeholder="Cuéntanos más sobre tu clínica y cómo te gustaría automatizar..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl hover:shadow-violet-500/25 transition-all flex items-center justify-center gap-2"
                >
                  Solicitar Demo
                  <ArrowRight className="w-5 h-5" />
                </button>
                <p className="text-sm text-gray-500 text-center">
                  Al enviar este formulario, aceptas nuestra política de privacidad.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">FLUXA AI</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Inteligencia artificial para el sector sanitario. Automatización inteligente
                para clínicas en la Región de Murcia.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Servicios</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#servicios" className="hover:text-white transition-colors">Citas 24/7</a></li>
                <li><a href="#servicios" className="hover:text-white transition-colors">Asistente Médico</a></li>
                <li><a href="#servicios" className="hover:text-white transition-colors">Seguimiento de Pacientes</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#inicio" className="hover:text-white transition-colors">Sobre Nosotros</a></li>
                <li><a href="#beneficios" className="hover:text-white transition-colors">Beneficios</a></li>
                <li><a href="#contacto" className="hover:text-white transition-colors">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  info@fluxaai.es
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Murcia, España
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 FLUXA AI - Murcia AI Agency. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Política de Privacidad</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Términos de Servicio</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;