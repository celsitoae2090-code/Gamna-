import InfoPage from '../../components/InfoPage';

export const metadata = { title: 'Recursos de Marca | Gamna' };

export default function RecursosDeMarca() {
  return (
    <InfoPage
      category="Acerca de"
      title="Recursos de Marca"
      subtitle="Todo lo que necesitas para representar a Gamna de forma correcta y coherente."
      sections={[
        {
          heading: '¿Qué son los recursos de marca?',
          content:
            'Los recursos de marca de Gamna incluyen logotipos, paletas de color, tipografías oficiales y guías de uso que garantizan una representación visual uniforme en todos los medios. Están diseñados para que socios, afiliados y medios de comunicación puedan utilizar nuestra identidad de manera correcta y profesional.',
        },
        {
          heading: 'Logotipos y variantes',
          content:
            'Disponemos de versiones en color, monocromático y negativo de nuestro logotipo, en formatos SVG, PNG y PDF de alta resolución. El uso del logotipo debe respetar las zonas de respeto indicadas en la guía y no debe ser distorsionado, recoloreado ni modificado sin autorización.',
        },
        {
          heading: 'Paleta de colores',
          content:
            'Los colores primarios de Gamna son Negro (#000000), Blanco (#FFFFFF) y Gris Premium (#333333). Cualquier material de comunicación debe priorizar estos colores para mantener la coherencia visual de la marca.',
        },
        {
          heading: 'Tipografía oficial',
          content:
            'La tipografía principal es Inter, utilizada en pesos Light, Regular, SemiBold y Bold. Está disponible de forma gratuita en Google Fonts. No está permitido utilizar fuentes alternativas en materiales oficiales sin aprobación del equipo de marca.',
        },
        {
          heading: 'Cómo obtener los recursos',
          content:
            'Para solicitar el kit de marca completo, envía un correo a marca@gamna.com indicando tu nombre, empresa y el propósito del uso. Responderemos en un plazo máximo de 48 horas con el paquete de recursos correspondiente.',
        },
      ]}
    />
  );
}
