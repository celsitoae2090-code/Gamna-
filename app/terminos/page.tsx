'use client';

import React from 'react';

export default function TermsAndConditions() {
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
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-4">Términos y Condiciones</h1>
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Última actualización: {new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>

        {/* Contenido Legal sin Bordes ni Cuadros */}
        <div className="prose prose-sm max-w-none text-gray-600 font-light leading-relaxed space-y-10 text-justify">
          
          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">Términos y condiciones de uso</h2>
            <p className="text-sm">
              Antes de usar esta plataforma, lea atentamente los siguientes términos y condiciones. Al acceder o usar la plataforma, usted reconoce haber leído, comprendido y aceptado estos Términos y Condiciones. Si no está de acuerdo con alguna parte de ellos, le rogamos que no utilice la plataforma. Estos Términos se aplican a los productos de suscripción estándar. Para servicios de recarga, consulte el: Acuerdo de servicio de recarga.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">1. General</h2>
            <p className="text-sm">
              1.1 Este acuerdo y todos los programas y apéndices adjuntos o mencionados (si los hubiera) (&quot;Acuerdo&quot;) son un acuerdo entre usted y Gamna.com (&quot;Gamna&quot;, &quot;nosotros&quot; o &quot;nuestro&quot;).
            </p>
            <p className="text-sm mt-3">
              1.2 Este acuerdo regirá, entre otras cosas:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) Proporcionar el servicio Gamna (consulte la definición a continuación);</li>
              <li>(b) Su uso de la plataforma (consulte la definición a continuación).</li>
            </ul>
            <p className="text-sm mt-3">
              1.3 El servicio está destinado y sólo puede ser utilizado por:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>a) Personas mayores de 18 años que puedan celebrar un contrato jurídicamente vinculante conforme a la ley aplicable;</li>
              <li>b) Personas menores de 18 años y bajo el consentimiento y supervisión directa de sus padres o tutores legales. Se considerará que cualquier individuo menor de 18 años ha obtenido la aprobación de su tutor legal o padre para todas las transacciones realizadas bajo este acuerdo, y el tutor legal o padre será responsable de todas y cada una de las actividades realizadas por el individuo bajo este acuerdo.</li>
            </ul>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">2. Definición e interpretación</h2>
            <p className="text-sm mb-3">
              2.1 En estos términos, a menos que el contexto requiera lo contrario, las siguientes palabras tienen los siguientes significados:
            </p>
            <div className="space-y-3 pl-4 border-l border-gray-100 text-sm">
              <p><strong>Cuenta:</strong> se refiere a la cuenta creada y utilizada por usted para acceder o utilizar la plataforma;</p>
              <p><strong>Comprador:</strong> se refiere al comprador de cualquier bien y/o servicio;</p>
              <p><strong>Bienes y/o servicios:</strong> se refieren a artículos, bienes y/o servicios digitales que se muestran, enumeran y/o se proporcionan en la plataforma;</p>
              <p><strong>Servicio Gamna:</strong> se refiere a los servicios y funciones proporcionados por Gamna en o a través de la plataforma de vez en cuando;</p>
              <p><strong>Información:</strong> se refiere a cualquier información, detalle, contenido, tamaño, datos, mapa, ubicación, fotografías, texto, descripción, especificaciones, clips de audio o video, gráficos y/u otros materiales;</p>
              <p><strong>Propiedad intelectual:</strong> se refiere a patentes, diseños registrados, diseños, derechos de autor, nombres, marcas, nombres comerciales, marcas registradas, marcas de servicio y logotipos y todo otro conocimiento, industria y/o propiedad;</p>
              <p><strong>Un contrato de venta:</strong> se refiere a un acuerdo alcanzado en la plataforma para la venta de cualquier bien y/o servicio;</p>
              <p><strong>Los datos personales:</strong> deben tener el significado especificado en la política de privacidad;</p>
              <p><strong>Política de privacidad:</strong> se refiere a las políticas que rigen el procesamiento de datos personales publicadas por Gamna en la plataforma;</p>
              <p><strong>Plataforma:</strong> se refiere a la plataforma en línea (sitio web, sitio móvil o aplicación móvil) desarrollada y/u operada por Gamna;</p>
              <p><strong>El proceso de registro:</strong> se refiere al proceso de registro establecido por Gamna para que usted se registre y abra una cuenta con Gamna;</p>
              <p><strong>Representante:</strong> significa empleados, empleados, funcionarios, agentes, contratistas, trabajadores, personal y/o representantes de partes relacionadas;</p>
              <p><strong>Usted/Su:</strong> Se refiere a todos los usuarios de la plataforma, principalmente, pero no limitado a, compradores.</p>
            </div>
            <p className="text-sm mt-4">
              2.2 En este acuerdo, a menos que el contexto requiera lo contrario:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) Indica que el singular incluye el plural y viceversa;</li>
              <li>(b) El término que indica una persona natural incluye una entidad corporativa y una entidad no incorporada;</li>
              <li>(c) La referencia a cualquier ley, legislación o cualquier disposición de cualquier ley o legislación incluirá todas las disposiciones, requisitos legales y documentos pertinentes promulgados de conformidad con esa ley, legislación o disposición, así como cualquier cambio, enmienda o cambio a cualquiera de lo anterior. Recreación;</li>
              <li>(d) El título de este acuerdo se inserta únicamente por conveniencia y no debe afectar la interpretación o interpretación de este acuerdo;</li>
              <li>(e) Las referencias a cualquier parte de este acuerdo o cualquier otro acuerdo o instrumento incluirán al sucesor de esa parte y al cesionario permitido;</li>
              <li>(f) Cualquier interpretación o regla de interpretación no se aplicará en perjuicio o daño de la parte que controla o es responsable de la preparación de este acuerdo;</li>
              <li>(g) Cualquier palabra que siga al término incluyendo, incluyendo o cualquier frase similar se interpretará como descriptiva y no limitará la generalidad de las palabras comunes relevantes.</li>
            </ul>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">3. Ingresa a la plataforma</h2>
            <p className="text-sm">
              3.1 Si desea acceder a la plataforma y a los servicios de Gamna, deberá crear una cuenta en Gamna según el proceso de registro. Después de registrarse exitosamente, podrá acceder a la plataforma y a los servicios de Gamna iniciando sesión en su cuenta. Gamna tiene derecho a realizar verificaciones de antecedentes de usted y tiene derecho a decidir por sí solo negarle acceso a la plataforma y a los servicios de Gamna o cualquier parte de ellos. Durante el proceso de registro, es posible que se le solicite que proporcione verificación o información adicional.
            </p>
            <p className="text-sm mt-3">
              3.2 Usted será el único responsable de la confidencialidad y protección del nombre de usuario y la contraseña de su cuenta, y deberá notificar inmediatamente a Gamna sobre cualquier acceso no autorizado a su cuenta. Cualquier instrucción, notificación o confirmación que Gamna reciba de su cuenta se considerará emitida por usted, aunque dicha notificación o confirmación puede haber sido emitida por un tercero, ya sea autorizado o no, y usted estará obligado por dicha instrucción, notificación o confirmación. o confirmar. Gamna no es responsable de las acciones tomadas de acuerdo con las instrucciones, avisos o confirmaciones enviadas a través de su cuenta. Gamna no está obligado a investigar la autenticidad o autoridad de la persona que envía/ejecuta la instrucción, notificación o confirmación, ni a verificar la integridad de dicha instrucción, notificación o confirmación.
            </p>
            <p className="text-sm mt-3">
              3.3 Debe monitorear de estrechamente todas las actividades y transacciones a través de su cuenta, y debe tomar todos los pasos y medidas para verificar y verificar el historial de transacciones de su cuenta. Debes notificar a Gamna inmediatamente:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) Cualquier actividad o transacción inusual relacionada con su cuenta, o cualquier actividad o transacción que no esté registrada con precisión en su cuenta;</li>
              <li>(b) Al recibir datos o información incompleta, confusa o inexacta de Gamna;</li>
              <li>(c) Después de recibir datos o información que no sean adecuados para usted, no podrá utilizar ni divulgar dichos datos o información sin el consentimiento por escrito de Gamna.</li>
            </ul>
            <p className="text-sm mt-3">
              3.4 A menos que Gamna lo acepte expresamente, cada persona está limitada a una cuenta. No cree ninguna cuenta en nombre de otros ni para hacerse pasar por ellos. Si Gamna descubre que se ha creado una cuenta fraudulenta, Gamna se reserva el derecho de suspender inmediatamente la cuenta y se reserva el derecho de tomar medidas correctivas adicionales, incluidas, entre otras, notificar a las autoridades pertinentes. Gamna no asume ninguna responsabilidad.
            </p>
            <p className="text-sm mt-3">
              3.5 Gamna ofrece diversas funciones de inicio de sesión para cuentas de terceros. Los usuarios son conscientes de que esta función es proporcionada y administrada exclusivamente por el proveedor de servicios externo. Si está restringida por políticas o razones técnicas, Gamna se reserva el derecho de ajustar razonablemente el método de inicio de sesión y podrá exigir a los usuarios que utilicen su correo electrónico o teléfono móvil como credenciales alternativas.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">4. Uso de la plataforma/servicio Gamna</h2>
            <p className="text-sm">
              4.1 Teniendo en cuenta que acepta los términos y condiciones de este acuerdo, Gamna le concede un derecho no exclusivo e intransferible para acceder a la plataforma y utilizarla, así como a los servicios de Gamna, solo en la medida necesaria para este acuerdo. La plataforma y/o los servicios de Gamna no deben comercializarse de ninguna manera.
            </p>
            <p className="text-sm mt-3">
              4.2 La plataforma, el servicio Gamna y/o toda la información contenida en la plataforma y/o el servicio Gamna, o proporcionada a través de la plataforma y/o el servicio Gamna, se denominarán conjuntamente la &quot;plataforma/servicio Gamna&quot;, y toda referencia a la plataforma/servicio Gamna incluirá cualquier parte. Salvo que se disponga lo contrario en este acuerdo o con el consentimiento previo por escrito de Gamna, usted no podrá, ni podrá intentar hacerlo, ya sea por su cuenta o permitiendo que un tercero lo haga:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) copiar, distribuir, recrear y/o propagar la plataforma/servicio de Gamna, salvo que dicha conducta sea incidental al uso normal de la plataforma/servicio de Gamna, o por este acuerdo o por otras razones de respaldo y/o seguridad operativa;</li>
              <li>(b) alquilar, arrendar, sublicenciar, prestar, traducir, fusionar, adaptar, cambiar o modificar la plataforma/servicio de Gamna;</li>
              <li>(c) Realizar cambios o modificaciones en toda la plataforma/servicio Gamna o en cualquier parte de ellos, o permitir que la plataforma/servicio Gamna se combine con cualquier otro programa o se incluya en cualquier otro programa;</li>
              <li>(d) Desensamblar, descompilar, aplicar ingeniería inversa o crear obras derivadas basadas en la totalidad o en parte de la plataforma/servicio Gamna;</li>
              <li>(e) Proporcionar todo o parte del software básico de la plataforma (incluido el código objeto y el código fuente) a cualquier persona, de cualquier forma o por cualquier otro medio;</li>
              <li>(f) usar la plataforma/el servicio Gamna de cualquier forma ilegal, para cualquier fin ilegal, o de cualquier forma que sea incompatible con este acuerdo o que no esté autorizada por este acuerdo, o para fraude o conducta maliciosa;</li>
              <li>(g) Recopilar u obtener cualquier información de la plataforma/servicio de Gamna o del sistema de Gamna, o intentar descifrar cualquier transmisión con el servidor que ejecuta cualquier servicio de Gamna;</li>
              <li>(h) Acceder a cualquier dato o información que no sea adecuada para usted, incluidos, entre otros, iniciar sesión en servidores o cuentas a las que no tenga acceso;</li>
              <li>(i) Usar cualquier equipo, software o rutinas para interferir o intentar interferir con el funcionamiento normal de la plataforma y/o transmitir o distribuir cualquier código malicioso, virus o datos dañinos a la plataforma, a través de ella o a cualquier sistema operativo;</li>
              <li>(j) Hacer un uso indebido, abusar o invadir cualquier aspecto de la plataforma/servicio de Gamna de cualquier manera, o dañar de otro modo la integridad del software o sistema de Gamna;</li>
              <li>(k) Use la plataforma/servicio Gamna de las siguientes maneras: (i) dañar, deshabilitar, sobrecargar, dañar o poner en peligro el sistema, el software y/o la seguridad de Gamna; (ii) interferir con el acceso de otros usuarios a la plataforma/servicio Gamna.</li>
            </ul>
            <p className="text-sm mt-3">
              4.3 Al registrarte en Gamna, te unirás automáticamente a la familia virtual de Gamna.
            </p>
            <p className="text-sm mt-3">
              4.4 Para garantizar una experiencia de calidad para todos los usuarios de la cuenta, asegúrate de que tus dispositivos con sesión iniciada cumplan las siguientes directrices:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) No puede haber más de 1 dispositivo con sesión iniciada al mismo tiempo.</li>
              <li>(b) Solo un dispositivo puede transmitir a la vez.</li>
            </ul>
            <p className="text-sm mt-3">
              4.5 Obligación de realizar transacciones en la plataforma / Prohibición de transacciones fuera de la plataforma
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) Usted acepta que todas las transacciones, pagos, comunicaciones y asuntos posventa que surjan en la plataforma Gamna deberán realizarse a través de los canales oficiales proporcionados por la plataforma (incluidos el sistema de pedidos de la plataforma, las pasarelas de pago designadas y el servicio de atención al cliente dentro de la plataforma). No deberá realizar ninguna transacción directa con ningún otro usuario fuera de la plataforma, ya sea intercambiando información de contacto fuera de la plataforma, utilizando canales de pago no designados (incluidas, entre otras, transferencias privadas o códigos de pago personales) o por cualquier otro medio.</li>
              <li>(b) Cualquier transacción, pago o comunicación realizada fuera de la plataforma (&quot;Transacciones fuera de la plataforma&quot;) queda completamente fuera del alcance de la garantía de Gamna, el soporte posventa, la política de reembolso y cualquier otra protección. Todas las pérdidas, disputas, fraudes u otras consecuencias adversas derivadas de las Transacciones fuera de la plataforma correrán exclusivamente por su cuenta, y Gamna no asume ninguna responsabilidad.</li>
              <li>(c) Cualquier incumplimiento de esta cláusula constituye un incumplimiento sustancial de este Acuerdo. Gamna podrá, de conformidad con las Cláusulas 12 y 13, emitir advertencias, suspender o cancelar su cuenta, confiscar cualquier saldo pendiente y reclamar una indemnización conforme a la Cláusula 10 por cualquier pérdida resultante.</li>
            </ul>
            <p className="text-sm mt-3">
              4.6 Reglas y restricciones de uso de la cuenta
            </p>
            <p className="text-sm font-semibold mt-2">
              4.6.1 Uso personal y razonable
            </p>
            <p className="text-sm">
              Las cuentas compradas o utilizadas por el usuario están destinadas exclusivamente a su uso personal y al uso autorizado dentro del alcance permitido por este Acuerdo. Los usuarios no deberán usar ninguna cuenta para reventa comercial, redistribución, arbitraje a gran escala, alquiler de recursos ni para ningún fin que exceda el uso personal normal y razonable.
            </p>
            <p className="text-sm font-semibold mt-2">
              4.6.2 Prohibición del uso masivo automatizado o programático
            </p>
            <p className="text-sm">
              Los usuarios no deben usar los recursos de la cuenta de manera automatizada, programática, anormal o excesiva, entre otros:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) el uso de herramientas de línea de comandos (CLI), scripts, rastreadores, bots, programas de automatización o medios técnicos similares para acceder, consumir o utilizar en lote los beneficios o servicios de la cuenta;</li>
              <li>(b) mediante el uso de API, SDK, herramientas de terceros, complementos, marcos de automatización o tecnologías similares para realizar llamadas programáticas, solicitudes masivas o un consumo continuo y de alta frecuencia de los recursos de la cuenta;</li>
              <li>(c) consumir recursos de la cuenta, cuotas o capacidad del servicio en un período corto de tiempo de una manera que supere de forma significativa la frecuencia normal de uso manual, el comportamiento habitual de un usuario particular o las expectativas razonables de Gamna;</li>
              <li>(d) utilizando cualquier método que pueda afectar negativamente la estabilidad de la plataforma, la distribución justa de recursos o la experiencia normal de otros usuarios.</li>
            </ul>
            <p className="text-sm font-semibold mt-2">
              4.6.3 Prohibición de compras al por mayor, control coordinado y actividades de arbitraje
            </p>
            <p className="text-sm">
              Si Gamna determina razonablemente que el mismo usuario, cuentas relacionadas, métodos de pago idénticos o similares, dispositivos, entornos de red (incluidas las direcciones IP) u otros identificadores relacionados participan en compras al por mayor, control coordinado de cuentas o actividades de arbitraje, Gamna se reserva el derecho de:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) solicitar explicaciones razonables sobre el uso previsto y/o requerir materiales de verificación adicionales;</li>
              <li>(b) restringir, rechazar, suspender o cancelar pedidos relacionados;</li>
              <li>(c) suspender o cancelar las cuentas y servicios relacionados;</li>
              <li>(d) rechazar reembolsos para pedidos asociados con abuso, arbitraje, elusión de las normas de la plataforma u otras actividades indebidas.</li>
            </ul>
            <p className="text-sm mt-2 font-medium">
              Para garantizar un uso justo de la plataforma y la estabilidad de los recursos, un mismo usuario no puede comprar más de tres (3) cuentas del mismo tipo, ya sea en una sola transacción o de forma acumulada, salvo que se haya obtenido previamente la aprobación por escrito de Gamna.
            </p>
            <p className="text-sm font-semibold mt-2">
              4.6.4 Obligación de uso justo
            </p>
            <p className="text-sm">
              Los usuarios deberán utilizar los recursos de la cuenta de forma justa, razonable y adecuada, y no deberán monopolizarlos, consumirlos de forma agresiva, ocuparlos de manera maliciosa ni utilizarlos de otro modo de forma irrazonable que afecte negativamente la experiencia normal de otros usuarios.
            </p>
            <p className="text-sm font-semibold mt-2">
              4.6.5 Medidas de aplicación
            </p>
            <p className="text-sm">
              Si Gamna determina razonablemente que un usuario ha infringido esta sección, Gamna podrá, en función de la naturaleza y la gravedad de la infracción, tomar medidas sin previo aviso, incluidos, entre otros:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) restringir ciertas funciones de la cuenta;</li>
              <li>(b) suspender o cancelar las cuentas o servicios relacionados;</li>
              <li>(c) cancelar pedidos relacionados;</li>
              <li>(d) restringir compras futuras;</li>
              <li>(e) rechazar reembolsos para pedidos que impliquen abuso, consumo excesivo, arbitraje u otras actividades indebidas;</li>
              <li>(f) adoptar cualquier otra medida razonable de control de riesgos que Gamna considere necesaria.</li>
            </ul>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">5. Información personal</h2>
            <p className="text-sm">
              5.1 Todos los datos personales: La información recopilada por Gamna será procesada por Gamna de acuerdo con la política de privacidad publicada en la plataforma. Para obtener información confidencial relacionada con el proceso de recarga, como credenciales de cuenta, contraseñas y códigos de verificación, consulte el Acuerdo de Servicio de Recarga. Dicha información se utilizará únicamente para completar la recarga y no se almacenará, divulgará, venderá ni utilizará para ningún otro fin.
            </p>
            <p className="text-sm mt-3">
              5.2 Si algún dato o información proporcionada por Gamna a usted y/o recopilada o procesada por usted en nombre de Gamna contiene datos personales de acuerdo con este acuerdo, usted acepta: (i) cumplir con la política de privacidad requerida y no causará Gamna violará su política de privacidad (como “usuario de datos”), (ii) cumplirá con la política de protección de datos personales publicada por Gamna, de vez en cuando, (iii) a petición razonable de Gamna, otorgará a Gamna acceso a cualquier dato personal, y (iv) Si encuentra una violación o posible violación de sus obligaciones en el procesamiento de datos personales, notifique inmediatamente a Gamna de acuerdo con este acuerdo. Esta cláusula seguirá siendo efectiva después de la terminación de este acuerdo.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">6. Confidencialidad</h2>
            <p className="text-sm">
              6.1 &quot;Información confidencial&quot; se refiere a toda la información de cualquier tipo proporcionada al destinatario por la parte divulgadora o en nombre de la parte divulgadora, ya sea en forma legible por máquina o visualmente, oral o de otro tipo, e independientemente de si está marcada como &quot;confidencial&quot;, ya sea antes o después del inicio de la vigencia de este acuerdo, se utiliza para fines relacionados con este acuerdo. La información confidencial incluirá, entre otros, información técnica, datos, know-how, información relacionada con los negocios de la parte divulgadora o sus respectivos afiliados, secretos comerciales, ingresos o información de ingresos, estrategias de marketing, estado y operaciones financieras, y cualquier otra información. Por su naturaleza, es información confidencial y propiedad del divulgador o de sus proveedores/empresas afiliadas.
            </p>
            <p className="text-sm mt-3">
              6.2 La &quot;información confidencial&quot; no incluirá la siguiente información: (i) En el momento de la divulgación, el destinatario ya posee y no tiene ninguna obligación de confidencialidad, y la parte puede determinar evidencia válida de manera razonablemente suficiente y creíble, como posesión anterior; (ii) Desarrollado independientemente por la parte receptora, (iii) Excepto por el hecho de que la parte receptora o su representante viole este acuerdo, lo que lo pone a disposición del público en general o pasa a estar disponible de manera general; Obtenido de forma confidencial; sin embargo, la premisa es que el destinatario no sabe que la fuente está obligada por un acuerdo de confidencialidad u otro deber legal o fiduciario de mantener la confidencialidad de la parte divulgadora.
            </p>
            <p className="text-sm mt-3">
              6.3 A menos que se disponga lo contrario en este Acuerdo, el destinatario de cualquier información confidencial acepta no revelar dicha información confidencial a nadie a menos que (i) la ley o cualquier bolsa de valores o tribunal con jurisdicción requiera la divulgación; (ii) si este acuerdo permite dicha divulgación; (iii) exista una clara necesidad de conocer dicha información confidencial de sus respectivos representantes y/o consultores legales, financieros y/o contables; y/o (iv) con la previa aprobación por escrito del divulgador.
            </p>
            <p className="text-sm mt-3">
              6.4 Si se requiere que se divulgue alguna información confidencial de Gamna de cualquier manera debido a cualquier ley aplicable o cualquier comercio de valores o sistema de comercio de valores o las disposiciones de un tribunal competente, deberá notificarlo de inmediato por escrito en cualquier momento suficiente para que Gamna busque órdenes de protección u otros recursos apropiados. Divulgación a Gamna antes de que se divulguen las mias. Usted debe: (i) Divulgar únicamente la información mínima requerida por la ley y, a solicitud de Gamna, realizar esfuerzos comercialmente razonables para obtener un tratamiento confidencial de la información confidencial de Gamna que se divulgará y permitir que Gamna (si lo desea) regrese. Tomar las medidas que considere necesario o deseable cuestionar dichas divulgaciones o editar o minimizar dichas divulgaciones; (ii) Cooperar plenamente con Gamna.
            </p>
            <p className="text-sm mt-3">
              6.5 Toda la información confidencial se utilizará únicamente para los fines de este acuerdo.
            </p>
            <p className="text-sm mt-3">
              6.6 Esta cláusula sigue siendo efectiva después de que este acuerdo se rescinda o expire por cualquier motivo.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">7. Protección al consumidor</h2>
            <p className="text-sm">
              7.1 Sin perjuicio de las disposiciones de este artículo, si se aplica la Ley de Protección al Consumidor de 1999 (la &quot;Ley&quot;) y usted, como consumidor, realiza transacciones conforme a la Ley (un consumidor tendrá el significado especificado en la Ley, &quot;consumidor&quot;), ( a ) Este acuerdo sólo tiene como objetivo excluir o limitar los recursos y derechos que usted pueda tener dentro del alcance máximo permitido por la Ley; (b) Nada en este acuerdo pretende excluir o limitar la negligencia de Gamna contra usted debido a (i) la responsabilidad de Gamna por cualquier pérdida o daño causado; (ii) Gamna violó cualquiera de los términos expresos o implícitos de este acuerdo sin motivo suficiente.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">8. Garantía, indisponibilidad y descargo de responsabilidad</h2>
            <p className="text-sm">
              8.1 Gamna garantiza que los servicios de Gamna se brindarán con cuidado y habilidad razonables.
            </p>
            <p className="text-sm mt-3">
              8.2 La información que se le proporciona a usted a través de la plataforma o los servicios de Gamna puede ser proporcionada a Gamna por un tercero. Aunque Gamna hará todos los esfuerzos razonables para garantizar que dicha información se le comunique en el formato original proporcionado por un tercero, Gamna no garantiza que la información sea necesaria, completa, confiable, original, actual o esté libre de errores.
            </p>
            <p className="text-sm mt-3">
              8.3 Respecto al uso de la plataforma y/o los servicios de Gamna, Gamna no garantiza:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) Las funciones contenidas en la plataforma y/o el servicio Gamna cumplirán con sus requisitos;</li>
              <li>(b) El funcionamiento de la plataforma y/o del servicio Gamna no se verá interrumpido ni estará libre de errores;</li>
              <li>(c) Se corregirá cualquier defecto en la plataforma y/o los servicios de Gamna;</li>
              <li>(d) La plataforma está libre de virus, lagunas jurídicas, interrupciones en línea u otras amenazas dañinas. Antes de acceder a la plataforma, usted es responsable de implementar todas las medidas de seguridad y protección antivirus necesarias en su computadora o dispositivo móvil.</li>
            </ul>
            <p className="text-sm mt-3">
              8.4 Usted comprende, reconoce y acepta:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) Las opiniones o sugerencias son cuestiones de opiniones y pueden no representar la verdadera aplicación, calidad o características de un servicio en particular. Por lo tanto, acepta que cualquier sugerencia o sugerencia proporcionada por Gamna, sus empleados o agentes se siga plenamente o tome medidas bajo su propio riesgo. Por lo tanto, Gamna no es responsable de dichas sugerencias o recomendaciones;</li>
              <li>(b) Todas las transacciones realizadas en la plataforma se realizan a través de redes de telecomunicaciones y datos. Por lo tanto, puede retrasar o impedir recibir avisos de Gamna debido a factores que afectan a los proveedores de servicios relacionados y otras partes relacionadas, y viceversa. Acepta que Gamna no puede garantizar la entrega oportuna de dichos avisos o confirmaciones;</li>
              <li>(c) En algunos casos, la plataforma o los servicios de Gamna pueden no estar disponibles debido a trabajos de mantenimiento, actualización o mejora u otras razones fuera del control de Gamna. Gamna no garantiza que la plataforma y/o los servicios de Gamna estarán siempre disponibles, y Gamna no asume ninguna responsabilidad por dicha falta de disponibilidad de ninguna manera.</li>
            </ul>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">9. Limitación de responsabilidad</h2>
            <p className="text-sm">
              9.1 En la medida máxima permitida por las leyes y reglamentos:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) La plataforma, los servicios de Gamna y toda la información que Gamna le proporciona a usted a través de la plataforma y/o los servicios de Gamna se proporcionan &quot;tal cual&quot; y &quot;disponibles&quot;, sin ningún tipo de garantía, y por la presente Gamna niega cualquier excepciones a este acuerdo;</li>
              <li>(b) Gamna no será responsable de ningún costo, pérdida, daño, reclamo, multa, penalización, responsabilidad y/o gasto incurrido por usted debido a cualquier información proporcionada por Gamna a través de la plataforma;</li>
              <li>(c) Bajo ninguna circunstancia Gamna pagará ningún daño y/o pérdida indirecta, incidental, punitiva y/o consecuente, ganancia, fondo de comercio, pérdida de producción y/o ingresos y/o cualquier otro tipo de pérdida especial y/o si dicha las pérdidas y/o daños son razonablemente previsibles, o si Gamna ha sido notificado de la posibilidad de que ocurra lo mismo, independientemente de los daños;</li>
              <li>Los reclamos, multas, sanciones, responsabilidades y/o gastos incurridos en virtud de este acuerdo no excederán SGD30 o las tarifas correspondientes pagadas por usted por el servicio de Gamna en disputa, lo que sea mayor.</li>
            </ul>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">10. Compensación</h2>
            <p className="text-sm">
              10.1 Usted acepta defender, compensar y proteger a Gamna, sus afiliados y sus respectivos directores, funcionarios, empleados y agentes de todos los gastos, pérdidas, daños, reclamos, multas, sanciones, responsabilidades y/o gastos (incluidos los gastos por lesiones del abogado, no importa cómo se incurran de acuerdo con este acuerdo, incluyen, entre otros, gastos incurridos o relacionados con su negligencia, omisión y/o violación de este acuerdo. Esta compensación se otorgará independientemente de si se inician procedimientos legales y si tales se inician procedimientos, independientemente del método, la manera o la naturaleza de cualquier acuerdo, compromiso o decisión. Para evitar dudas, nada en esta cláusula obstaculizará o restringirá a Gamna en el desempeño de otros derechos y obligaciones en virtud de este acuerdo.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">11. Fuerza mayor</h2>
            <p className="text-sm">
              11.1 Gamna no será responsable ante usted debido a cualquier retraso en el desempeño o incumplimiento de las obligaciones de Gamna en virtud de este acuerdo o se considerará que ha violado este acuerdo, si el retraso o el incumplimiento se debe a cualquier motivo fuera del control razonable de Gamna, que incluye, entre otros:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) Incendio, desastre natural, tormenta, explosión, terremoto, inundación, tormenta, accidente u otro desastre natural;</li>
              <li>(b) Guerra o amenaza de guerra, destrucción, rebelión, conflicto civil o expropiación;</li>
              <li>(c) Cualquier acción, restricción, regulación, norma, prohibición o medida de cualquier tipo por parte de cualquier gobierno, parlamento o autoridad local;</li>
              <li>(d) huelgas, cierres patronales u otras acciones industriales o disputas comerciales;</li>
              <li>(e) Dificultad para obtener materias primas, mano de obra, combustible, repuestos o maquinaria;</li>
              <li>(f) Interferencia o falla de telecomunicaciones, transporte, suministro de energía o sistema, o falla de la máquina que afecte la plataforma, el servicio Gamna o cualquier parte del mismo.</li>
              <li>(g) Debido a ajustes de políticas, restricciones, suspensiones o terminaciones por parte de proveedores de servicios externos (incluidas, entre otras, interfaces de inicio de sesión de terceros, API, servicios de autenticación externa o soporte de datos), o la interrupción de la conexión del sistema resultante, interrupción de la verificación o falta de disponibilidad de funciones.</li>
            </ul>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">12. Derechos y suspensión de Gamna</h2>
            <p className="text-sm">
              12.1 Sin perjuicio de cualquier otro derecho que Gamna pueda tener en virtud de este acuerdo o la ley, Gamna tiene derecho a inmediatamente (sin previo aviso):
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) Suspender o detener su acceso a la plataforma y/o a los servicios de Gamna;</li>
              <li>(b) Eliminar cualquier información que envíe, cargue o transmita a través de la plataforma;</li>
              <li>(c) Suspender o restringir cualquiera o todas las actividades y/o transacciones relacionadas con su cuenta;</li>
              <li>(d) retener, conservar o confiscar cualquier dinero que se le deba;</li>
            </ul>
            <p className="text-sm mt-2 font-medium">
              En cualquiera de los siguientes eventos:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) Gamna cree que su ejecución de cualquier contrato de venta no se ajusta al juicio unilateral de Gamna;</li>
              <li>(b) Gamna cree razonablemente que su uso de la plataforma y/o los servicios de Gamna interferirá o interferirá con el uso o disfrute de la plataforma o los servicios de Gamna por parte de otros usuarios;</li>
              <li>(c) Se determina que usted ha violado cualquiera de los términos y condiciones contenidos en este acuerdo, o Gamna tiene motivos razonables para sospechar que puede haber cometido dicha violación.</li>
            </ul>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">13. Terminación</h2>
            <p className="text-sm">
              13.1 Sin perjuicio de cualquier otro derecho que Gamna pueda tener en virtud de este acuerdo o la ley, Gamna puede rescindir inmediatamente este acuerdo mediante notificación por escrito si:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) Ha violado cualquiera de los términos y condiciones de este acuerdo y no ha corregido dichas violaciones dentro de los treinta (30) días posteriores a la notificación por escrito de Gamna;</li>
            </ul>
            <p className="text-sm mt-3">
              13.2 Sin afectar otros derechos y recursos que Gamna pueda tener bajo este acuerdo o la ley, al momento de la terminación:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) Todos los derechos otorgados a usted en virtud de este acuerdo terminarán;</li>
              <li>(b) Debe detener inmediatamente todas las actividades autorizadas por este acuerdo;</li>
              <li>(c) Debe destruir o devolver inmediatamente toda la información confidencial de Gamna que tenga en su poder a petición de Gamna, y demostrarle a Gamna que lo ha hecho.</li>
              <li>(d) En caso de rescisión por incumplimiento del usuario, las tarifas ya pagadas pero no utilizadas no serán reembolsables. En caso de rescisión causada por la plataforma, esta proporcionará un reembolso prorrateado o una compensación razonable. Las condiciones específicas de reembolso/compensación se regirán por la Política de Reembolso, mientras que los servicios de recarga se regirán por separado por la Política de Reembolso del Servicio de Recarga.</li>
            </ul>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">14. Cambios</h2>
            <p className="text-sm">
              14.1 Gamna se reserva el derecho de añadir, eliminar, enmendar o modificar este acuerdo o cualquier parte del mismo en cualquier momento, o imponer nuevas condiciones, incluidas, entre otras, mayores tarifas de acceso y uso. Dicha adición, supresión, modificación o modificación surtirá efecto inmediatamente después de recibir la notificación. El método de notificación puede incluir, entre otros, publicación en la plataforma, correo electrónico o correo postal, o cualquier otro medio. Se considerará que su uso de la plataforma y/o los servicios de Gamna después de la emisión de dicho aviso ha aceptado este acuerdo y ha realizado dichas adiciones, eliminaciones, enmiendas o modificaciones.
            </p>
            <p className="text-sm mt-3">
              14.2 Debes notificar a Gamna inmediatamente: Si no está de acuerdo con dicha adición, eliminación, enmienda o modificación, a menos que Gamna acuerde lo contrario, este acuerdo se considerará rescindido después de que notifique a Gamna sobre el desacuerdo.
            </p>
            <p className="text-sm mt-3">
              14.3 Gamna se reserva el derecho de cambiar o discontinuar cualquier aspecto o función de la plataforma y/o los servicios de Gamna en cualquier momento, incluidos, entre otros, el contenido, el tiempo disponible y el equipo necesario para el acceso y el uso.
            </p>
            <p className="text-sm mt-3">
              14.4 A menos que ambas partes lo acuerden por escrito, cualquier modificación o cambio que usted haga a este acuerdo no será válido y será vinculante.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">15. Notificación</h2>
            <p className="text-sm">
              15.1 La dirección, dirección de correo electrónico o fax notificada por la otra parte o proporcionada a la otra parte a través de la plataforma. Dicha notificación se considerará entregada (a) si se entrega personalmente, el siguiente día hábil después de la entrega; (b) si se entrega por correo certificado o mensajería, cinco (5) días después de la entrega; (c) Si envía por fax, después de recibir el informe de confirmación, explique si el fax se envió exitosamente antes de las 5 pm. En días hábiles, si se envía después de las 5 p.m. de un día hábil o inhábil, el siguiente día hábil; o (d) si se envía por correo electrónico, después de enviarlo exitosamente, si se envía antes de las 5 pm, se registra como un correo electrónico enviado. En días laborables, si se envía después de las 17:00 horas de un día laborable o inhábil, el siguiente día laborable.
            </p>
            <p className="text-sm mt-3">
              15.2 Salvo que se acuerde o estipule lo contrario en este acuerdo, todas las notificaciones y otras comunicaciones enviadas a cualquier parte en virtud de este acuerdo se realizarán por escrito y serán válidas y suficientes cuando se envíen o envíen de las siguientes maneras si se le entrega a través de Gamna:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) Publicando, publicando o enviando notificaciones en o a través de plataformas relevantes;</li>
              <li>(b) Por correo electrónico a la dirección de correo electrónico proporcionada o notificada por usted;</li>
              <li>c) Publicado en periódicos;</li>
              <li>(d) Enviar a su número de teléfono móvil registrado en Gamna mediante el servicio de mensajes cortos (SMS).</li>
              <li>(e) Correo electrónico a support@gamna.com</li>
            </ul>
            <p className="text-sm mt-3">
              15.3 La notificación se considerará entregada (a) Si se entrega personalmente, el día hábil siguiente a la entrega; (b) Si se entrega por correo certificado o mensajería, tres (3) trabajos después de la entrega; (C) Si se envía por correo electrónico, después de que el correo electrónico se envíe correctamente, si se envía antes de las 5 p. m., se registrará como un correo electrónico enviado. En día hábil, si se envía después de las 5 pm o en día inhábil, el siguiente día hábil; (d) Si se envía en la plataforma correspondiente o a través de la plataforma correspondiente o mediante SMS mediante publicación, publicación o envío de un aviso, entonces Enviar inmediatamente después de la publicación, publicación o envío exitoso, si se publica, publica o envía antes de las 5 p.m. De lunes a viernes, si publica, publica o envía después de las 5 p.m. O en día inhábil, al siguiente día laborable.
            </p>
            <p className="text-sm mt-3">
              15.4 Sin perjuicio de cualquier disposición en contrario en estos términos, los avisos enviados por correo electrónico no se aplican a ninguna ley, avisos, reclamos, demandas, litigios, litigios y/o litigios.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">16. Acuerdo completo</h2>
            <p className="text-sm">
              16.1 Este acuerdo (junto con cualquier documento mencionado en este acuerdo) constituye un acuerdo completo entre las partes sobre el tema de este acuerdo y reemplaza cualquier acuerdo, entendimiento o arreglo oral o escrito alcanzado entre las partes sobre el tema de este acuerdo, y salvo que se disponga lo contrario en este acuerdo, cualquier declaración, promesa o compromiso declarado o escrito en la negociación entre las partes antes de este acuerdo se considerará dado o implícito.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">17. Cesión, sustitución, comisión y subcontratación</h2>
            <p className="text-sm">
              17.1 Sin el consentimiento previo por escrito de Gamna, no podrá ceder, ceder, reemplazar y/o subcontratar ninguno de sus derechos y/u obligaciones en este acuerdo a un tercero. Gamna puede ceder, ceder, reemplazar y/o subcontratar cualquiera o todos sus derechos y obligaciones bajo este acuerdo a cualquiera de sus afiliados.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">18. Reglas de pago</h2>
            <p className="text-sm font-semibold mb-2">
              18.1 Reglas de pago único
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) Página de compra: en la página de compra, puede seleccionar la duración de la suscripción, como 3 meses, 6 meses o 12 meses.</li>
              <li>(b) Período de validez del servicio: Al realizar el pago, recibirá la duración correspondiente de la suscripción. El servicio de suscripción cesará automáticamente cuando concluya el período especificado y usted podrá decidir si continúa con la suscripción.</li>
              <li>(c) Página de pago: en la página de pago, verá el total detallado del pedido. Puede elegir un método de pago único, incluidas opciones como tarjetas de crédito, tarjetas de débito u otros métodos de pago en línea.</li>
              <li>(d) Métodos de pago: tiene la opción de realizar un pago único mediante tarjetas de crédito, tarjetas de débito u otros métodos de pago en línea. Esta amplia gama de opciones de pago proporciona comodidad y flexibilidad.</li>
              <li>(e) Correo electrónico de confirmación: después de completar el pago único, normalmente recibirá un correo electrónico de confirmación detallada. Este correo electrónico incluye información específica del pedido, monto del pago, duración de la suscripción seleccionada y otros detalles pertinentes.</li>
              <li>(f) Recordatorio de renovación: le recordaremos por correo electrónico tres días antes de que su suscripción esté a punto de caducar. Puede optar por cambiar la suscripción actual a deducciones mensuales automáticas o comprar una nueva.</li>
              <li>(g) Los servicios de recarga se consideran servicios especiales. Una vez realizado el pago y acreditada la recarga, el servicio se considerará completamente prestado. El uso de los servicios de recarga y las disposiciones de reembolso relacionadas se regirán por el Contrato de Servicio de Recarga y la Política de Reembolso de Servicios de Recarga.</li>
            </ul>
            <p className="text-sm font-semibold mt-4 mb-2">
              18.2 Reglas de facturación recurrente
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>(a) Ciclo de facturación: algunos de nuestros servicios operan en un ciclo de facturación mensual. La facturación se realizará el mismo día de cada mes, según la fecha de la suscripción inicial.</li>
              <li>(b) Notificación de facturación: para garantizar que esté al tanto de las próximas deducciones, le enviaremos un recordatorio por correo electrónico tres días antes de cada renovación. El correo electrónico incluirá información detallada sobre la próxima deducción, como la fecha, el monto y la suscripción de la deducción. Se proporcionará un enlace para cancelar la suscripción en el correo electrónico, lo que le permitirá cancelar fácilmente el servicio de suscripción automática. Además, también puedes iniciar sesión en Gamna en cualquier momento para cancelar el servicio a través de su cuenta personal.</li>
              <li>(c) Monto de facturación: Cada monto de facturación será el precio de suscripción normal. In caso de algún ajuste de precio, te avisaremos con 30 días de antelación.</li>
              <li>(d) Método de pago: Debe vincular un método de pago válido para la facturación automática. Asegúrese de que su método de pago tenga fondos suficientes para completar la facturación. Nuestro sitio web no almacena información confidencial como números de seguridad de tarjetas de crédito (CVV).</li>
              <li>(e) Pago vencido: Si la facturación falla, intentaremos facturar nuevamente dentro de los siguientes 3 días. Después de 3 fallas consecutivas, el servicio se suspenderá automáticamente hasta que se facture correctamente.</li>
              <li>(f) Cancelación de Suscripción: Puede cancelar su servicio de suscripción en cualquier momento. Para evitar la próxima facturación, la cancelación debe realizarse al menos 24 horas antes de la próxima fecha de facturación.</li>
              <li>(g) Otros términos: Todas las tarifas no incluyen ningún impuesto aplicable. Nos reservamos el derecho de modificar las reglas de facturación si es necesario, pero se lo notificaremos con antelación.</li>
            </ul>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">19. Sin exención</h2>
            <p className="text-sm">
              19.1 Ninguna de las partes ha fallado o retrasado el ejercicio de ningún derecho o recurso bajo este acuerdo en ningún momento o dentro de cualquier período de tiempo, ni ninguna de las partes ha conocido, aceptado o violado ninguna disposición de este acuerdo que actuará o se considerará que ha renunciado. La renuncia de la parte a cualquier incumplimiento de contrato no constituye una renuncia continua a cualquier incumplimiento de contrato posterior o continuo. A menos que la renuncia esté firmada por escrito, no se renunciará a los derechos o recursos previstos en este acuerdo.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">20. Sucesores y cesionarios</h2>
            <p className="text-sm">
              20.1 Este acuerdo es vinculante para ambas partes y sus cesionarios legales permitidos y sucesores de derechos.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">21. Divisibilidad</h2>
            <p className="text-sm">
              21.1 Cualquier término, condición, disposición, contrato o promesa ilegal, inválida o inaplicable contenida en este acuerdo (las &quot;Disposiciones&quot; y cualquier referencia a las disposiciones incluirá cualquier parte del mismo) será totalmente aceptable dentro del siguiente alcance: La ilegalidad, nulidad, o inoponibilidad de los puntos e invalidez, sin invalidar la parte restante. Las cláusulas contenidas en este acuerdo no se ven afectadas por cláusulas ilegales, inválidas o inaplicables, ni por su separación de este acuerdo. Este acuerdo debe interpretarse y aplicarse como si dichas cláusulas ilegales, inválidas o inaplicables nunca hubieran formado parte de este acuerdo. Si alguna disposición de este acuerdo o la aplicación de cualquier disposición es ilegal o inaplicable o se considera ilegal o inaplicable, la disposición continuará aplicándose y realizará las modificaciones necesarias para que la disposición sea legal, efectiva y ejecutable.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">22. Sin sociedad/agente</h2>
            <p className="text-sm">
              22.1 Nada en este acuerdo se establecerá ni se considerará que establece una empresa conjunta o sociedad entre las dos partes. Ninguna de las partes tiene derecho a actuar, hacer declaraciones, obligar o celebrar contratos en nombre de la otra parte.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">23. Ley Aplicable</h2>
            <p className="text-sm">
              23.1 Estos TÉRMINOS Y CONDICIONES y cualquier acuerdo separado mediante el cual le proporcionemos Servicios se regirán e interpretarán de conformidad con las leyes del Reino Unido.
            </p>
          </section>

          <section className="py-2">
            <h2 className="text-lg font-bold tracking-tight text-black uppercase mb-3">24. Supervivencia</h2>
            <p className="text-sm">
              24.1 El contrato, las condiciones y los términos de este acuerdo pueden entrar en vigor y continuar siendo válidos según su naturaleza después de la terminación o vencimiento de este acuerdo, y permanecer plenamente efectivos después de la terminación o vencimiento de este acuerdo.
            </p>
          </section>

          <section className="py-2 border-t border-gray-100 pt-8 mt-8">
            <h2 className="text-xl font-black tracking-tight text-black uppercase mb-4">Apéndice A</h2>
            <p className="text-sm font-semibold mb-2">Pagar: el comprador paga</p>
            <p className="text-sm">
              El comprador correspondiente deberá pagar el monto de cualquier contrato de venta (&quot;monto del contrato de venta&quot;) a través de la pasarela de pago disponible en la plataforma de acuerdo con los términos y condiciones que pueda imponer el proveedor de servicios de la pasarela de pago correspondiente.
            </p>
            
            <p className="text-sm font-semibold mt-6 mb-2">General</p>
            <p className="text-sm">
              1. No tiene derecho a compensar ningún pago adeudado a Gamna con ningún reclamo realizado por usted o pago adeudado.
            </p>
            <p className="text-sm mt-2">
              2. Si Gamna tiene motivos para sospechar que usted está involucrado en algún fraude u otras actividades similares, Gamna tiene derecho a cancelar cualquier solicitud de pago que haya realizado.
            </p>
            
            <p className="text-sm font-semibold mt-6 mb-2">Limitación de responsabilidad/exención de responsabilidad</p>
            <p className="text-sm">
              Este sitio web y el plan de mercadeo en red de afiliados se proporcionan &quot;tal cual&quot; y &quot;disponibles&quot; para su referencia y uso sin ninguna declaración o aprobación. En la medida máxima permitida por las leyes aplicables, no ofrecemos ninguna garantía expresa o implícita para este sitio web o programas de afiliados, incluidas, entre otras, garantías implícitas de calidad, funcionalidad e idoneidad satisfactorias para fines específicos. Propósito, no infracción, compatibilidad, seguridad, precisión, condiciones o integridad, o cualquier garantía implícita que surja de la transacción, uso o proceso comercial.
            </p>
            <p className="text-sm mt-3">
              Si y dentro del alcance máximo permitido por las leyes aplicables, no asumiremos las siguientes responsabilidades:
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>1. Cualquier pérdida económica (incluida, entre otras, la pérdida de ingresos, ganancias, contratos, negocios o ahorros esperados);</li>
              <li>2. Cualquier pérdida de buena voluntad o reputación;</li>
              <li>3. Cualquier pérdida especial o indirecta o consecuente, en cualquier caso.</li>
            </ul>
            
            <p className="text-sm font-semibold mt-6 mb-2">Compensar y permanecer inofensivo</p>
            <p className="text-sm">
              Usted acepta proteger a Gamna (y a cada uno de nuestros funcionarios, directores, miembros, empleados, agentes y afiliados) de cualquier reclamo, demanda, litigio, daño, pérdida, costo o gasto, incluidos, entre otros, honorarios legales razonables, debido a o relacionado con: su uso o comportamiento de nuestros programas de afiliados; o su violación de estos términos y condiciones. Además, usted acepta asumir la responsabilidad total (y compensarnos completamente) por todos los reclamos, responsabilidades, daños, pérdidas, costos y gastos (incluidos los honorarios legales) sufridos o relacionados con cualquier violación de los términos y condiciones. Y programas de afiliados, o el uso que cualquier otra persona haga de su cuenta de usuario, dispositivo o cuenta de acceso a Internet para acceder al servicio o cualquier otra responsabilidad que surja de nosotros; o usted viola cualquier ley o los derechos de cualquier tercero.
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
