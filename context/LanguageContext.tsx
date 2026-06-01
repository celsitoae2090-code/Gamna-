'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'es' | 'en' | 'pt' | 'fr' | 'it' | 'de';

export interface Country {
  code: string;
  name: string;
  flagCode: string; // Used for flagcdn.com (e.g. 'us', 'ar')
  lang: Language;
}

// 28 Países de América del Norte, Central y del Sur
export const countriesList: Country[] = [
  { code: 'CA', name: 'Canada', flagCode: 'ca', lang: 'en' },
  { code: 'US', name: 'Estados Unidos', flagCode: 'us', lang: 'en' },
  { code: 'MX', name: 'México', flagCode: 'mx', lang: 'es' },
  { code: 'GT', name: 'Guatemala', flagCode: 'gt', lang: 'es' },
  { code: 'BZ', name: 'Belice', flagCode: 'bz', lang: 'en' },
  { code: 'SV', name: 'El Salvador', flagCode: 'sv', lang: 'es' },
  { code: 'HN', name: 'Honduras', flagCode: 'hn', lang: 'es' },
  { code: 'NI', name: 'Nicaragua', flagCode: 'ni', lang: 'es' },
  { code: 'CR', name: 'Costa Rica', flagCode: 'cr', lang: 'es' },
  { code: 'PA', name: 'Panamá', flagCode: 'pa', lang: 'es' },
  { code: 'BS', name: 'Bahamas', flagCode: 'bs', lang: 'en' },
  { code: 'CU', name: 'Cuba', flagCode: 'cu', lang: 'es' },
  { code: 'JM', name: 'Jamaica', flagCode: 'jm', lang: 'en' },
  { code: 'HT', name: 'Haití', flagCode: 'ht', lang: 'fr' },
  { code: 'DO', name: 'República Dominicana', flagCode: 'do', lang: 'es' },
  { code: 'PR', name: 'Puerto Rico', flagCode: 'pr', lang: 'es' },
  { code: 'CO', name: 'Colombia', flagCode: 'co', lang: 'es' },
  { code: 'VE', name: 'Venezuela', flagCode: 've', lang: 'es' },
  { code: 'GY', name: 'Guyana', flagCode: 'gy', lang: 'en' },
  { code: 'SR', name: 'Surinam', flagCode: 'sr', lang: 'en' },
  { code: 'EC', name: 'Ecuador', flagCode: 'ec', lang: 'es' },
  { code: 'PE', name: 'Perú', flagCode: 'pe', lang: 'es' },
  { code: 'BR', name: 'Brasil', flagCode: 'br', lang: 'pt' },
  { code: 'BO', name: 'Bolivia', flagCode: 'bo', lang: 'es' },
  { code: 'PY', name: 'Paraguay', flagCode: 'py', lang: 'es' },
  { code: 'CL', name: 'Chile', flagCode: 'cl', lang: 'es' },
  { code: 'AR', name: 'Argentina', flagCode: 'ar', lang: 'es' },
  { code: 'UY', name: 'Uruguay', flagCode: 'uy', lang: 'es' },
];

interface LanguageContextProps {
  language: Language;
  countryCode: string;
  setCountry: (code: string) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  es: {
    // Header
    explorar: "Explorar",
    acceder: "Acceder",
    inicio: "Inicio",
    affiliate: "Affiliate",
    soporte: "Soporte",
    suscripcion: "Suscripción",
    convertirseVendedor: "Convertirse En Vendedor",
    iniciarSesionRegistrarse: "Iniciar sesión / Registrarse",
    buscarGamna: "Buscar en Gamna",
    // Home Page
    heroTitle: "Licencias Digitales",
    heroSubtitle: "Sin Complicaciones.",
    heroDescription: "Obtén acceso inmediato a los mejores servicios premium y herramientas profesionales. Entrega automatizada y 100% garantizada.",
    noProducts: "No hay productos disponibles en este momento. Conecta el backend de Django para sincronizar el inventario.",
    verDetalles: "Ver Detalles",
    // Footer - Acerca de
    acercaDe: "Acerca De",
    recursosMarca: "Recursos de marca",
    sobreNosotros: "Sobre nosotros",
    contactenos: "Contáctenos",
    centroAyuda: "Centro de ayuda",
    programaAfiliados: "Programa de afiliados",
    blog: "Blog",
    sugerirSuscripcion: "Sugerir una suscripción",
    recomiendeGane: "Recomiende y gane",
    vendanos: "Véndanos",
    // Footer - Legal
    legal: "Legal",
    terminosCondiciones: "Términos y condiciones de Gamna",
    politicaPrivacidad: "Política de privacidad",
    derechosAutor: "Derechos de autor",
    politicaReembolso: "Política de reembolso",
    politicaAML: "Política AML",
    politicaDMCA: "Política de DMCA",
    gdpr: "Aviso de protección de datos GDPR",
    // Footer - Idioma
    idiomaMoneda: "Idioma y Moneda",
    copyright: "Todos los derechos de autor, marcas comerciales y marcas de servicio pertenecen a los propietarios correspondientes.",
    derechosReservados: "Todos los derechos.",
    // Detail Page
    categoria: "Categoría",
    precioOriginal: "Precio Original",
    comprarAhora: "Comprar Ahora",
    especificaciones: "Especificaciones Técnicas",
    entregaInmediata: "Entrega Inmediata",
    garantiaSoporte: "Soporte 24/7 Garantizado",
  },
  en: {
    // Header
    explorar: "Explore",
    acceder: "Login",
    inicio: "Home",
    affiliate: "Affiliate",
    soporte: "Support",
    suscripcion: "Subscription",
    convertirseVendedor: "Become a Seller",
    iniciarSesionRegistrarse: "Login / Register",
    buscarGamna: "Search in Gamna",
    // Home Page
    heroTitle: "Digital Licenses",
    heroSubtitle: "Without Complications.",
    heroDescription: "Get immediate access to the best premium services and professional tools. Automated and 100% guaranteed delivery.",
    noProducts: "No products available at the moment. Connect the Django backend to synchronize the inventory.",
    verDetalles: "View Details",
    // Footer - Acerca de
    acercaDe: "About Us",
    recursosMarca: "Brand resources",
    sobreNosotros: "About us",
    contactenos: "Contact us",
    centroAyuda: "Help center",
    programaAfiliados: "Affiliate program",
    blog: "Blog",
    sugerirSuscripcion: "Suggest a subscription",
    recomiendeGane: "Refer and earn",
    vendanos: "Sell to us",
    // Footer - Legal
    legal: "Legal",
    terminosCondiciones: "Terms & Conditions of Gamna",
    politicaPrivacidad: "Privacy Policy",
    derechosAutor: "Copyright",
    politicaReembolso: "Refund Policy",
    politicaAML: "AML Policy",
    politicaDMCA: "DMCA Policy",
    gdpr: "GDPR Data Protection Notice",
    // Footer - Idioma
    idiomaMoneda: "Language & Currency",
    copyright: "All copyrights, trademarks, and service marks belong to their respective owners.",
    derechosReservados: "All rights reserved.",
    // Detail Page
    categoria: "Category",
    precioOriginal: "Original Price",
    comprarAhora: "Buy Now",
    especificaciones: "Technical Specifications",
    entregaInmediata: "Immediate Delivery",
    garantiaSoporte: "24/7 Support Guaranteed",
  },
  pt: {
    // Header
    explorar: "Explorar",
    acceder: "Entrar",
    inicio: "Início",
    affiliate: "Afiliado",
    soporte: "Suporte",
    suscripcion: "Assinatura",
    convertirseVendedor: "Tornar-se Vendedor",
    iniciarSesionRegistrarse: "Entrar / Cadastrar",
    buscarGamna: "Buscar na Gamna",
    // Home Page
    heroTitle: "Licenças Digitais",
    heroSubtitle: "Sem Complicações.",
    heroDescription: "Obtenha acesso imediato aos melhores serviços premium e ferramentas profissionais. Entrega automatizada e 100% garantida.",
    noProducts: "Nenhum produto disponível no momento. Conecte o backend do Django para sincronizar o inventário.",
    verDetalles: "Ver Detalhes",
    // Footer - Acerca de
    acercaDe: "Sobre",
    recursosMarca: "Recursos de marca",
    sobreNosotros: "Sobre nós",
    contactenos: "Contate-nos",
    centroAyuda: "Central de ajuda",
    programaAfiliados: "Programa de afiliados",
    blog: "Blog",
    sugerirSuscripcion: "Sugerir uma assinatura",
    recomiendeGane: "Indique e ganhe",
    vendanos: "Venda para nós",
    // Footer - Legal
    legal: "Legal",
    terminosCondiciones: "Termos e Condições da Gamna",
    politicaPrivacidad: "Política de Privacidade",
    derechosAutor: "Direitos autorais",
    politicaReembolso: "Política de reembolso",
    politicaAML: "Política AML",
    politicaDMCA: "Política DMCA",
    gdpr: "Aviso de Proteção de Dados GDPR",
    // Footer - Idioma
    idiomaMoneda: "Idioma e Moeda",
    copyright: "Todos os direitos autorais, marcas registradas e marcas de serviço pertencem aos seus respectivos proprietários.",
    derechosReservados: "Todos os direitos reservados.",
    // Detail Page
    categoria: "Categoria",
    precioOriginal: "Preço Original",
    comprarAhora: "Comprar Agora",
    especificaciones: "Especificações Técnicas",
    entregaInmediata: "Entrega Imediata",
    garantiaSoporte: "Suporte 24/7 Garantido",
  },
  fr: {
    // Header
    explorar: "Explorer",
    acceder: "Connexion",
    inicio: "Accueil",
    affiliate: "Affilié",
    soporte: "Support",
    suscripcion: "Abonnement",
    convertirseVendedor: "Devenir Vendeur",
    iniciarSesionRegistrarse: "Connexion / S'inscrire",
    buscarGamna: "Rechercher dans Gamna",
    // Home Page
    heroTitle: "Licences Numériques",
    heroSubtitle: "Sans Complications.",
    heroDescription: "Obtenez un accès immédiat aux meilleurs services premium et outils professionnels. Livraison automatisée et 100% garantie.",
    noProducts: "Aucun produit disponible pour le moment. Connectez le backend Django pour synchroniser l'inventaire.",
    verDetalles: "Voir Détails",
    // Footer - Acerca de
    acercaDe: "À Propos",
    recursosMarca: "Ressources de marque",
    sobreNosotros: "À propos de nous",
    contactenos: "Contactez-nous",
    centroAyuda: "Centre d'aide",
    programaAfiliados: "Programme d'affiliation",
    blog: "Blog",
    sugerirSuscripcion: "Suggérer un abonnement",
    recomiendeGane: "Recommander et gagner",
    vendanos: "Vendez-nous",
    // Footer - Legal
    legal: "Légal",
    terminosCondiciones: "Conditions Générales de Gamna",
    politicaPrivacidad: "Politique de Confidentialité",
    derechosAutor: "Droits d'auteur",
    politicaReembolso: "Politique de remboursement",
    politicaAML: "Politique AML",
    politicaDMCA: "Politique DMCA",
    gdpr: "Avis de protection des données GDPR",
    // Footer - Idioma
    idiomaMoneda: "Langue & Devise",
    copyright: "Tous les droits d'auteur, marques commerciales et marques de service appartiennent à leurs propriétaires respectifs.",
    derechosReservados: "Tous droits réservés.",
    // Detail Page
    categoria: "Catégorie",
    precioOriginal: "Prix d'origine",
    comprarAhora: "Acheter maintenant",
    especificaciones: "Spécifications techniques",
    entregaInmediata: "Livraison immédiate",
    garantiaSoporte: "Support 24/7 garanti",
  },
  it: {
    // Header
    explorar: "Esplora",
    acceder: "Accedi",
    inicio: "Inizio",
    affiliate: "Affiliato",
    soporte: "Supporto",
    suscripcion: "Abbonamento",
    convertirseVendedor: "Diventa un Venditore",
    iniciarSesionRegistrarse: "Accedi / Registrati",
    buscarGamna: "Cerca in Gamna",
    // Home Page
    heroTitle: "Licenze Digitali",
    heroSubtitle: "Senza Complicazioni.",
    heroDescription: "Ottieni l'accesso immediato ai migliori servizi premium e strumenti professionali. Consegna automatizzata e garantita al 100%.",
    noProducts: "Nessun prodotto disponibile al momento. Connetti il backend Django per sincronizzare l'inventario.",
    verDetalles: "Visualizza Dettagli",
    // Footer - Acerca de
    acercaDe: "Informazioni",
    recursosMarca: "Risorse del marchio",
    sobreNosotros: "Chi siamo",
    contactenos: "Contattaci",
    centroAyuda: "Centro assistenza",
    programaAfiliados: "Programma di affiliazione",
    blog: "Blog",
    sugerirSuscripcion: "Suggerisci un abbonamento",
    recomiendeGane: "Presenta e guadagna",
    vendanos: "Vendi a noi",
    // Footer - Legal
    legal: "Legale",
    terminosCondiciones: "Termini e Condizioni di Gamna",
    politicaPrivacidad: "Informativa sulla Privacy",
    derechosAutor: "Diritti d'autore",
    politicaReembolso: "Politica di rimborso",
    politicaAML: "Politica AML",
    politicaDMCA: "Politica DMCA",
    gdpr: "Informativa sulla protezione dei dati GDPR",
    // Footer - Idioma
    idiomaMoneda: "Lingua & Valuta",
    copyright: "Tutti i diritti d'autore, marchi e marchi di servicio appartengono ai rispettivi proprietari.",
    derechosReservados: "Tutti i diritti riservati.",
    // Detail Page
    categoria: "Categoria",
    precioOriginal: "Prezzo Originale",
    comprarAhora: "Acquista Ora",
    especificaciones: "Specifiche Tecniche",
    entregaInmediata: "Consegna Immediata",
    garantiaSoporte: "Supporto 24/7 Garantito",
  },
  de: {
    // Header
    explorar: "Erkunden",
    acceder: "Anmelden",
    inicio: "Startseite",
    affiliate: "Partner",
    soporte: "Support",
    suscripcion: "Abonnement",
    convertirseVendedor: "Verkäufer werden",
    iniciarSesionRegistrarse: "Anmelden / Registrieren",
    buscarGamna: "Suche in Gamna",
    // Home Page
    heroTitle: "Digitale Lizenzen",
    heroSubtitle: "Ohne Komplikationen.",
    heroDescription: "Erhalten Sie sofortigen Zugriff auf die besten Premium-Dienste und professionellen Tools. Automatische und 100 % garantierte Lieferung.",
    noProducts: "Derzeit sind keine Produkte verfügbar. Verbinden Sie das Django-Backend, um das Inventar zu synchronisieren.",
    verDetalles: "Details anzeigen",
    // Footer - Acerca de
    acercaDe: "Über uns",
    recursosMarca: "Markenressourcen",
    sobreNosotros: "Über uns",
    contactenos: "Kontaktieren Sie uns",
    centroAyuda: "Hilfezentrum",
    programaAfiliados: "Partnerprogramm",
    blog: "Blog",
    sugerirSuscripcion: "Abonnement vorschlagen",
    recomiendeGane: "Empfehlen und verdienen",
    vendanos: "Verkaufen Sie an uns",
    // Footer - Legal
    legal: "Rechtliches",
    terminosCondiciones: "Allgemeine Geschäftsbedingungen von Gamna",
    politicaPrivacidad: "Datenschutzerklärung",
    derechosAutor: "Urheberrechte",
    politicaReembolso: "Rückerstattungsrichtlinie",
    politicaAML: "AML-Richtlinie",
    politicaDMCA: "DMCA-Richtlinie",
    gdpr: "DSGVO-Datenschutzhinweis",
    // Footer - Idioma
    idiomaMoneda: "Sprache & Währung",
    copyright: "Alle Urheberrechte, Marken und Dienstleistungsmarken gehören ihren jeweiligen Eigentümern.",
    derechosReservados: "Alle Rechte vorbehalten.",
    // Detail Page
    categoria: "Kategorie",
    precioOriginal: "Originalpreis",
    comprarAhora: "Jetzt Kaufen",
    especificaciones: "Technische Spezifikationen",
    entregaInmediata: "Sofortige Lieferung",
    garantiaSoporte: "24/7 Support Garantiert",
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('es');
  const [countryCode, setCountryState] = useState<string>('MX'); // Default to Mexico

  useEffect(() => {
    const savedCountry = localStorage.getItem('countryCode');
    const savedLang = localStorage.getItem('language') as Language;

    if (savedCountry) {
      setCountryState(savedCountry);
    }
    if (savedLang && translations[savedLang]) {
      setLanguageState(savedLang);
    }
  }, []);

  const setCountry = (code: string) => {
    const country = countriesList.find(c => c.code === code);
    if (country) {
      setCountryState(code);
      setLanguageState(country.lang);
      localStorage.setItem('countryCode', code);
      localStorage.setItem('language', country.lang);
    }
  };

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, countryCode, setCountry, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
