import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Política AML | Gamna' };
export default function PoliticaAML() {
  return (
    <InfoPage
      category="Legal"
      title="Política AML"
      subtitle="Política de Prevención del Lavado de Activos y Financiamiento del Terrorismo."
      lastUpdated="1 de junio de 2025"
      sections={[
        {
          heading: '¿Qué es AML?',
          content:
            'AML (Anti-Money Laundering, por sus siglas en inglés) hace referencia al conjunto de leyes, regulaciones y procedimientos diseñados para prevenir el lavado de activos, el financiamiento del terrorismo y otras actividades financieras ilícitas. Gamna adopta estas políticas como parte de su compromiso con la legalidad y la integridad comercial.',
        },
        {
          heading: 'Compromiso de Gamna',
          content:
            'Gamna está comprometida a operar de conformidad con las normativas internacionales de prevención del lavado de activos. No participamos, facilitamos ni toleramos ninguna transacción que pueda estar vinculada a actividades ilícitas. Todas las transacciones realizadas en nuestra plataforma están sujetas a procesos de verificación y monitoreo.',
        },
        {
          heading: 'Verificación de identidad (KYC)',
          content:
            'En determinados casos, especialmente en transacciones de alto valor o en situaciones de riesgo identificadas, podemos solicitar documentación de verificación de identidad conforme a los principios Know Your Customer (KYC). Esta información es tratada con total confidencialidad y conforme a nuestra Política de Privacidad.',
        },
        {
          heading: 'Monitoreo de transacciones',
          content:
            'Contamos con sistemas automatizados de monitoreo de transacciones que detectan patrones inusuales o sospechosos. Ante cualquier señal de alerta, nos reservamos el derecho de suspender temporalmente una cuenta, retener fondos y, si corresponde, reportar la situación a las autoridades competentes.',
        },
        {
          heading: 'Reporte de actividades sospechosas',
          content:
            'Si tienes conocimiento de alguna actividad sospechosa relacionada con nuestra plataforma, te pedimos que lo reportes de forma confidencial a cumplimiento@gamna.com. Toda la información proporcionada será tratada con total discreción y podrá ser compartida con autoridades regulatorias si así lo requiere la ley.',
        },
        {
          heading: 'Consecuencias del incumplimiento',
          content:
            'Los usuarios que sean identificados participando en actividades de lavado de activos o financiamiento del terrorismo serán bloqueados permanentemente de la plataforma, sus fondos serán retenidos y el caso será reportado a las autoridades competentes sin previo aviso.',
        },
      ]}
    />
  );
}
