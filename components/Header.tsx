'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage, countriesList } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import Link from 'next/link';

export default function Header() {
  const { countryCode, setCountry, t } = useLanguage();
  const { isLoggedIn, username, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isOpenMobileMenu, setIsOpenMobileMenu] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const activeCountry = countriesList.find(c => c.code === countryCode) || countriesList[2]; // Fallback to Mexico
  const isAuthPage = pathname === '/login' || pathname === '/register';

  return (
    <header className={`sticky top-0 z-50 py-3.5 px-4 sm:px-8 md:px-12 transition-all duration-300 relative ${
      isAuthPage ? 'bg-white border-b border-gray-100 shadow-sm' : 'bg-[#dd523f] border-b border-white/5'
    }`}>
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center gap-4">
        <Link href="/" className="flex items-center select-none cursor-pointer">
          <svg 
            className="h-[32px] sm:h-[36px] md:h-[42px] w-auto select-none" 
            viewBox="0 0 29700 10000" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <g id="Capa_x0020_1">
              <g id="_1592296681072">
                <path fill={isAuthPage ? '#000000' : '#ffffff'} d="M13241.34 4297.27c-44.91,-305.46 -115.78,-591.12 -449.3,-684.7 -299.36,-83.99 -698.43,-2.71 -778.37,339.76 -43.88,187.95 97.33,1638.85 84.16,2157.84 -9.07,357.52 -41.97,712.61 -61.44,1069.31 -16.26,297.85 -56.53,728.44 217.66,932.55 218.12,162.36 694.47,142.95 917.34,-5.32 273.62,-182.03 218.91,-665.41 202.96,-947.79 -29.91,-529.42 -141.64,-1652.72 100.58,-2103.08 162.09,-301.37 383.28,-449.45 737.44,-417.49 360.11,32.51 482.5,292.19 547.81,611.75 267.31,1308.06 -402.92,2753.62 408.91,2943.66 267.58,62.64 709.56,43.89 846.52,-240.46 127.35,-264.4 61.62,-751.18 45.86,-1049.05 -20.01,-378.18 -31.24,-752.3 -26.28,-1131.15 4.47,-340.9 27.56,-611.4 248.16,-886.27 199.07,-248.05 575.4,-337.44 858.59,-193.56 652.66,331.59 228.46,2383.21 318.73,2995.56 55.2,374.49 248.6,510.61 616.76,533.06 972.7,59.32 746.99,-828.15 700.51,-1473.42 -47.43,-658.41 15.25,-1683.98 -124.57,-2183.42 -305.38,-1090.69 -1460.95,-1232.33 -2233.74,-821.24 -274.48,146.01 -397.07,347.06 -596.76,565.35 -156.39,-535.24 -737.31,-777.18 -1272.81,-770.25 -913.62,11.82 -1153.54,639.22 -1308.72,758.36z"/>
                <path fill={isAuthPage ? '#000000' : '#ffffff'} d="M4409.37 1697.23c-1445.02,123.71 -2355.86,903.96 -2714.16,2307.71 -167.32,655.52 -134.13,1582.93 73.61,2228.16 197.37,613.09 498.44,1104.21 1006.11,1510.08 1089.66,871.18 4468.94,1175.25 4206.64,-2175.7 -66.98,-855.67 -798.27,-1027.91 -1524.76,-989.4 -279.68,14.82 -724.59,86.82 -883.39,351.72 -207.74,346.54 39.55,681 394.07,747.73 320.17,60.27 815.89,-71.22 883.19,377.34 44.4,295.98 -166.32,670.08 -390.31,854.89 -531.25,438.31 -1352.06,30.81 -1850.45,-106.18 -990.98,-821.16 -1015.92,-3984.37 945.4,-3991.74 379.35,-1.42 630.15,142.27 951.18,313.4 931.59,496.61 1437.93,-434.8 892.91,-935.72 -458.04,-420.99 -1395.12,-543.21 -1990.04,-492.29z"/>
                <path fill={isAuthPage ? '#000000' : '#ffffff'} d="M26449.67 6285.58c34.35,420.01 -26.96,732.27 -391.4,955.06 -287.84,175.98 -815.15,218.29 -1035.94,-72.12 -236.08,-310.52 -112.51,-734.61 241.55,-890.44 323.42,-142.35 851.71,-110 1185.79,7.5zm9.52 -752.48c-667.28,-124.53 -1282.9,-251.35 -1990.37,96.59 -1204.76,592.5 -1050.27,2430.92 456.95,2665.45 572.14,89.02 1133.72,-56.95 1523.22,-496.01 48.22,-54.36 81.32,-124.98 135.12,-174.66 140.66,227.15 128.08,426.4 424.72,576.66 489.68,248.05 1291.53,-87.87 1060.82,-766.95 -96.15,-283 -330.76,-176.57 -349.87,-652.39 -42.64,-1062.06 289.86,-2593.76 -972.64,-3078.63 -1123.19,-431.37 -3088.83,58.7 -2717.67,913.91 121.24,279.36 410.51,352.54 688.89,275.8 240.94,-66.43 372.33,-245.55 698.79,-307 256.23,-48.22 606.57,-38.12 821.24,129.29 216.47,168.8 218.78,574.34 220.8,817.94z"/>
                <path fill={isAuthPage ? '#000000' : '#ffffff'} d="M10082.87 6283.1c31.17,430.63 -19.14,730.75 -398.25,955.21 -292.4,173.12 -814.41,218.94 -1031.32,-72.16 -345.57,-463.8 11.44,-1264.74 1429.57,-883.05zm0.05 -747.55c-646.09,-175.15 -1353.15,-207.4 -1970.56,87.7 -1205.51,576.22 -1074.33,2437.11 440.99,2669.64 332.44,51.02 712.44,21.57 1021.87,-115.82 447.1,-198.52 478.09,-404.63 637.8,-554.77 142.87,238.23 108.22,440.43 422.3,581.15 236.6,106.01 606.82,92.06 830.36,-44.25 231.16,-140.97 319.42,-471.26 231.41,-723.72 -106.85,-306.53 -333.46,-133.86 -353.29,-674.65 -39.46,-1076.18 275.26,-2563.96 -983.09,-3063.47 -1039.43,-412.62 -3070.27,30.55 -2706.76,924.28 112.17,275.82 426.97,345.14 691.55,270.2 252.91,-71.63 372.06,-240.72 719.37,-306.88 712.6,-135.74 1114.78,226.28 1018.05,950.59z"/>
                <path fill={isAuthPage ? '#000000' : '#ffffff'} d="M20411.56 4266.91c-74.5,-72.4 -53.78,-370.74 -256.22,-543.99 -178.37,-152.66 -467.55,-176.65 -684.27,-103 -500.54,170.11 -308.72,855.84 -272.87,1264.89 48.21,550 63.89,1046.8 33.78,1599.1 -20.3,372.27 -150.41,1209.37 54.6,1504.54 229.91,331 975.22,355.45 1161.2,-38.54 261.75,-554.51 -270.96,-2367.53 256.74,-3013.72 280.88,-343.94 869.94,-439.59 1167.75,-78.52 260.06,315.3 191.4,1062.94 191.4,1461.81 -0.01,360.12 -74.42,1316.57 46.05,1592.35 180.93,414.22 941.14,401.54 1164.35,117.89 225.88,-287.02 89.86,-1104.2 67.42,-1474.27 -51.82,-854.35 189.2,-2182.36 -611.06,-2744.54 -365.39,-256.69 -918.95,-331.74 -1348.24,-229.18 -667.04,159.36 -885.8,649.8 -970.63,685.18z"/>
              </g>
            </g>
          </svg>
        </Link>
        
        {/* Navegación en Escritorio (Heredada y Optimizada) */}
        <nav className={`hidden lg:flex items-center gap-6 text-[14px] font-normal uppercase tracking-wider transition-colors shrink-0 ${
          isAuthPage ? 'text-black/80' : 'text-white'
        }`}>
          <Link 
            href="/" 
            className={`transition-all duration-300 ${
              isAuthPage ? 'hover:text-black' : 'hover:opacity-85'
            }`}
          >
            {t('inicio')}
          </Link>
          <Link 
            href="/soporte" 
            className={`transition-all duration-300 ${
              isAuthPage ? 'hover:text-black' : 'hover:opacity-85'
            }`}
          >
            {t('soporte')}
          </Link>
          <Link 
            href="/suscripcion" 
            className={`transition-all duration-300 ${
              isAuthPage ? 'hover:text-black' : 'hover:opacity-85'
            }`}
          >
            {t('suscripcion')}
          </Link>
          
          {/* Buscador Gamna */}
          <div className={`flex items-center gap-2.5 rounded-full px-5 py-2 transition-all shrink-0 ${
            isAuthPage ? 'bg-black/5 hover:bg-black/10 text-black' : 'bg-white/20 hover:bg-white/30 text-white'
          }`}>
            <svg className="w-4 h-4 opacity-80 shrink-0" fill="none" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.8" />
              <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <input 
              type="text" 
              placeholder={t('buscarGamna')} 
              className={`bg-transparent border-none outline-none w-28 xl:w-36 text-[12px] font-normal uppercase tracking-wider focus:w-32 xl:focus:w-40 transition-all duration-300 ${
                isAuthPage ? 'placeholder-black/30 text-black/80' : 'placeholder-white/50 text-white'
              }`}
            />
          </div>

          {/* Selector de Idioma: Solo Bandera con Borde Blanco e Icono Chevron */}
          <div className="relative shrink-0" ref={dropdownRef}>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className={`flex items-center gap-2 transition-all duration-300 cursor-pointer select-none py-1.5 px-4 rounded-full border ${
                isAuthPage ? 'border-black/20 text-black hover:bg-black/5' : 'border-white/40 text-white hover:bg-white/10'
              }`}
            >
              <svg className="w-[18px] h-[18px] shrink-0" fill="none" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.8" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 12h20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span className="text-[14px] font-medium tracking-wide">
                {activeCountry.lang === 'en' ? 'English' : 
                 activeCountry.lang === 'pt' ? 'Português' : 
                 activeCountry.lang === 'fr' ? 'Français' : 
                 activeCountry.lang === 'it' ? 'Italiano' : 
                 activeCountry.lang === 'de' ? 'Deutsch' : 'Español'}
              </span>
            </button>
 
            {/* Menú Desplegable Flat en 3 columnas sin sombras ni cuadros raros */}
            {isOpen && (
              <div className="absolute right-0 mt-3 w-[280px] sm:w-[480px] md:w-[620px] bg-white border border-gray-200 rounded-sm z-50 py-1 overflow-hidden shadow-lg">
                <div className="text-[9px] text-gray-400 font-extrabold tracking-wider px-4 py-2.5 uppercase border-b border-gray-100 bg-gray-50">
                  Selecciona tu país / Select your country
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 max-h-[350px] overflow-y-auto p-2 gap-0.5">
                  {countriesList.map((country) => (
                    <button
                      key={country.code}
                      onClick={() => {
                        setCountry(country.code);
                        setIsOpen(false);
                      }}
                      className={`flex items-center justify-between px-3 py-2 text-[11px] font-medium tracking-tight text-left transition-colors cursor-pointer rounded-sm ${
                        countryCode === country.code 
                          ? 'bg-gray-100 text-black font-semibold' 
                          : 'text-gray-600 hover:bg-gray-50 hover:text-black'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <img 
                          src={`https://flagcdn.com/w40/${country.flagCode}.png`} 
                          alt={country.name} 
                          className="w-5 h-3.5 object-cover rounded-sm border border-gray-200 shrink-0"
                        />
                        <span className="truncate max-w-[120px]">{country.name}</span>
                      </div>
                      {countryCode === country.code && (
                        <span className="w-1.5 h-1.5 bg-black rounded-full shrink-0"></span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Perfil - Iniciar sesión / Registrarse */}
          {isLoggedIn ? (
            <div className="flex items-center gap-5 shrink-0 relative" ref={userMenuRef}>
              {/* Icono de Mensaje / Chat Premium (Como la imagen) */}
              <button 
                type="button"
                className={`relative group transition-all duration-300 cursor-pointer p-1.5 rounded-full flex items-center justify-center ${
                  isAuthPage ? 'hover:bg-gray-100' : 'hover:bg-white/10'
                }`}
                aria-label="Mensajes"
              >
                <div className={`relative transition-colors duration-300 ${
                  isAuthPage ? 'text-gray-700 group-hover:text-black' : 'text-white/90 group-hover:text-white'
                }`}>
                  <svg className="w-[22px] h-[22px]" fill="none" viewBox="0 0 24 24">
                    <rect x="2" y="4" width="20" height="16" rx="3" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="m2 7 8.913 5.37a2 2 0 0 0 2.174 0L22 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </button>

              {/* Icono de Usuario (Diseño Personalizado) */}
              <button
                type="button"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className={`relative w-[38px] h-[38px] rounded-full bg-[#FAECE7] border-[1.5px] border-[#F5C4B3] text-[#712B13] flex items-center justify-center font-medium text-[14px] select-none cursor-pointer transition-colors duration-300 hover:border-[#dd523f]/50 hover:bg-[#F2DCD4] ${
                  isAuthPage ? 'shadow-sm' : 'shadow-md'
                }`}
                style={{ fontFamily: "'Segoe UI', system-ui, sans-serif" }}
              >
                {username ? username.substring(0, 2).toUpperCase() : 'DP'}
              </button>

              {/* Menú Desplegable de Usuario Profesional */}
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-5 w-[280px] sm:w-[300px] bg-white border border-gray-200/80 rounded-lg z-50 pt-5 pb-3 shadow-xl shadow-black/10 top-full flex flex-col text-left transition-all duration-300 transform scale-100 origin-top-right">
                  
                  {/* Cabecera: Email y enlace de información personal */}
                  <Link href="#perfil" className="px-5 pb-4 flex items-center justify-between cursor-pointer group hover:opacity-85 transition-opacity">
                    <div className="flex flex-col truncate pr-2">
                      <span className="text-[14px] font-bold text-gray-900 tracking-tight truncate leading-tight">
                        {username === 'user' ? 'juandevillar80@gmail.com' : username}
                      </span>
                      <span className="text-[11px] font-medium text-gray-500 mt-0.5">
                        Información personal
                      </span>
                    </div>
                    <svg className="w-3.5 h-3.5 text-gray-400 shrink-0 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m10 7 5 5-5 5" />
                    </svg>
                  </Link>

                  {/* Divisor */}
                  <div className="border-t border-gray-100 w-full mb-1.5"></div>

                  {/* Lista de Enlaces con estructura premium */}
                  <div className="flex flex-col px-2 gap-1.5 text-gray-700 font-medium overflow-y-auto max-h-[380px]">
                    
                    {/* Mi Suscripción */}
                    <Link href="/suscripcion" className="flex items-center justify-between px-3 py-3 rounded-lg hover:bg-[#FAECE7]/50 text-left w-full transition-all duration-300 cursor-pointer group">
                      <div className="flex items-center gap-3.5">
                        <svg className="w-[18px] h-[18px] text-gray-500 shrink-0 group-hover:text-[#dd523f] transition-colors" fill="none" viewBox="0 0 24 24">
                          <rect x="2" y="5" width="20" height="14" rx="3" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.8" />
                          <path d="M2 10h20" stroke="currentColor" strokeWidth="1.8" />
                          <path d="M6 15h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                        </svg>
                        <span className="text-[13.5px] font-medium text-gray-700 group-hover:text-[#dd523f] transition-colors">Mi Suscripción</span>
                      </div>
                    </Link>

                    {/* Pedidos históricos */}
                    <Link href="/pedidos" className="flex items-center justify-between px-3 py-3 rounded-lg hover:bg-[#FAECE7]/50 text-left w-full transition-all duration-300 cursor-pointer group">
                      <div className="flex items-center gap-3.5">
                        <svg className="w-[18px] h-[18px] text-gray-500 shrink-0 group-hover:text-[#dd523f] transition-colors" fill="none" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="1.8" />
                          <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M7.5 3.5 5 1.5M16.5 3.5l2.5-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                        </svg>
                        <span className="text-[13.5px] font-medium text-gray-700 group-hover:text-[#dd523f] transition-colors">Pedidos históricos</span>
                      </div>
                    </Link>

                    {/* Soporte */}
                    <Link href="/soporte" className="flex items-center justify-between px-3 py-3 rounded-lg hover:bg-[#FAECE7]/50 text-left w-full transition-all duration-300 cursor-pointer group">
                      <div className="flex items-center gap-3.5">
                        <svg className="w-[18px] h-[18px] text-gray-500 shrink-0 group-hover:text-[#dd523f] transition-colors" fill="none" viewBox="0 0 24 24">
                          <path d="M3 18v-6a9 9 0 0 1 18 0v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                          <path d="M21 18a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3v5z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.8" />
                          <path d="M3 18a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3v5z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.8" />
                        </svg>
                        <span className="text-[13.5px] font-medium text-gray-700 group-hover:text-[#dd523f] transition-colors">Soporte técnico</span>
                      </div>
                    </Link>

                    {/* Centro de ayuda */}
                    <Link href="/centro-de-ayuda" className="flex items-center justify-between px-3 py-3 rounded-lg hover:bg-[#FAECE7]/50 text-left w-full transition-all duration-300 cursor-pointer group">
                      <div className="flex items-center gap-3.5">
                        <svg className="w-[18px] h-[18px] text-gray-500 shrink-0 group-hover:text-[#dd523f] transition-colors" fill="none" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="1.8" />
                          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                          <circle cx="12" cy="17" r="1" fill="currentColor" />
                        </svg>
                        <span className="text-[13.5px] font-medium text-gray-700 group-hover:text-[#dd523f] transition-colors">Centro de ayuda</span>
                      </div>
                    </Link>

                  </div>

                  {/* Divisor */}
                  <div className="border-t border-gray-100/70 w-full mt-2 mb-1.5"></div>

                  {/* Cerrar sesión */}
                  <div className="px-2">
                    <button
                      onClick={() => {
                        logout();
                        setIsUserMenuOpen(false);
                      }}
                      className="flex items-center gap-3.5 px-3 py-3 rounded-xl hover:bg-red-50 text-left w-full transition-colors cursor-pointer group"
                    >
                      <svg className="w-[18px] h-[18px] text-gray-800 group-hover:text-[#dd523f] shrink-0 opacity-90 transition-transform" fill="none" viewBox="0 0 24 24">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="m16 17 5-5-5-5M21 12H9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="text-[13px] font-extrabold text-gray-800 group-hover:text-[#dd523f]">Cerrar sesión</span>
                    </button>
                  </div>

                </div>
              )}
            </div>
          ) : (
            <Link 
              href="/login"
              className={`flex items-center gap-2 transition-all duration-300 cursor-pointer select-none text-[13px] font-normal uppercase shrink-0 ${
                isAuthPage ? 'text-black hover:text-black/80' : 'text-white hover:opacity-85'
              }`}
            >
              <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="4" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.8" />
                <path d="M20 21a8 8 0 1 0-16 0" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span className="tracking-wider">{t('iniciarSesionRegistrarse')}</span>
            </Link>
          )}
        </nav>

        {/* Botón de Menú Hamburguesa en Móvil */}
        <button 
          onClick={() => setIsOpenMobileMenu(!isOpenMobileMenu)}
          className={`lg:hidden flex items-center justify-center p-2 rounded-sm cursor-pointer transition-colors ${
            isAuthPage ? 'text-black hover:bg-black/5' : 'text-white hover:bg-white/10'
          }`}
        >
          {isOpenMobileMenu ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
              <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
              <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Cajón de Menú Móvil Desplegable */}
      {isOpenMobileMenu && (
        <div className={`absolute top-full left-0 w-full z-40 py-6 px-8 border-b lg:hidden flex flex-col gap-6 transition-all duration-300 ${
          isAuthPage ? 'bg-white border-gray-200 text-gray-800 shadow-lg' : 'bg-[#dd523f] border-white/5 text-white'
        }`}>
          {/* Buscador móvil */}
          <div className={`flex items-center gap-2 rounded-full px-4 py-2 transition-all text-xs ${
            isAuthPage ? 'bg-black/5 text-black' : 'bg-white/20 text-white'
          }`}>
            <svg className="w-4 h-4 opacity-80 shrink-0" fill="none" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.8" />
              <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <input 
              type="text" 
              placeholder={t('buscarGamna')} 
              className={`bg-transparent border-none outline-none w-full text-[12px] font-normal uppercase tracking-wider ${
                isAuthPage ? 'placeholder-black/30 text-black/80' : 'placeholder-white/50 text-white'
              }`}
            />
          </div>

          <div className="flex flex-col gap-4 text-[14px] font-normal uppercase tracking-widest">
            <Link 
              href="/" 
              onClick={() => setIsOpenMobileMenu(false)}
              className="py-2.5 border-b border-current/10 flex items-center justify-between"
            >
              <span>{t('inicio')}</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                <path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link 
              href="/soporte" 
              onClick={() => setIsOpenMobileMenu(false)}
              className="py-2.5 border-b border-current/10 flex items-center justify-between"
            >
              <span>{t('soporte')}</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                <path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link 
              href="/suscripcion" 
              onClick={() => setIsOpenMobileMenu(false)}
              className="py-2.5 border-b border-current/10 flex items-center justify-between"
            >
              <span>{t('suscripcion')}</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                <path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            {isLoggedIn ? (
              <button 
                onClick={() => {
                  logout();
                  setIsOpenMobileMenu(false);
                }}
                className="py-2.5 border-b border-current/10 flex items-center justify-between text-left w-full uppercase tracking-widest text-[14px] font-bold text-[#f06449] cursor-pointer bg-transparent border-none outline-none"
              >
                <span>Cerrar sesión ({username})</span>
                <svg className="w-4 h-4 text-[#f06449]" fill="none" viewBox="0 0 24 24">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="m16 17 5-5-5-5M21 12H9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            ) : (
              <Link 
                href="/login"
                onClick={() => setIsOpenMobileMenu(false)}
                className="py-2.5 border-b border-current/10 flex items-center justify-between"
              >
                <span>{t('iniciarSesionRegistrarse')}</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            )}
          </div>
          
          {/* Selector de Idioma en Menú Móvil */}
          <div className="flex flex-col gap-3">
            <span className="text-[9px] uppercase tracking-widest font-extrabold opacity-60">
              País Seleccionado / Country
            </span>
            <div className="flex items-center gap-2.5 pb-2 border-b border-current/10">
              <img 
                src={`https://flagcdn.com/w40/${activeCountry.flagCode}.png`} 
                alt={activeCountry.name} 
                className={`w-6 h-6 object-cover rounded-full shrink-0 shadow-sm ${
                  isAuthPage ? 'border-2 border-black/15' : 'border-2 border-white'
                }`}
              />
              <span className="text-[11px] font-medium opacity-80 uppercase tracking-wider">Activo</span>
            </div>
            
            {/* Grid de países en móvil (2 columnas para legibilidad) */}
            <div className="grid grid-cols-2 gap-2 max-h-[180px] overflow-y-auto pt-2 pr-1">
              {countriesList.map((country) => (
                <button
                  key={country.code}
                  onClick={() => {
                    setCountry(country.code);
                    setIsOpenMobileMenu(false);
                  }}
                  className={`flex items-center gap-2 p-2 rounded-sm text-[10px] font-medium tracking-tight text-left transition-colors cursor-pointer ${
                    countryCode === country.code 
                      ? 'bg-current/10 font-bold' 
                      : 'hover:bg-current/5 opacity-80'
                  }`}
                >
                  <img 
                    src={`https://flagcdn.com/w40/${country.flagCode}.png`} 
                    alt={country.name} 
                    className="w-4.5 h-3 object-cover rounded-sm border border-current/10 shrink-0"
                  />
                  <span className="truncate max-w-[80px]">{country.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
