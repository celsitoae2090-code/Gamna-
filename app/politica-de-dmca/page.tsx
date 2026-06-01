import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Política de DMCA | Gamna' };
export default function PoliticaDMCA() {
  return (
    <InfoPage
      category="Legal"
      title="Política de DMCA"
      subtitle="Procedimiento para reportar infracciones de derechos de autor bajo la Digital Millennium Copyright Act."
      lastUpdated="1 de junio de 2025"
      sections={[
        {
          heading: '¿Qué es la DMCA?',
          content:
            'La Digital Millennium Copyright Act (DMCA) es una ley de derechos de autor de los Estados Unidos que establece procedimientos para que los titulares de derechos puedan notificar a plataformas en línea sobre contenido que infringe sus obras protegidas. Gamna respeta y cumple con los principios establecidos en esta normativa, así como con las legislaciones equivalentes de otros países.',
        },
        {
          heading: 'Procedimiento de notificación',
          content:
            'Si eres titular de derechos de autor y consideras que algún contenido de nuestra plataforma infringe tus derechos, debes enviarnos una notificación escrita a legal@gamna.com que incluya: identificación de la obra protegida, ubicación del contenido infractor en nuestra plataforma, tu información de contacto completa, una declaración de buena fe y tu firma física o electrónica.',
        },
        {
          heading: 'Proceso de respuesta',
          content:
            'Una vez recibida una notificación válida, Gamna actuará de forma expedita para revisar el contenido reportado. Si se determina que existe una infracción, el contenido será eliminado o deshabilitado en el menor tiempo posible. Notificaremos al usuario afectado sobre la acción tomada.',
        },
        {
          heading: 'Contranotificación',
          content:
            'Si consideras que tu contenido fue eliminado por error, puedes presentar una contranotificación a legal@gamna.com con tu información de contacto, identificación del contenido eliminado, una declaración bajo pena de perjurio de que crees que el contenido fue eliminado por error, y tu consentimiento a la jurisdicción del tribunal competente.',
        },
        {
          heading: 'Política de infractores reincidentes',
          content:
            'Gamna mantiene una política de tolerancia cero frente a infractores reincidentes. Los usuarios cuyas cuentas sean objeto de múltiples notificaciones de infracción válidas serán suspendidos de forma permanente de la plataforma.',
        },
        {
          heading: 'Notificaciones falsas',
          content:
            'El envío de notificaciones DMCA falsas o abusivas puede dar lugar a responsabilidad legal. Gamna se reserva el derecho de emprender acciones legales contra quienes presenten reclamaciones falsas con el objetivo de dañar a terceros o interferir con el funcionamiento legítimo de la plataforma.',
        },
      ]}
    />
  );
}
