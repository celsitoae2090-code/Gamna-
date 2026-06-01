import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Sobre Nosotros | Gamna' };
export default function SobreNosotros() {
  return (
    <InfoPage
      category="Acerca de"
      title="Sobre Nosotros"
      subtitle="Conoce la historia, misión y valores que impulsan a Gamna cada día."
      sections={[
        {
          heading: '¿Quiénes somos?',
          content:
            'Gamna es una plataforma digital especializada en la venta automatizada de licencias y suscripciones de software premium. Nació con el objetivo de democratizar el acceso a herramientas digitales de alta calidad, ofreciendo precios justos, entrega inmediata y un servicio al cliente de excelencia.',
        },
        {
          heading: 'Nuestra misión',
          content:
            'Hacer que cada persona y empresa, sin importar su ubicación geográfica, pueda acceder a las mejores herramientas digitales del mercado de forma rápida, segura y asequible. Creemos que la tecnología no debe ser un privilegio, sino un derecho.',
        },
        {
          heading: 'Nuestra visión',
          content:
            'Convertirnos en la plataforma de referencia en Latinoamérica y el mundo hispano para la adquisición de productos digitales, reconocida por su confianza, velocidad y atención personalizada.',
        },
        {
          heading: 'Nuestros valores',
          content:
            'Transparencia: actuamos con honestidad en cada transacción. Confianza: cada compra está respaldada por nuestra garantía de satisfacción. Innovación: mejoramos continuamente para ofrecer la mejor experiencia. Compromiso: nuestro equipo está disponible 24/7 para acompañarte.',
        },
        {
          heading: 'Equipo',
          content:
            'Somos un equipo multidisciplinario apasionado por la tecnología, con profesionales en áreas de desarrollo, diseño, atención al cliente y marketing digital. Trabajamos de forma remota desde distintos países, lo que nos permite operar sin interrupciones y con perspectiva global.',
        },
      ]}
    />
  );
}
