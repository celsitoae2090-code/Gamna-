import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Protección de Datos GDPR | Gamna' };
export default function GDPR() {
  return (
    <InfoPage
      category="Legal"
      title="Aviso de Protección de Datos GDPR"
      subtitle="Información sobre el tratamiento de datos personales conforme al Reglamento General de Protección de Datos de la Unión Europea."
      lastUpdated="1 de junio de 2025"
      sections={[
        {
          heading: '¿Qué es el GDPR?',
          content:
            'El Reglamento General de Protección de Datos (GDPR, por sus siglas en inglés) es la normativa de la Unión Europea que regula la recopilación, almacenamiento y tratamiento de datos personales de ciudadanos europeos. Gamna cumple con este reglamento en todas sus operaciones que involucren a usuarios residentes en el Espacio Económico Europeo.',
        },
        {
          heading: 'Datos que recopilamos',
          content:
            'Recopilamos únicamente los datos necesarios para prestar nuestros servicios: nombre completo, dirección de correo electrónico, dirección IP, datos de pago procesados de forma segura por nuestros proveedores certificados PCI DSS, e historial de transacciones. No recopilamos datos sensibles como información biométrica, datos médicos o creencias religiosas.',
        },
        {
          heading: 'Base legal del tratamiento',
          content:
            'El tratamiento de tus datos se realiza bajo las siguientes bases legales establecidas en el GDPR: ejecución del contrato (para procesar tus pedidos), cumplimiento de obligaciones legales (reportes fiscales y regulatorios), interés legítimo (seguridad de la plataforma y prevención de fraude), y consentimiento explícito (para comunicaciones de marketing).',
        },
        {
          heading: 'Tus derechos como usuario',
          content:
            'Conforme al GDPR, tienes derecho a: acceder a tus datos personales almacenados, rectificar datos incorrectos o incompletos, solicitar la eliminación de tus datos ("derecho al olvido"), oponerte al tratamiento de tus datos, solicitar la portabilidad de tus datos, y retirar tu consentimiento en cualquier momento sin que ello afecte la legalidad del tratamiento previo.',
        },
        {
          heading: 'Transferencias internacionales de datos',
          content:
            'En caso de que tus datos sean transferidos fuera del Espacio Económico Europeo, garantizamos que dicha transferencia se realiza conforme a mecanismos aprobados por la Comisión Europea, como las Cláusulas Contractuales Tipo, o a países con nivel de protección adecuado reconocido.',
        },
        {
          heading: 'Cómo ejercer tus derechos',
          content:
            'Para ejercer cualquiera de los derechos mencionados, envía una solicitud a privacidad@gamna.com indicando tu nombre completo, dirección de correo registrada y el derecho que deseas ejercer. Responderemos en un plazo máximo de 30 días. Si no estás satisfecho con nuestra respuesta, tienes derecho a presentar una reclamación ante la autoridad de protección de datos de tu país.',
        },
      ]}
    />
  );
}
