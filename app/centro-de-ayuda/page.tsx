import React from 'react';

export default function CentroAyudaPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col items-center py-20 px-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Centro de Ayuda</h1>
          <p className="text-gray-500 text-lg">Encuentra respuestas rápidas y guías sobre cómo utilizar la plataforma Gamna.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* FAQ Item 1 */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-gray-200 transition-colors">
            <h3 className="text-xl font-bold text-gray-900 mb-3">¿Cómo funciona la suscripción?</h3>
            <p className="text-gray-600 leading-relaxed">
              Nuestra plataforma funciona mediante un modelo de suscripción premium que te da acceso inmediato a todas las licencias digitales disponibles en nuestro catálogo.
            </p>
          </div>
          {/* FAQ Item 2 */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-gray-200 transition-colors">
            <h3 className="text-xl font-bold text-gray-900 mb-3">¿Cómo puedo ser vendedor?</h3>
            <p className="text-gray-600 leading-relaxed">
              Para afiliarte como vendedor, debes dirigirte a la sección de configuración de tu cuenta y aplicar al programa de partners llenando el formulario correspondiente.
            </p>
          </div>
          {/* FAQ Item 3 */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-gray-200 transition-colors">
            <h3 className="text-xl font-bold text-gray-900 mb-3">¿Qué métodos de pago aceptan?</h3>
            <p className="text-gray-600 leading-relaxed">
              Aceptamos todas las tarjetas de crédito y débito principales, así como transferencias bancarias directas y pagos mediante billeteras virtuales como PayPal.
            </p>
          </div>
          {/* FAQ Item 4 */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-gray-200 transition-colors">
            <h3 className="text-xl font-bold text-gray-900 mb-3">¿Cómo solicitar un reembolso?</h3>
            <p className="text-gray-600 leading-relaxed">
              Puedes solicitar un reembolso dentro de los primeros 14 días de tu compra si no has descargado o utilizado la licencia digital adquirida.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
