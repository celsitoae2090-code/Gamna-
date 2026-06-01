import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Sugerir una Suscripción | Gamna' };
export default function SugerirSuscripcion() {
  return (
    <InfoPage
      category="Acerca de"
      title="Sugerir una Suscripción"
      subtitle="¿No encuentras el producto que buscas? Cuéntanos y lo consideramos para nuestro catálogo."
      sections={[
        {
          heading: '¿Cómo funciona el proceso?',
          content:
            'En Gamna valoramos las necesidades de nuestra comunidad. Si existe un software, herramienta o suscripción que buscas y no está disponible en nuestro catálogo, puedes enviarnos tu sugerencia y nuestro equipo la evaluará para incorporarla en futuras actualizaciones del inventario.',
        },
        {
          heading: '¿Qué tipo de productos puedo sugerir?',
          content:
            'Puedes sugerir cualquier tipo de software o servicio de suscripción digital: suites de productividad, herramientas de diseño gráfico, software de edición de video, antivirus, VPN, plataformas de aprendizaje, herramientas de marketing, IDEs, y mucho más. Si tiene mercado, lo consideramos.',
        },
        {
          heading: 'Criterios de evaluación',
          content:
            'Evaluamos cada sugerencia en función de la demanda del mercado, la viabilidad comercial, la disponibilidad de licencias originales y la compatibilidad con nuestras políticas de distribución. Las sugerencias más solicitadas por nuestra comunidad tienen prioridad en el proceso de incorporación.',
        },
        {
          heading: 'Cómo enviar tu sugerencia',
          content:
            'Envía un correo a sugerencias@gamna.com con el nombre del producto, el enlace oficial del fabricante, una breve descripción de por qué lo necesitas y tu disposición de precio estimada. También puedes usar el formulario de contacto disponible en nuestro Centro de Ayuda.',
        },
        {
          heading: 'Tiempo de respuesta',
          content:
            'Revisamos todas las sugerencias semanalmente. Recibirás una respuesta en un plazo de 5 a 10 días hábiles informándote si el producto será incorporado, está en evaluación o no cumple con nuestros criterios actuales.',
        },
      ]}
    />
  );
}
