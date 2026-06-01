import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Política de Reembolso | Gamna' };
export default function PoliticaReembolso() {
  return (
    <InfoPage
      category="Legal"
      title="Política de Reembolso"
      subtitle="Conoce nuestras condiciones para solicitar un reembolso de forma clara y transparente."
      lastUpdated="1 de junio de 2025"
      sections={[
        {
          heading: 'Compromiso de satisfacción',
          content:
            'En Gamna nos comprometemos a entregar productos que funcionen correctamente. Si por alguna razón el producto adquirido no cumple con lo ofrecido, tienes derecho a solicitar un reembolso completo dentro de los plazos y condiciones establecidos en esta política.',
        },
        {
          heading: 'Causas válidas para reembolso',
          content:
            'Se aceptará la solicitud de reembolso en los siguientes casos: la clave de activación entregada no funciona y el equipo de soporte no pudo resolverlo en 48 horas; el producto recibido es diferente al adquirido; se realizó un cargo duplicado por error del sistema; o el producto es incompatible con el sistema operativo indicado en la descripción del producto.',
        },
        {
          heading: 'Causas no válidas para reembolso',
          content:
            'No se procesarán reembolsos en los siguientes casos: el cliente cambió de opinión después de activar la licencia; la clave fue activada correctamente pero el cliente no sabe usarla; el sistema del cliente no cumple con los requisitos mínimos especificados; o han transcurrido más de 30 días desde la fecha de compra.',
        },
        {
          heading: 'Proceso de solicitud',
          content:
            'Para solicitar un reembolso, accede al Centro de Soporte e inicia un ticket indicando tu número de pedido, el motivo del reembolso y la evidencia correspondiente (capturas de pantalla del error). Nuestro equipo revisará el caso en un plazo máximo de 48 horas y te notificará la resolución.',
        },
        {
          heading: 'Tiempo de procesamiento',
          content:
            'Una vez aprobado el reembolso, el crédito se refleja en tu método de pago original en un plazo de 5 a 10 días hábiles, dependiendo de tu banco o entidad financiera. Gamna no es responsable por demoras adicionales ocasionadas por la entidad bancaria del cliente.',
        },
        {
          heading: 'Reembolsos parciales',
          content:
            'En casos donde solo parte de un pedido presente problemas, Gamna puede ofrecer un reembolso parcial equivalente al valor del producto afectado, o un crédito en plataforma de igual valor, a elección del cliente.',
        },
      ]}
    />
  );
}
