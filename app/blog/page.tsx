import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Blog | Gamna' };
export default function Blog() {
  return (
    <InfoPage
      category="Acerca de"
      title="Blog de Gamna"
      subtitle="Artículos, guías y novedades sobre software, productividad y el mundo digital."
      sections={[
        {
          heading: '¿Qué encontrarás en nuestro blog?',
          content:
            'El blog de Gamna es tu fuente de información sobre software premium, comparativas de herramientas digitales, guías de instalación y activación, y tendencias tecnológicas. Publicamos contenido nuevo de forma regular para mantenerte al día en el ecosistema digital.',
        },
        {
          heading: 'Categorías principales',
          content:
            'Nuestro blog cubre las siguientes áreas: Guías y tutoriales de software (instalación, activación, configuración), Comparativas de herramientas (Office vs alternativas, antivirus, VPN), Noticias del mundo digital, Consejos de productividad y optimización de flujos de trabajo, y Novedades y lanzamientos de productos en Gamna.',
        },
        {
          heading: 'Próximos artículos',
          content:
            'Estamos preparando contenido sobre las mejores herramientas de productividad para 2025, guía completa de Microsoft 365, cómo proteger tu privacidad en línea con una VPN, y comparativa de las mejores suites de diseño gráfico del mercado.',
        },
        {
          heading: 'Suscríbete al newsletter',
          content:
            'No te pierdas ningún artículo. Suscríbete a nuestro newsletter y recibe en tu correo las últimas publicaciones, ofertas exclusivas y guías antes que nadie. Puedes darte de baja en cualquier momento con un solo clic.',
        },
        {
          heading: '¿Quieres colaborar?',
          content:
            'Si eres experto en tecnología, software o productividad y te interesa publicar en nuestro blog como autor invitado, escríbenos a blog@gamna.com con una propuesta de artículo. Valoramos el contenido original, práctico y bien documentado.',
        },
      ]}
    />
  );
}
