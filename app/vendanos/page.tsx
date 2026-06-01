import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Véndanos | Gamna' };
export default function Vendanos() {
  return (
    <InfoPage
      category="Acerca de"
      title="Véndanos"
      subtitle="¿Tienes licencias o suscripciones digitales para ofrecer? Trabajemos juntos."
      sections={[
        {
          heading: '¿A quién va dirigido?',
          content:
            'Esta sección está orientada a distribuidores, mayoristas, desarrolladores de software y empresas que cuentan con licencias digitales originales y desean llegar a más clientes a través de la plataforma de Gamna. Si tienes inventario de productos digitales, podemos ser tu canal de ventas.',
        },
        {
          heading: '¿Qué tipo de productos aceptamos?',
          content:
            'Aceptamos licencias originales de software, suscripciones a servicios digitales, claves de activación de herramientas de productividad, diseño, seguridad, desarrollo y más. Todos los productos deben ser originales, con garantía del fabricante y con documentación que acredite su procedencia legal.',
        },
        {
          heading: 'Proceso de incorporación',
          content:
            'El proceso inicia con el envío de tu propuesta comercial detallando los productos que deseas ofrecer, precios, condiciones y volúmenes disponibles. Nuestro equipo de sourcing evaluará la propuesta y te contactará en un plazo de 3 a 5 días hábiles para iniciar la negociación.',
        },
        {
          heading: 'Condiciones generales',
          content:
            'Gamna solo trabaja con proveedores que puedan acreditar la legitimidad de sus productos. Nos reservamos el derecho de verificar la procedencia de cada licencia antes de incluirla en nuestro catálogo. No aceptamos productos de dudosa procedencia bajo ninguna circunstancia.',
        },
        {
          heading: 'Contacto para proveedores',
          content:
            'Envía tu propuesta a proveedores@gamna.com incluyendo: nombre de la empresa o persona, país de operación, descripción de los productos, precios de costo sugeridos y documentación de respaldo. Nuestro equipo de sourcing responde en máximo 5 días hábiles.',
        },
      ]}
    />
  );
}
