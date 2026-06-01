'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';

interface ProductCatalogProps {
  products: any[];
}

export default function ProductCatalog({ products }: ProductCatalogProps) {
  const { t } = useLanguage();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 md:px-12 py-10 sm:py-16 md:py-20">
      {/* Hero Section */}
      <div className="mb-10 sm:mb-16 md:mb-24 text-center md:text-left">
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tighter mb-4 sm:mb-6 text-premium-black leading-tight sm:leading-none">
          {t('heroTitle')} <br className="hidden sm:inline" />
          <span className="text-[#dd523f]">{t('heroSubtitle')}</span>
        </h1>
        <p className="text-gray-500 text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl font-light leading-relaxed mt-4 sm:mt-6">
          {t('heroDescription')}
        </p>
      </div>
      
      {products.length === 0 && (
        <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center text-gray-400 font-light">
          {t('noProducts')}
        </div>
      )}

      {/* Grid de Productos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {products.map((product: any) => (
          <div key={product.id} className="group border border-gray-200 rounded-2xl p-6 md:p-8 flex flex-col justify-between bg-white transition-all duration-300 hover:-translate-y-1 hover:border-premium-black relative overflow-hidden">
            {/* Efecto decorativo sutil */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-gray-50 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
            
            <div className="relative z-10">
              <div className="inline-block bg-gray-100 text-gray-500 text-[10px] px-3 py-1 rounded-full uppercase tracking-widest font-bold mb-4">
                {product.category?.name || t('categoria')}
              </div>
              <h2 className="text-2xl font-bold tracking-tight mb-2 text-premium-black group-hover:text-black">{product.commercial_name}</h2>
              <div className="text-3xl font-medium mt-6 mb-8 text-premium-black">${product.original_price}</div>
            </div>
            
            <Link 
              href={`/product/${product.slug}`}
              className="relative z-10 block w-full text-center border border-gray-200 bg-white text-premium-black py-4 rounded-xl uppercase text-xs tracking-widest font-bold transition-all duration-300 group-hover:bg-premium-black group-hover:text-white group-hover:border-premium-black"
            >
              {t('verDetalles')}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
