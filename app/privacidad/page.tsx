'use client';

import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white text-black font-sans py-16 px-6 md:px-12 flex justify-center selection:bg-black selection:text-white">
      <div className="max-w-3xl w-full">
        
        {/* Encabezado Superior de Control */}
        <div className="flex justify-end items-center pb-6 mb-12 border-b border-gray-100">
          <button 
            onClick={() => window.close()} 
            className="text-[10px] tracking-widest font-extrabold uppercase hover:underline text-gray-500 hover:text-black transition-colors flex items-center gap-2 cursor-pointer bg-transparent border-0 p-0"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            Cerrar Ventana
          </button>
        </div>

        {/* Título Principal */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-4">Política de Privacidad</h1>
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Última actualización: {new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>

        {/* Contenido Legal sin Bordes ni Cuadros */}
        <div className="prose prose-sm max-w-none text-gray-600 font-light leading-relaxed space-y-10 text-justify">
          
          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">Política de privacidad de Gamna</h2>
            <p className="text-sm">
              Aquí está Gamna.com para brindarle los servicios de transmisión más seguros y útiles.
            </p>
            <p className="text-sm mt-3">
              Respetamos su privacidad y nos esforzamos por proteger la privacidad de sus datos personales. Reconocemos que el apasionante crecimiento de Internet y los servicios en línea ha planteado dudas sobre la naturaleza, el uso y la confidencialidad de la información recopilada sobre los consumidores. Queremos que sepa que aplicamos nuestro compromiso a largo plazo con la protección de la privacidad a nuestras actividades en línea e Internet.
            </p>
            <p className="text-sm mt-3">
              Al proporcionarnos su información personal, usted acepta esta declaración de privacidad y la recopilación, uso, acceso, transmisión, almacenamiento y procesamiento de su información personal descrita en esta declaración de privacidad.
            </p>
            <p className="text-sm mt-3">
              Revisaremos esta política de privacidad periódicamente y podremos modificar o agregar instrucciones, políticas y términos específicos de vez en cuando. Si hay algún cambio importante en esta política de privacidad, utilizaremos la información de contacto que nos proporcione para notificarle y, si lo exige la ley, le notificaremos para darle la oportunidad de optar por no recibir estos cambios. De lo contrario, con respecto a los datos personales que nos proporciona a través del sitio web Gamna.com u otros medios, su uso continuado del sitio web Gamna.com u otros productos o servicios del Grupo, o su relación continua con nosotros o el Grupo se considerará que usted acepta y acepta esta política de privacidad (con sus modificaciones periódicas).
            </p>
            <p className="text-sm mt-3">
              Puedes utilizar las páginas web de Gamna sin ninguna indicación sobre datos personales; sin embargo, si el interesado desea utilizar servicios corporativos especiales a través de nuestro sitio web, es posible que sea necesario procesar datos personales. Si el procesamiento de datos personales es necesario y no existe una base legal para dicho procesamiento, generalmente obtenemos el consentimiento del interesado.
            </p>
            <p className="text-sm mt-3">
              Gamna.com tomará todas las medidas prácticas para garantizar la seguridad de sus datos personales y evitar el acceso, la eliminación u otro uso no autorizado o accidental de sus datos personales. Esto incluye métodos de seguridad físicos, técnicos y de procedimiento apropiados para garantizar que solo personal autorizado pueda acceder a sus datos personales. Sin embargo, en principio, la transmisión de datos a través de Internet puede tener lagunas de seguridad, por lo que es posible que no se garantice una protección absoluta.
            </p>
            <p className="text-sm mt-3">
              El procesamiento de datos personales, como el nombre, dirección, dirección de correo electrónico o número de teléfono del interesado, siempre debe cumplir con el Reglamento General de Protección de Datos (GDPR) y cumplir con la normativa aplicable a Gamna para la protección de datos en países específicos / regiones. A través de esta declaración de protección de datos, nuestra empresa espera informar al público sobre la naturaleza, alcance y propósito de los datos personales que recopilamos, utilizamos y procesamos. Además, a través de esta declaración de protección de datos se informa a los interesados de sus derechos.
            </p>
            <p className="text-sm mt-3">
              Además del RGPD, tenga en cuenta que recopilamos, almacenamos y procesamos información personal de acuerdo con la Ley de Protección de Datos Personales de 2010 (&quot;PDPA&quot;).
            </p>
            <p className="text-sm mt-3">
              Lea la declaración de privacidad a continuación para comprender cómo utilizamos la información personal que podemos recopilar de usted. No usaremos ni compartiremos su información con nadie a menos que se indique en esta política de privacidad.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">1. Definición</h2>
            <p className="text-sm">
              La declaración de protección de datos de Gamna se basa en los términos utilizados por los legisladores europeos para aprobar el Reglamento General de Protección de Datos (GDPR). Nuestra declaración de protección de datos debe ser clara y comprensible para el público, los clientes y los socios. Para garantizar esto, primero debemos explicar la terminología utilizada.
            </p>
            <p className="text-sm mt-3">
              En esta declaración de protección de datos, utilizamos específicamente los siguientes términos:
            </p>
            <div className="space-y-4 pl-4 border-l border-gray-100 text-sm mt-4">
              <p>
                <strong>Información personal:</strong> Los datos personales se refieren a cualquier información relativa a una persona física identificada o identificable (el interesado). Se considera persona identificable aquella cuya identidad pueda determinarse, directa o indirectamente, en particular mediante un nombre, un número de identificación, datos de localización, un identificador en línea o factores propios de su identidad física, fisiológica, genética, psíquica, económica, cultural o social.
              </p>
              <p>
                <strong>Interesado:</strong> El interesado es cualquier persona física identificada o identificable cuyos datos personales sean tratados por el responsable del tratamiento.
              </p>
              <p>
                <strong>Procesando:</strong> Tratamiento es cualquier operación o conjunto de operaciones realizadas sobre datos personales o conjuntos de datos personales, ya sea a través de medios automatizados, tales como recopilación, registro, organización, estructuración, almacenamiento, adaptación o modificación, recuperación, consulta, uso, transmisión o difusión o proporcionar de otras maneras, alinear o combinar, restringir, eliminar o destruir y divulgar.
              </p>
              <p>
                <strong>Restricciones de procesamiento:</strong> La restricción del procesamiento es el marcado de los datos personales almacenados para restringir el procesamiento futuro.
              </p>
              <p>
                <strong>Anatomía:</strong> El análisis se refiere a cualquier forma de procesamiento automatizado de datos personales, incluido el uso de dichos datos para evaluar o predecir aspectos relacionados con el desempeño de una persona física en el trabajo, su situación económica, su salud, sus preferencias personales, sus intereses, su confiabilidad, su comportamiento, su ubicación o sus acciones.
              </p>
              <p>
                <strong>Alias (Seudonimización):</strong> La seudonimización se refiere al método de procesamiento de datos personales en el que los datos personales ya no pueden atribuirse a un interesado específico sin el uso de información adicional, siempre que dicha información adicional se almacene por separado y esté sujeta a medidas técnicas y organizativas para garantizar que los datos personales no pertenecen a una persona física identificada o identificable.
              </p>
            </div>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">2. Cookie</h2>
            <p className="text-sm">
              Cuando inicie sesión, también configuraremos múltiples cookies para guardar su información de inicio de sesión y la cookie de visualización de su pantalla. La Cookie de inicio de sesión tiene una duración de dos días y la Cookie de opción de pantalla tiene una duración de un año. Si elige &quot;Recordarme&quot;, su inicio de sesión durará dos semanas. Si cierra sesión en su cuenta, se eliminará la cookie de inicio de sesión.
            </p>
            <p className="text-sm mt-3">
              Las cookies se utilizan para los siguientes fines:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-2 text-sm">
              <li>
                <strong>Con fines estadísticos:</strong> mediante el análisis de datos agregados sobre el tráfico y uso de nuestro sitio web. Creamos estadísticas para ayudarnos a comprender cómo visita Gamna.com, lo que nos permite mejorar la estructura de Gamna.com y su contenido, mejorando así su experiencia.
              </li>
              <li>
                <strong>Personalización:</strong> Recuerde su configuración entre sesiones de navegación y personalice el sitio para satisfacer mejor sus necesidades y preferencias, como elegir un idioma de visualización o una moneda.
              </li>
            </ul>
            <p className="text-sm mt-3">
              Para lograr los objetivos anteriores, este sitio web utiliza dos tipos básicos de Cookies, Cookies de sesión y Cookies persistentes. Las cookies de sesión son archivos temporales almacenados en su navegador hasta que cierra la sesión, abandona el sitio web o cierra su navegador. La cookie persistente se almacenará en su navegador durante un período de tiempo más largo, según lo especificado en los parámetros de la cookie o hasta que la elimine.
            </p>
            <p className="text-sm mt-3">
              La configuración predeterminada de su navegador puede configurarse para permitir el almacenamiento de cookies. Puede cambiar la configuración de su navegador y eliminar o bloquear las cookies. Para obtener más información, consulte la documentación de su navegador.
            </p>
            <p className="text-sm mt-3">
              Puede cambiar la forma en que se utilizan las cookies y administrar el consentimiento expresado como parte de la configuración de privacidad de nuestro sitio web o a través de su navegador, incluido bloquear o eliminar el consentimiento del sitio web. Para hacer esto, cambie la configuración de su navegador. El método de eliminación varía según el navegador web utilizado. Puede encontrar información sobre la eliminación aquí:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>a) La Cookie del navegador Internet Explorer se puede modificar desde la siguiente ubicación: Herramientas Opciones de Internet Privacidad;</li>
              <li>b) Mozilla Firefox: Herramientas -&gt; Opciones -&gt; Privacidad;</li>
              <li>c) Google Chrome: configúrelo para mostrar configuraciones de privacidad avanzadas y configure Cookies.</li>
            </ul>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">3. Almacenamiento y compartición de datos personales y derechos del usuario</h2>
            
            <h3 className="text-sm font-semibold text-black uppercase mt-4 mb-2">Con quién compartimos tus datos</h3>
            <p className="text-sm">
              Para proporcionar, mantener y mejorar nuestros productos y servicios, compartimos datos personales únicamente en la medida necesaria e implementamos medidas contractuales y de seguridad que exigen a terceros que procesen dichos datos de forma legal y de conformidad con la normativa aplicable. No vendemos sus datos personales. Los posibles destinatarios incluyen:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) Procesadores de pagos: para completar pagos, procesar reembolsos y prevenir fraudes.</li>
              <li>(b) Proveedores de servicios y proveedores de tecnología: para alojar y operar la plataforma, brindar soporte al cliente y realizar análisis estadísticos.</li>
              <li>(c) Proveedores de autenticación de identidad e inicio de sesión de terceros: para iniciar sesión y verificar la cuenta (con su autorización).</li>
              <li>(d) Socios comerciales/proveedores de recargas y proveedores de suscripciones digitales: para obtener información de cuenta necesaria (por ejemplo, UID) requerida para completar pedidos cuando realiza una recarga o utiliza servicios relacionados.</li>
              <li>(e) Proveedores de servicios logísticos: Cuando se trate de entrega física o envío por correo de facturas/tickets.</li>
              <li>(f) Destinatarios legales y de cumplimiento: Cuando lo requieran las leyes, regulaciones, obligaciones regulatorias o procesos judiciales, o según sea necesario para proteger a los usuarios, la seguridad personal/de la propiedad y los derechos e intereses legítimos.</li>
              <li>(g) Partes en transacciones corporativas: En el contexto de fusiones, adquisiciones o transferencias de activos, y limitado al alcance necesario para la debida diligencia y la finalización de la transacción.</li>
            </ul>

            <h3 className="text-sm font-semibold text-black uppercase mt-6 mb-2">Cuánto tiempo conservamos tus datos</h3>
            <p className="text-sm">
              Conservamos datos personales de acuerdo con los principios de minimización de datos y necesidad:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) Información de la cuenta y configuración personal: Se conservan mientras su cuenta permanezca activa. Si elimina o desactiva voluntariamente su cuenta, eliminaremos o anonimizaremos los datos en un plazo razonable. Sin embargo, la información necesaria para fines legales, fiscales, de auditoría o de resolución de disputas se conservará según lo exija la ley o durante un plazo razonablemente necesario.</li>
              <li>(b) Información de pedidos, pagos y facturas: Se conserva durante el plazo de conservación legal para cumplir con las obligaciones contables, fiscales y de cumplimiento normativo. Transcurrido dicho plazo, dichos datos se eliminarán o anonimizarán.</li>
              <li>(c) Registros de servicio al cliente, resolución de disputas y datos de control de riesgos: se conservan durante el período legal o comercialmente necesario para mantener la seguridad de las transacciones y manejar posibles disputas.</li>
              <li>(d) Registros y datos de auditoría de seguridad: se conservan durante un período de seguridad razonable para garantizar la integridad del sistema y evitar el uso indebido.</li>
              <li>(e) Registros de consentimiento de marketing y de exclusión voluntaria: se conservan durante un período razonable después de la revocación del consentimiento para demostrar el cumplimiento y hacer cumplir la configuración de preferencias.</li>
              <li>(f) Copias de seguridad: Para fines de continuidad del negocio, se pueden conservar temporalmente copias cifradas de los datos eliminados en copias de seguridad, que se sobrescribirán y borrarán automáticamente en el ciclo de copia de seguridad continuo.</li>
            </ul>
            <p className="text-sm mt-3">
              Para los usuarios registrados en nuestro sitio web (si corresponde), la información personal proporcionada en su perfil se almacenará en su perfil. Todos los usuarios pueden ver, editar o eliminar su información personal en cualquier momento (con la excepción de que los nombres de usuario generalmente no se pueden cambiar). Los administradores del sitio también pueden ver y editar esta información según sea necesario para realizar sus tareas administrativas.
            </p>

            <h3 className="text-sm font-semibold text-black uppercase mt-6 mb-2">¿Qué derechos tienes sobre tus datos?</h3>
            <p className="text-sm">
              Según el RGPD, usted tiene derecho a los siguientes derechos:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) Derecho de acceso: Para solicitar una copia de los datos personales que tenemos sobre usted (exportación de datos).</li>
              <li>(b) Derecho de Rectificación: Para corregir datos inexactos o incompletos.</li>
              <li>(c) Derecho de Supresión (&quot;Derecho al Olvido&quot;): Solicitar la supresión de datos personales cuando se cumplan las condiciones legales.</li>
              <li>(d) Derecho a restringir el procesamiento: solicitar que restrinjamos el procesamiento de sus datos en determinadas circunstancias.</li>
              <li>(e) Derecho a la Portabilidad de Datos: Recibir sus datos en un formato estructurado, de uso común y lectura mecánica, y transmitirlos a otra parte.</li>
              <li>(f) Derecho de oposición: Oponerse al tratamiento realizado sobre la base de intereses legítimos o con fines de marketing directo.</li>
              <li>(g) Derecho a retirar el consentimiento: Retirar el consentimiento en cualquier momento para el tratamiento basado en el consentimiento (sin afectar a la legalidad del tratamiento realizado antes de su retirada).</li>
            </ul>

            <h3 className="text-sm font-semibold text-black uppercase mt-6 mb-2">Cómo ejercer sus derechos</h3>
            <p className="text-sm">
              Si desea ejercer alguno de los derechos anteriores, póngase en contacto con nosotros utilizando el siguiente método:
            </p>
            <div className="mt-3 pl-4 border-l border-gray-100 text-sm space-y-1">
              <p><strong>Correo electrónico:</strong> privacy@gamna.com</p>
              <p><strong>Asunto del correo electrónico:</strong> &quot;Solicitud de derechos del titular de los datos&quot;</p>
              <p><strong>Contenido del correo electrónico:</strong> incluya su nombre, información de contacto, el tipo de derecho que desea ejercer y una breve descripción (por ejemplo, &quot;Solicito la eliminación de mis datos de usuario&quot;).</p>
            </div>
            <p className="text-sm mt-3">
              Responderemos a su solicitud en su totalidad en un plazo de 30 días. Si fuera necesaria una prórroga, se lo notificaremos por separado; en tales casos, la prórroga no podrá exceder de dos meses adicionales.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">4. Inicio de sesión y autorización de terceros</h2>
            <p className="text-sm">
              Si elige iniciar sesión utilizando un servicio de autenticación de terceros (como Google o Facebook), es posible que se recuperen ciertos datos, como su nombre y dirección de correo electrónico, de ese servicio. Al elegir este método, acepta los servicios antes mencionados para comunicarnos estos datos.
            </p>
            <p className="text-sm mt-3">
              Al iniciar sesión, le preguntaremos si desea recibir publicidad de Gamna por WhatsApp. Solo le enviaremos estos mensajes si nos proporciona voluntariamente su número de WhatsApp y nos da su consentimiento explícito. Puede revocar este consentimiento en cualquier momento contactando con atención al cliente o utilizando el comando para cancelar la suscripción.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">5. General</h2>
            <p className="text-sm">
              Si esta política de privacidad se traduce a cualquier otro idioma y existe alguna inconsistencia o conflicto entre las versiones en inglés y traducidas de esta política de privacidad, prevalecerá la versión en inglés.
            </p>
          </section>

          <section className="py-2 border-t border-gray-100 pt-8 mt-8">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">6. Procesamiento de la información de recarga</h2>
            <p className="text-sm">
              Cuando utiliza el servicio de recarga, recopilamos la información de la cuenta necesaria para completar la recarga (como el ID de la cuenta, la información del servidor, etc.) y también podemos recopilar registros de transacciones (como recibos de pago). Esta información se utiliza exclusivamente para la prestación del servicio de recarga y el soporte postventa necesario, y no se utilizará para ningún otro fin. Para obtener más detalles sobre los servicios de recarga, consulte el Acuerdo de Servicio de Recarga y la Política de Reembolso del Servicio de Recarga.
            </p>
          </section>

        </div>

        {/* Pie de Página de las Políticas */}
        <div className="mt-20 pt-8 border-t border-gray-100 text-center">
          <p className="text-[10px] text-gray-400 tracking-wider font-light uppercase">
            © {new Date().getFullYear()} Gamna. Todos los derechos reservados.
          </p>
        </div>

      </div>
    </div>
  );
}
