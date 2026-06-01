export const dynamic = 'force-dynamic';

async function getProduct(slug: string) {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/products/${slug}/`, { cache: 'no-store' });
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    return null;
  }
}

export default async function ProductDetail({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug);

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-32 text-center text-xl tracking-widest text-gray-400 font-light uppercase">
        Producto no encontrado
      </div>
    );
  }

  // Parse technical specs (if they exist as an array or object in JSONField)
  let specs = [];
  if (product.technical_specs && typeof product.technical_specs === 'object') {
    specs = Object.entries(product.technical_specs).map(([k, v]) => `${k}: ${v}`);
  }

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 md:py-20">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white border border-gray-200 rounded-3xl p-8 md:p-14 shadow-sm relative overflow-hidden">
        {/* Decoración */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gray-50 rounded-bl-[100%] -mr-10 -mt-10 pointer-events-none"></div>

        <div className="relative z-10">
          <div className="inline-block bg-gray-100 text-gray-500 text-xs px-4 py-1.5 rounded-full uppercase tracking-widest font-bold mb-6">
            {product.category?.name || 'Servicio'}
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6 text-premium-black">{product.commercial_name}</h1>
          <p className="text-xl mb-12 font-light leading-relaxed text-gray-500 max-w-2xl">
            {product.description}
          </p>
          
          {specs.length > 0 && (
            <div className="mb-12 bg-gray-50 rounded-2xl p-8 border border-gray-100">
              <h3 className="text-sm font-bold uppercase mb-6 tracking-widest text-gray-400">Especificaciones Técnicas</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {specs.map((spec, index) => (
                  <li key={index} className="flex items-center text-gray-600 font-medium">
                    <span className="w-1.5 h-1.5 bg-premium-black rounded-full mr-3"></span>
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mt-16 pt-10 border-t border-gray-100">
            <div className="mb-6 md:mb-0">
              <div className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-1">Precio Final</div>
              <div className="text-5xl md:text-6xl font-medium tracking-tighter">${product.original_price}</div>
              {product.in_stock ? (
                 <div className="inline-flex items-center mt-3 bg-green-50 text-green-700 text-[10px] uppercase font-bold tracking-widest px-2 py-1 rounded-sm">
                   <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5 animate-pulse"></span> Disponible Inmediato
                 </div>
              ) : (
                 <div className="inline-flex items-center mt-3 bg-red-50 text-red-700 text-[10px] uppercase font-bold tracking-widest px-2 py-1 rounded-sm">
                   <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-1.5"></span> Agotado Temporalmente
                 </div>
              )}
            </div>
            
            <button 
              disabled={!product.in_stock}
              className={`w-full md:w-auto px-12 py-5 rounded-2xl uppercase tracking-widest font-bold transition-all duration-300 transform ${
                product.in_stock 
                ? 'bg-premium-black text-white hover:bg-gray-800 hover:-translate-y-1 hover:shadow-lg' 
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              {product.in_stock ? 'Comprar Ahora' : 'Sin Stock'}
            </button>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
