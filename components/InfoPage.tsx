import React from 'react';
import Link from 'next/link';

interface Section {
  heading: string;
  content: string;
}

interface InfoPageProps {
  category: string;
  title: string;
  subtitle: string;
  sections: Section[];
  lastUpdated?: string;
}

export default function InfoPage({ category, title, subtitle, sections, lastUpdated }: InfoPageProps) {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Hero */}
      <div className="bg-[#0E1C23] text-white py-16 px-6 sm:px-10 md:px-16">
        <div className="max-w-3xl mx-auto">
          <p className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold mb-4">
            {category}
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 leading-tight">
            {title}
          </h1>
          <p className="text-gray-400 text-base sm:text-lg font-light leading-relaxed max-w-2xl">
            {subtitle}
          </p>
          {lastUpdated && (
            <p className="text-[11px] text-gray-600 mt-6">
              Última actualización: {lastUpdated}
            </p>
          )}
        </div>
      </div>

      {/* Contenido */}
      <div className="max-w-3xl mx-auto px-6 sm:px-10 md:px-0 py-16 md:py-20">
        <div className="space-y-12">
          {sections.map((section, i) => (
            <div key={i}>
              <h2 className="text-lg font-semibold text-[#111] mb-3 tracking-tight">
                {section.heading}
              </h2>
              <p className="text-sm text-gray-600 font-light leading-loose text-justify">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* Volver */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#111] hover:opacity-70 transition-opacity"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
              <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
