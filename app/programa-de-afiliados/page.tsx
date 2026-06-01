import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Programa de Afiliados | Gamna' };
export default function ProgramaAfiliados() {
  return (
    <InfoPage
      category="Acerca de"
      title="Programa de Afiliados"
      subtitle="Genera ingresos recurrentes recomendando Gamna a tu audiencia."
      sections={[
        {
          heading: '¿Cómo funciona el programa?',
          content:
            'El Programa de Afiliados de Gamna te permite ganar comisiones por cada venta que se realice a través de tu enlace de referido único. Una vez registrado, recibirás acceso a tu panel de afiliado donde podrás ver tus estadísticas, ganancias y materiales de promoción en tiempo real.',
        },
        {
          heading: 'Comisiones y pagos',
          content:
            'Ofrecemos comisiones competitivas de hasta un 20% por cada venta generada a través de tu enlace. Los pagos se realizan mensualmente mediante transferencia bancaria, PayPal o crédito en plataforma, según tu preferencia. No hay límite máximo de ganancias.',
        },
        {
          heading: '¿Quién puede unirse?',
          content:
            'El programa está abierto para cualquier persona mayor de 18 años con presencia en internet, ya sea a través de redes sociales, blogs, canales de YouTube, podcasts o comunidades digitales. No se requiere experiencia previa en marketing de afiliación.',
        },
        {
          heading: 'Materiales de apoyo',
          content:
            'Te proporcionamos banners, imágenes optimizadas, textos de ejemplo y estrategias probadas para maximizar tus conversiones. Además, contarás con un gestor de afiliados que te orientará durante todo el proceso.',
        },
        {
          heading: 'Cómo registrarse',
          content:
            'Para unirte al programa, envía tu solicitud a afiliados@gamna.com con tu nombre completo, plataforma o medio donde planeas promocionar, y tu audiencia estimada. Nuestro equipo revisará tu solicitud y te dará acceso en menos de 48 horas.',
        },
      ]}
    />
  );
}
