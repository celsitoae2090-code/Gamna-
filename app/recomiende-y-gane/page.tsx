import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Recomiende y Gane | Gamna' };
export default function RecomiendeyGane() {
  return (
    <InfoPage
      category="Acerca de"
      title="Recomiende y Gane"
      subtitle="Comparte Gamna con tus amigos y gana crédito o efectivo por cada compra que realicen."
      sections={[
        {
          heading: '¿Cómo funciona?',
          content:
            'El programa "Recomiende y Gane" es diferente al programa de afiliados: está pensado para clientes actuales de Gamna que desean compartir su experiencia con amigos y conocidos. Por cada persona que compre usando tu código de referido, ambos reciben un beneficio exclusivo.',
        },
        {
          heading: 'Beneficios para ti',
          content:
            'Por cada amigo que realice su primera compra usando tu enlace de referido, recibirás crédito en tu cuenta de Gamna equivalente al 10% del valor de su compra. Este crédito se aplica automáticamente en tu próxima transacción y no tiene fecha de vencimiento.',
        },
        {
          heading: 'Beneficios para tu amigo',
          content:
            'Tu amigo recibirá un descuento del 5% en su primera compra al usar tu enlace. Es una manera de que ambos ganen: tú acumulas crédito y él comienza con un precio preferencial.',
        },
        {
          heading: '¿Cómo obtengo mi enlace?',
          content:
            'Inicia sesión en tu cuenta de Gamna, accede a la sección "Mi cuenta" y busca la opción "Referidos". Allí encontrarás tu enlace único personalizado listo para compartir por WhatsApp, redes sociales o correo electrónico.',
        },
        {
          heading: 'Términos del programa',
          content:
            'El crédito solo se otorga cuando el referido completa una compra válida. No se permite el autorreferido ni el uso de cuentas múltiples. Gamna se reserva el derecho de suspender el acceso al programa a usuarios que incumplan estos términos.',
        },
      ]}
    />
  );
}
