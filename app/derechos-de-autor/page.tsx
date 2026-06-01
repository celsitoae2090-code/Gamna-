import InfoPage from '../../components/InfoPage';
export const metadata = { title: 'Derechos de Autor | Gamna' };
export default function DerechosDeAutor() {
  return (
    <InfoPage
      category="Legal"
      title="Derechos de Autor"
      subtitle="Política de propiedad intelectual y uso de contenido de la plataforma Gamna."
      lastUpdated="1 de junio de 2025"
      sections={[
        {
          heading: 'Propiedad del contenido',
          content:
            'Todo el contenido presente en la plataforma de Gamna, incluyendo pero no limitado a textos, imágenes, logotipos, gráficos, diseños de interfaz, código fuente y elementos audiovisuales, es propiedad exclusiva de Gamna o de sus licenciantes respectivos, y está protegido por las leyes de propiedad intelectual aplicables a nivel nacional e internacional.',
        },
        {
          heading: 'Uso permitido',
          content:
            'Se permite el acceso y visualización del contenido de la plataforma únicamente para uso personal y no comercial. Queda estrictamente prohibida la reproducción, distribución, modificación, transmisión pública o cualquier otro uso del contenido sin la autorización expresa y por escrito de Gamna.',
        },
        {
          heading: 'Licencias de software',
          content:
            'Los productos de software comercializados a través de Gamna son propiedad intelectual de sus respectivos fabricantes y desarrolladores. Gamna actúa como distribuidor autorizado y no reclama derechos sobre dichos productos. El comprador adquiere una licencia de uso de acuerdo con los términos del fabricante, no la propiedad del software.',
        },
        {
          heading: 'Reporte de infracciones',
          content:
            'Si consideras que algún contenido de nuestra plataforma infringe tus derechos de autor o los de un tercero, por favor notifícanos de inmediato a legal@gamna.com con una descripción detallada de la obra protegida, la ubicación del supuesto contenido infractor y tu información de contacto. Investigaremos y actuaremos de forma diligente.',
        },
        {
          heading: 'Ley aplicable',
          content:
            'Esta política se rige de conformidad con la legislación internacional sobre propiedad intelectual, incluyendo el Convenio de Berna, el Tratado de la OMPI sobre Derecho de Autor y las legislaciones nacionales de los países en los que Gamna opera.',
        },
      ]}
    />
  );
}
