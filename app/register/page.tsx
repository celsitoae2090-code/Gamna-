'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage, countriesList } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';

const authTranslations: Record<string, Record<string, string>> = {
  es: {
    bienvenido: "¡Bienvenido!",
    creaTuCuenta: "Crea tu cuenta,",
    empiezaADisfrutar: "empieza a disfrutar.",
    crearUnaCuenta: "Crear una cuenta",
    oConCorreo: "O con tu correo electrónico",
    nombreCompleto: "Nombre completo",
    correoElectronico: "Correo electrónico",
    contrasena: "Contraseña",
    confirmarContrasena: "Confirmar contraseña",
    registrarse: "Registrarse",
    yaTengoUsuario: "Ya tengo usuario",
    alContinuar: "Al continuar, aceptas nuestros",
    terminosCondiciones: "Términos y condiciones",
    yConfirmas: "y confirmas que has leído nuestra",
    politicaPrivacidad: "Política de privacidad",
    seleccionaPais: "Selecciona tu país / Select your country",
  },
  en: {
    bienvenido: "Welcome!",
    creaTuCuenta: "Create your account,",
    empiezaADisfrutar: "start enjoying.",
    crearUnaCuenta: "Create an account",
    oConCorreo: "Or with your email",
    nombreCompleto: "Full name",
    correoElectronico: "Email address",
    contrasena: "Password",
    confirmarContrasena: "Confirm password",
    registrarse: "Register",
    yaTengoUsuario: "I already have an account",
    alContinuar: "By continuing, you agree to our",
    terminosCondiciones: "Terms and conditions",
    yConfirmas: "and confirm that you have read our",
    politicaPrivacidad: "Privacy policy",
    seleccionaPais: "Select your country",
  },
  pt: {
    bienvenido: "Bem-vindo!",
    creaTuCuenta: "Crie sua conta,",
    empiezaADisfrutar: "comece a desfrutar.",
    crearUnaCuenta: "Criar uma conta",
    oConCorreo: "Ou com seu e-mail",
    nombreCompleto: "Nome completo",
    correoElectronico: "E-mail",
    contrasena: "Senha",
    confirmarContrasena: "Confirmar senha",
    registrarse: "Cadastrar",
    yaTengoUsuario: "Já tenho usuário",
    alContinuar: "Ao continuar, você aceita nossos",
    terminosCondiciones: "Termos e condições",
    yConfirmas: "e confirma que leu nossa",
    politicaPrivacidad: "Política de privacidade",
    seleccionaPais: "Selecione seu país",
  },
  fr: {
    bienvenido: "Bienvenue !",
    creaTuCuenta: "Créez votre compte,",
    empiezaADisfrutar: "commencez à profiter.",
    crearUnaCuenta: "Créer un compte",
    oConCorreo: "Ou avec votre e-mail",
    nombreCompleto: "Nom complet",
    correoElectronico: "Adresse e-mail",
    contrasena: "Mot de passe",
    confirmarContrasena: "Confirmer le mot de passe",
    registrarse: "S'inscrire",
    yaTengoUsuario: "J'ai déjà un compte",
    alContinuar: "En continuant, vous acceptez nos",
    terminosCondiciones: "Conditions générales",
    yConfirmas: "et confirmez que vous avez lu notre",
    politicaPrivacidad: "Politique de confidentialité",
    seleccionaPais: "Sélectionnez votre pays",
  },
  it: {
    bienvenido: "Benvenuto!",
    creaTuCuenta: "Crea il tuo account,",
    empiezaADisfrutar: "inizia a divertirti.",
    crearUnaCuenta: "Crea un account",
    oConCorreo: "O con la tua email",
    nombreCompleto: "Nome completo",
    correoElectronico: "Indirizzo e-mail",
    contrasena: "Password",
    confirmarContrasena: "Conferma password",
    registrarse: "Registrati",
    yaTengoUsuario: "Ho già un account",
    alContinuar: "Continuando, accetti i nostri",
    terminosCondiciones: "Termini e condizioni",
    yConfirmas: "e confermi di aver letto la nostra",
    politicaPrivacidad: "Informativa sulla privacy",
    seleccionaPais: "Seleziona il tuo paese",
  },
  de: {
    bienvenido: "Willkommen!",
    creaTuCuenta: "Erstelle dein Konto,",
    empiezaADisfrutar: "beginne zu genießen.",
    crearUnaCuenta: "Konto erstellen",
    oConCorreo: "Oder mit Ihrer E-Mail",
    nombreCompleto: "Vollständiger Name",
    correoElectronico: "E-Mail-Adresse",
    contrasena: "Passwort",
    confirmarContrasena: "Passwort bestätigen",
    registrarse: "Registrieren",
    yaTengoUsuario: "Ich habe bereits ein Konto",
    alContinuar: "Mit dem Fortfahren akzeptieren Sie unsere",
    terminosCondiciones: "Allgemeine Geschäftsbedingungen",
    yConfirmas: "und bestätigen, dass Sie unsere gelesen haben",
    politicaPrivacidad: "Datenschutzerklärung",
    seleccionaPais: "Wählen Sie Ihr Land",
  },
};

export default function Register() {
  const router = useRouter();
  const { language, countryCode, setCountry } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError(language === 'es' ? 'Las contraseñas no coinciden' : 'Passwords do not match');
      return;
    }
    // For demo registration, direct to login page
    router.push('/login');
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const languageNames: Record<string, string> = {
    es: 'Español',
    en: 'English',
    pt: 'Português',
    fr: 'Français',
    it: 'Italiano',
    de: 'Deutsch',
  };
  const currentLanguageName = languageNames[language] || 'Español';
  const activeLanguage = authTranslations[language] || authTranslations.es;

  return (
    <div className="w-full min-h-screen flex flex-col bg-[#dd523f] selection:bg-black selection:text-white relative">
      {/* Dynamic override to ensure body is fully red and there is no white space at the bottom */}
      <style dangerouslySetInnerHTML={{__html: `
        body {
          background-color: #dd523f !important;
        }
      `}} />

      {/* Logo oficial de Gamna posicionado en la misma posición exacta que en la cabecera de la página principal */}
      <div className="absolute top-0 left-0 w-full py-3.5 px-4 sm:px-8 md:px-12 z-10 pointer-events-none">
        <div className="max-w-7xl mx-auto w-full flex justify-start items-center">
          <a href="/" className="flex items-center select-none cursor-pointer pointer-events-auto">
            <svg className="h-[32px] sm:h-[36px] md:h-[42px] w-auto select-none" viewBox="0 0 29700 10000" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g id="Capa_x0020_1">
                <g id="_1592296681072">
                  <path fill="#ffffff" d="M13241.34 4297.27c-44.91,-305.46 -115.78,-591.12 -449.3,-684.7 -299.36,-83.99 -698.43,-2.71 -778.37,339.76 -43.88,187.95 97.33,1638.85 84.16,2157.84 -9.07,357.52 -41.97,712.61 -61.44,1069.31 -16.26,297.85 -56.53,728.44 217.66,932.55 218.12,162.36 694.47,142.95 917.34,-5.32 273.62,-182.03 218.91,-665.41 202.96,-947.79 -29.91,-529.42 -141.64,-1652.72 100.58,-2103.08 162.09,-301.37 383.28,-449.45 737.44,-417.49 360.11,32.51 482.5,292.19 547.81,611.75 267.31,1308.06 -402.92,2753.62 408.91,2943.66 267.58,62.64 709.56,43.89 846.52,-240.46 127.35,-264.4 61.62,-751.18 45.86,-1049.05 -20.01,-378.18 -31.24,-752.3 -26.28,-1131.15 4.47,-340.9 27.56,-611.4 248.16,-886.27 199.07,-248.05 575.4,-337.44 858.59,-193.56 652.66,331.59 228.46,2383.21 318.73,2995.56 55.2,374.49 248.6,510.61 616.76,533.06 972.7,59.32 746.99,-828.15 700.51,-1473.42 -47.43,-658.41 15.25,-1683.98 -124.57,-2183.42 -305.38,-1090.69 -1460.95,-1232.33 -2233.74,-821.24 -274.48,146.01 -397.07,347.06 -596.76,565.35 -156.39,-535.24 -737.31,-777.18 -1272.81,-770.25 -913.62,11.82 -1153.54,639.22 -1308.72,758.36z"/>
                  <path fill="#ffffff" d="M4409.37 1697.23c-1445.02,123.71 -2355.86,903.96 -2714.16,2307.71 -167.32,655.52 -134.13,1582.93 73.61,2228.16 197.37,613.09 498.44,1104.21 1006.11,1510.08 1089.66,871.18 4468.94,1175.25 4206.64,-2175.7 -66.98,-855.67 -798.27,-1027.91 -1524.76,-989.4 -279.68,14.82 -724.59,86.82 -883.39,351.72 -207.74,346.54 39.55,681 394.07,747.73 320.17,60.27 815.89,-71.22 883.19,377.34 44.4,295.98 -166.32,670.08 -390.31,854.89 -531.25,438.31 -1352.06,30.81 -1850.45,-106.18 -990.98,-821.16 -1015.92,-3984.37 945.4,-3991.74 379.35,-1.42 630.15,142.27 951.18,313.4 931.59,496.61 1437.93,-434.8 892.91,-935.72 -458.04,-420.99 -1395.12,-543.21 -1990.04,-492.29z"/>
                  <path fill="#ffffff" d="M26449.67 6285.58c34.35,420.01 -26.96,732.27 -391.4,955.06 -287.84,175.98 -815.15,218.29 -1035.94,-72.12 -236.08,-310.52 -112.51,-734.61 241.55,-890.44 323.42,-142.35 851.71,-110 1185.79,7.5zm9.52 -752.48c-667.28,-124.53 -1282.9,-251.35 -1990.37,96.59 -1204.76,592.5 -1050.27,2430.92 456.95,2665.45 572.14,89.02 1133.72,-56.95 1523.22,-496.01 48.22,-54.36 81.32,-124.98 135.12,-174.66 140.66,227.15 128.08,426.4 424.72,576.66 489.68,248.05 1291.53,-87.87 1060.82,-766.95 -96.15,-283 -330.76,-176.57 -349.87,-652.39 -42.64,-1062.06 289.86,-2593.76 -972.64,-3078.63 -1123.19,-431.37 -3088.83,58.7 -2717.67,913.91 121.24,279.36 410.51,352.54 688.89,275.8 240.94,-66.43 372.33,-245.55 698.79,-307 256.23,-48.22 606.57,-38.12 821.24,129.29 216.47,168.8 218.78,574.34 220.8,817.94z"/>
                  <path fill="#ffffff" d="M10082.87 6283.1c31.17,430.63 -19.14,730.75 -398.25,955.21 -292.4,173.12 -814.41,218.94 -1031.32,-72.16 -345.57,-463.8 11.44,-1264.74 1429.57,-883.05zm0.05 -747.55c-646.09,-175.15 -1353.15,-207.4 -1970.56,87.7 -1205.51,576.22 -1074.33,2437.11 440.99,2669.64 332.44,51.02 712.44,21.57 1021.87,-115.82 447.1,-198.52 478.09,-404.63 637.8,-554.77 142.87,238.23 108.22,440.43 422.3,581.15 236.6,106.01 606.82,92.06 830.36,-44.25 231.16,-140.97 319.42,-471.26 231.41,-723.72 -106.85,-306.53 -333.46,-133.86 -353.29,-674.65 -39.46,-1076.18 275.26,-2563.96 -983.09,-3063.47 -1039.43,-412.62 -3070.27,30.55 -2706.76,924.28 112.17,275.82 426.97,345.14 691.55,270.2 252.91,-71.63 372.06,-240.72 719.37,-306.88 712.6,-135.74 1114.78,226.28 1018.05,950.59z"/>
                  <path fill="#ffffff" d="M20411.56 4266.91c-74.5,-72.4 -53.78,-370.74 -256.22,-543.99 -178.37,-152.66 -467.55,-176.65 -684.27,-103 -500.54,170.11 -308.72,855.84 -272.87,1264.89 48.21,550 63.89,1046.8 33.78,1599.1 -20.3,372.27 -150.41,1209.37 54.6,1504.54 229.91,331 975.22,355.45 1161.2,-38.54 261.75,-554.51 -270.96,-2367.53 256.74,-3013.72 280.88,-343.94 869.94,-439.59 1167.75,-78.52 260.06,315.3 191.4,1062.94 191.4,1461.81 -0.01,360.12 -74.42,1316.57 46.05,1592.35 180.93,414.22 941.14,401.54 1164.35,117.89 225.88,-287.02 89.86,-1104.2 67.42,-1474.27 -51.82,-854.35 189.2,-2182.36 -611.06,-2744.54 -365.39,-256.69 -918.95,-331.74 -1348.24,-229.18 -667.04,159.36 -885.8,649.8 -970.63,685.18z"/>
                </g>
              </g>
            </svg>
          </a>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="flex-1 flex items-center justify-center py-20 px-6">
        <div className="w-full max-w-5xl flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">

          {/* Lado izquierdo: Texto con la misma tipografía exacta de la página de inicio */}
          <div className="flex-1 text-white text-left max-w-xl">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tighter leading-tight sm:leading-none">
              {activeLanguage.bienvenido} <br className="hidden sm:inline" />
              <span className="text-white/70">{activeLanguage.creaTuCuenta}<br />{activeLanguage.empiezaADisfrutar}</span>
            </h1>
          </div>

          {/* Cuadro blanco */}
          <div className="w-full max-w-[360px] bg-white p-6 md:p-8 rounded-[32px] border border-gray-100/50 shadow-2xl shadow-black/5 flex-shrink-0">
            <h2 className="text-[22px] font-bold tracking-tight text-black text-center mb-6">
              {activeLanguage.crearUnaCuenta}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#f6f6f6] text-black text-sm rounded-2xl py-4 pl-5 pr-12 focus:outline-none focus:ring-2 focus:ring-[#dd523f]/20 placeholder-gray-400 font-medium transition-all"
                  placeholder={activeLanguage.nombreCompleto}
                  required
                />
                <div className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle cx="12" cy="8" r="4" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M20 21a8 8 0 1 0-16 0" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </div>
              </div>

              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#f6f6f6] text-black text-sm rounded-2xl py-4 pl-5 pr-12 focus:outline-none focus:ring-2 focus:ring-[#dd523f]/20 placeholder-gray-400 font-medium transition-all"
                  placeholder={activeLanguage.correoElectronico}
                  required
                />
                <div className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <rect x="2" y="4" width="20" height="16" rx="3" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="m2 7 8.913 5.37a2 2 0 0 0 2.174 0L22 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#f6f6f6] text-black text-sm rounded-2xl py-4 pl-5 pr-12 focus:outline-none focus:ring-2 focus:ring-[#dd523f]/20 placeholder-gray-400 font-medium transition-all"
                  placeholder={activeLanguage.contrasena}
                  required
                />
                <div className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <rect x="3" y="11" width="18" height="11" rx="3" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="12" cy="16.5" r="1.5" fill="currentColor" />
                  </svg>
                </div>
              </div>

              <div className="relative">
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-[#f6f6f6] text-black text-sm rounded-2xl py-4 pl-5 pr-12 focus:outline-none focus:ring-2 focus:ring-[#dd523f]/20 placeholder-gray-400 font-medium transition-all"
                  placeholder={activeLanguage.confirmarContrasena}
                  required
                />
                <div className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <rect x="3" y="11" width="18" height="11" rx="3" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    <circle cx="12" cy="16.5" r="1.5" fill="currentColor" />
                  </svg>
                </div>
              </div>

              {error && (
                <p className="text-xs font-semibold text-[#dd523f] text-center pt-2">{error}</p>
              )}

              <button
                type="submit"
                className="w-full bg-black hover:bg-black/90 text-white font-semibold py-4 rounded-full text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer mt-8 shadow-md"
              >
                {activeLanguage.registrarse}
              </button>
            </form>

            <div className="mt-6 text-center">
              <a href="/login" className="text-xs font-bold text-gray-500 hover:text-black transition-colors duration-300 hover:underline underline-offset-4">
                {activeLanguage.yaTengoUsuario}
              </a>
            </div>

            {/* Separator */}
            <div className="flex items-center my-6 select-none">
              <div className="flex-1 border-t border-gray-100"></div>
              <span className="px-3.5 text-[10px] text-gray-400 uppercase tracking-widest font-semibold text-center leading-none">O</span>
              <div className="flex-1 border-t border-gray-100"></div>
            </div>

            {/* Social Button: Google colored icon placed at the bottom below "Ya tengo usuario" */}
            <div className="flex items-center justify-center mb-2">
              <button type="button" className="w-12 h-12 flex items-center justify-center border border-gray-200/80 rounded-2xl hover:bg-gray-50 hover:border-gray-300 transition-all duration-300 shadow-sm shadow-black/5">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </button>
            </div>

            {/* Legal terms inside the card */}
            <p className="text-[10px] text-gray-400 text-center leading-normal mt-6 border-t border-gray-50 pt-4">
              {activeLanguage.alContinuar}{' '}
              <a href="/terminos" className="font-bold text-gray-600 hover:underline">
                {activeLanguage.terminosCondiciones}
              </a>{' '}
              {activeLanguage.yConfirmas}{' '}
              <a href="/privacidad" className="font-bold text-gray-600 hover:underline">
                {activeLanguage.politicaPrivacidad}
              </a>.
            </p>
          </div>
        </div>
      </div>

      {/* Barra inferior: Diseño de franja blanca con bordes ovalados flotante para máxima visibilidad */}
      <div className="py-8 px-6 flex justify-center w-full mt-auto">
        <div className="bg-white/95 backdrop-blur px-8 py-3.5 rounded-[20px] sm:rounded-full flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-gray-500 text-[11px] font-medium shadow-lg shadow-black/5 select-none border border-white/20 max-w-4xl relative">
          
          {/* Selector de País Interactivo (Abre hacia arriba) */}
          <div className="relative" ref={langDropdownRef}>
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-1.5 text-black hover:opacity-80 transition-opacity font-semibold cursor-pointer py-1 px-2 rounded-xl"
            >
              {/* Icono de mundo perfecto, robusto y estandarizado con un tamaño controlado de 18px */}
              <svg className="text-black shrink-0" style={{ width: '18px', height: '18px' }} fill="none" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.8" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{currentLanguageName}</span>
              {/* Triángulo negro sólido */}
              <span className="text-[8px] text-black select-none">▼</span>
            </button>

            {/* Menú Desplegable que abre hacia arriba únicamente con nombres de países (Sin banderas) */}
            {isLangOpen && (
              <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-[280px] sm:w-[480px] md:w-[620px] bg-white border border-gray-200 rounded-2xl z-50 py-1 overflow-hidden shadow-2xl">
                <div className="text-[9px] text-gray-400 font-extrabold tracking-wider px-4 py-2.5 uppercase border-b border-gray-100 bg-gray-50 text-center sm:text-left">
                  {activeLanguage.seleccionaPais}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 max-h-[250px] overflow-y-auto p-2 gap-0.5">
                  {countriesList.map((country) => (
                    <button
                      key={country.code}
                      type="button"
                      onClick={() => {
                        setCountry(country.code);
                        setIsLangOpen(false);
                      }}
                      className={`flex items-center justify-between px-3 py-2 text-[11px] font-medium tracking-tight text-left transition-colors cursor-pointer rounded-xl ${
                        countryCode === country.code 
                          ? 'bg-gray-100 text-black font-semibold' 
                          : 'text-gray-600 hover:bg-gray-50 hover:text-black'
                      }`}
                    >
                      <span className="truncate">{country.name}</span>
                      {countryCode === country.code && (
                        <span className="w-1.5 h-1.5 bg-black rounded-full shrink-0"></span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a href="/terminos" className="hover:text-black transition-colors">{activeLanguage.terminosCondiciones}</a>
          <a href="/privacidad" className="hover:text-black transition-colors">{activeLanguage.politicaPrivacidad}</a>
          <span className="text-gray-400">Copyright © 2026 Gamna. All Rights Reserved.</span>
        </div>
      </div>

    </div>
  );
}
