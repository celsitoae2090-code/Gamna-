import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Contáctenos | Gamna' };
export default function Contactenos() {
  return (
    <InfoPage
      category="Acerca de"
      title="Contáctenos"
      subtitle="Estamos aquí para ayudarte. Encuentra el canal de atención más adecuado para tu consulta."
      sections={[
        {
          heading: 'Soporte técnico y pedidos',
          content:
            'Para consultas sobre pedidos, problemas con licencias o soporte técnico, accede a nuestro Centro de Ayuda disponible las 24 horas. Nuestro equipo responde en un plazo máximo de 12 horas. También puedes escribirnos directamente a soporte@gamna.com.',
        },
        {
          heading: 'Consultas comerciales y alianzas',
          content:
            'Si eres empresa o profesional y deseas establecer una alianza comercial, explorar programas de afiliados o negociar volúmenes, escríbenos a negocios@gamna.com. Nuestro equipo comercial te contactará dentro de las siguientes 24 horas hábiles.',
        },
        {
          heading: 'Prensa y medios',
          content:
            'Para solicitudes de prensa, entrevistas, colaboraciones editoriales o acceso al kit de prensa, envía tu solicitud a prensa@gamna.com indicando el medio que representas y el tipo de colaboración que buscas.',
        },
        {
          heading: 'Reportar un problema de seguridad',
          content:
            'Si has detectado una vulnerabilidad de seguridad en nuestra plataforma, te pedimos que la reportes de forma responsable a seguridad@gamna.com. Valoramos enormemente la colaboración de la comunidad para mantener nuestra plataforma segura.',
        },
        {
          heading: 'Horario de atención',
          content:
            'Nuestro servicio de soporte opera las 24 horas del día, los 7 días de la semana, los 365 días del año. Para consultas comerciales y administrativas, el horario de atención es de lunes a viernes de 09:00 a 18:00 (GMT-5).',
        },
      ]}
    />
  );
}
