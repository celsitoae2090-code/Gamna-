'use client';

import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import Link from 'next/link';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="w-full text-white">

      {/* ── Navegación: 3 Columnas ── */}
      <div className="bg-[#0E1C23] py-14 px-6 sm:px-10 md:px-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">

          {/* Columna 1: ACERCA DE */}
          <div>
            <p className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold mb-6">
              Acerca de
            </p>
            <ul className="space-y-3">
              {[
                { label: 'Recursos de marca',      href: '/recursos-de-marca' },
                { label: 'Sobre nosotros',          href: '/sobre-nosotros' },
                { label: 'Contáctenos',             href: '/contactenos' },
                { label: 'Centro de ayuda',         href: '/centro-de-ayuda' },
                { label: 'Programa de afiliados',   href: '/programa-de-afiliados' },
                { label: 'Blog',                    href: '/blog' },
                { label: 'Sugerir una suscripción', href: '/sugerir-suscripcion' },
                { label: 'Recomiende y gane',       href: '/recomiende-y-gane' },
                { label: 'Véndanos',                href: '/vendanos' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 font-light hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 2: LEGAL */}
          <div>
            <p className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold mb-6">
              Legal
            </p>
            <ul className="space-y-3">
              {[
                { label: 'Términos y condiciones',             href: '/terminos' },
                { label: 'Política de privacidad',            href: '/privacidad' },
                { label: 'Derechos de autor',                 href: '/derechos-de-autor' },
                { label: 'Política de reembolso',             href: '/politica-de-reembolso' },
                { label: 'Política AML',                      href: '/politica-aml' },
                { label: 'Política de DMCA',                  href: '/politica-de-dmca' },
                { label: 'Aviso de protección de datos GDPR', href: '/proteccion-de-datos-gdpr' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 font-light hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: SERVICIO AL CLIENTE */}
          <div>
            <p className="text-[10px] uppercase tracking-widest text-gray-500 font-semibold mb-6">
              Servicio al Cliente
            </p>
            <p className="text-sm text-white font-medium mb-1">Apoyo</p>
            <p className="text-sm text-gray-500 font-light leading-relaxed mb-8">
              Soporte 24 horas al día, 7 días a la semana, respuesta en 12 horas.
            </p>
            {/* Grid de badges — 2 columnas, colores originales */}
            <div className="grid grid-cols-2 gap-x-3 gap-y-3 w-fit">
              <img src="/footer/google-safe.webp"      alt="Google Safe Browsing" className="h-8 object-contain" />
              <img src="/footer/TrustedSite.webp"       alt="TrustedSite"         className="h-8 object-contain" />
              <img src="/footer/google-ssl.webp"        alt="SSL Secured"         className="h-8 object-contain" />
              <img src="/footer/pci-dss-compliant.webp" alt="PCI DSS"             className="h-8 object-contain" />
            </div>
            <div className="mt-3">
              <img src="/footer/scamadviser.webp" alt="Scamadviser" className="h-8 object-contain" />
            </div>
          </div>

        </div>
      </div>

      {/* ── Barra Inferior: Pagos + Copyright ── */}
      <div className="bg-[#0B1317] py-10 px-6 sm:px-10 md:px-16">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">

          {/* Métodos de Pago — blancos puros */}
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4">
            <img src="/footer/visa.webp"        alt="Visa"             className="h-14 object-contain brightness-0 invert" />
            <img src="/footer/mastercard.webp"  alt="Mastercard"       className="h-14 object-contain brightness-0 invert" />
            <img src="/footer/amex.webp"        alt="American Express" className="h-14 object-contain brightness-0 invert" />
            <img src="/footer/discover.webp"    alt="Discover"         className="h-14 object-contain brightness-0 invert" />
            <img src="/footer/bancontact.webp"  alt="Bancontact"       className="h-14 object-contain brightness-0 invert" />
            <img src="/footer/ideal-card.webp"  alt="iDEAL"            className="h-14 object-contain brightness-0 invert" />
            <img src="/footer/apple-pay.webp"   alt="Apple Pay"        className="h-14 object-contain brightness-0 invert" />
            <img src="/footer/google-pay.webp"  alt="Google Pay"       className="h-14 object-contain brightness-0 invert" />
            <span className="text-sm font-light text-gray-500">+50 more</span>
          </div>



          {/* Copyright + Links legales */}
          <div className="flex flex-col items-center gap-1 text-center">
            <p className="text-[11px] text-gray-600 font-light leading-relaxed">
              Todos los derechos de autor, marcas comerciales y marcas de servicio pertenecen a los propietarios correspondientes.
            </p>
            <p className="text-[11px] text-gray-600 font-light">
              Copyright © {new Date().getFullYear()} Gamna. Todos los derechos.
            </p>
            <div className="flex flex-wrap justify-center gap-x-2 gap-y-1 mt-1">
              <Link
                href="/terminos"
                className="text-[10px] uppercase tracking-widest font-semibold text-gray-500 hover:text-white transition-colors duration-200"
              >
                {t('terminosCondiciones')}
              </Link>
              <span className="text-[10px] text-gray-700">y</span>
              <Link
                href="/privacidad"
                className="text-[10px] uppercase tracking-widest font-semibold text-gray-500 hover:text-white transition-colors duration-200"
              >
                {t('politicaPrivacidad')}
              </Link>
            </div>
          </div>

        </div>
      </div>

    </footer>
  );
}
