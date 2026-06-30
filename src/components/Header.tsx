import { useState } from 'react';
import { Menu, X, Globe, ChevronDown, Box } from 'lucide-react';
import logo from '../assets/warkas_trailer_logo-beyaz.png';
import { Link } from 'react-router-dom';
import { useLanguage, type LocaleType } from '../context/LanguageContext';
import { categories } from '../data/products';

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const [isMobileLangOpen, setIsMobileLangOpen] = useState(false); // Mobil dil menüsü kontrolü

  const { locale, changeLanguage, t } = useLanguage();

  const navLinks = [
    { name: t.nav.about, href: '/about' },
    { name: t.nav.product, href: '/product' },
    { name: t.nav.blog, href: '/blog' },
    { name: t.nav.contact, href: '/contact' },
  ];

  const languageItem = [
    { code: "tr" as LocaleType, name: "Türkçe", img: "https://flagcdn.com/w40/tr.png" },
    { code: "en" as LocaleType, name: "English", img: "https://flagcdn.com/w40/gb.png" },
    { code: "de" as LocaleType, name: "Deutsch", img: "https://flagcdn.com/w40/de.png" },
    { code: "fr" as LocaleType, name: "Français", img: "https://flagcdn.com/w40/fr.png" },
    { code: "ru" as LocaleType, name: "Русский", img: "https://flagcdn.com/w40/ru.png" },
    { code: "es" as LocaleType, name: "Español", img: "https://flagcdn.com/w40/es.png" },
    { code: "ar" as LocaleType, name: "العربية", img: "https://flagcdn.com/w40/sa.png" }
  ];

  // Aktif dil objesini bulmak için (Mobilde başlık olarak göstermek adına)
  const currentLang = languageItem.find(lang => lang.code === locale) || languageItem[0];

  return (
    <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">

      {/* ANA NAVBAR KAPSÜLÜ */}
      <nav className="relative w-full max-w-6xl bg-black/25 backdrop-blur-md border border-white/10 rounded-full px-6 py-3 shadow-2xl shadow-black/20 flex items-center justify-between transition-all duration-300">

        {/* 1. BÜYÜK ABSOLUTE LOGO */}
        <Link to={"/"} className="absolute left-6 top-1/2 -translate-y-1/2 z-50 cursor-pointer">
          <img
            src={logo}
            alt="Warkas Logo"
            className="h-13 w-auto object-contain drop-shadow-xl "
          />
        </Link>

        {/* 2. GİZLİ YER TUTUCU (HAYALET LOGO) */}
        <div className="invisible h-8 w-32 md:w-40 pointer-events-none"></div>

        {/* 3. DESKTOP MENÜ (ORTA) */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group/nav">
              <Link
                to={link.href}
                className="text-sm font-heading text-gray-100 hover:text-main-yellow transition-colors tracking-wide relative flex items-center gap-1 group/link"
              >
                {link.name}
                {link.href === '/product' && <ChevronDown size={14} className="group-hover/nav:rotate-180 transition-transform" />}
                <span className="absolute -bottom-1 left-1/2 w-0 h-1 bg-main-yellow rounded-full transform -translate-x-1/2 transition-all group-hover/link:w-1 group-hover/link:h-1"></span>
              </Link>

              {/* Product Dropdown */}
              {link.href === '/product' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-72 bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl p-3 shadow-2xl opacity-0 invisible group-hover/nav:opacity-100 group-hover/nav:visible transition-all duration-300 flex flex-col gap-1 z-50">
                  {categories.filter(c => c.id !== 'tum').map((category) => (
                    <Link
                      key={category.id}
                      to={`/product?category=${category.id}`}
                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/10 transition-colors group/item"
                    >
                      {category.image ? (
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-white/5 flex-shrink-0 border border-white/5">
                          <img src={category.image} alt={category.name[locale]} className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-300" />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/5 text-gray-400 group-hover/item:text-main-yellow transition-colors">
                          <Box size={20} />
                        </div>
                      )}
                      <span className="text-sm font-heading text-gray-300 group-hover/item:text-main-yellow transition-colors">{category.name[locale]}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 4. SAĞ BUTONLAR (DESKTOP) */}
        <div className="hidden md:flex items-center gap-4 relative">
          <button className="text-gray-400 hover:text-white transition-colors p-2" onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)}>
            <Globe size={18} />
          </button>

          {/* --- MASAÜSTÜ DİL SEÇİM DROPDOWN MENÜSÜ --- */}
          {isLanguageMenuOpen && (
            <div
              className="absolute right-32 top-full mt-3 w-48 bg-black/90 backdrop-blur-lg border border-white/10 rounded-2xl p-2 shadow-2xl z-50 flex flex-col gap-1 max-h-64 overflow-y-auto scrollbar-none"
              style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }} // Tarayıcı bazlı scrollbar gizleme garantisi
            >
              {languageItem.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    changeLanguage(lang.code);
                    setIsLanguageMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 w-full px-3 py-2 rounded-xl text-xs font-heading transition-all text-left ${locale === lang.code
                      ? 'bg-main-yellow/20 text-main-yellow font-bold'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                    }`}
                >
                  <img src={lang.img} alt={lang.name} className="w-5 h-3.5 object-cover rounded-sm shadow-sm" />
                  <span>{lang.name}</span>
                </button>
              ))}
            </div>
          )}

          <Link to={"/contact"} className="bg-main-yellow text-black px-6 py-2 rounded-full text-xs font-heading transition-all shadow-lg shadow-yellow-500/10 hover:shadow-yellow-500/30 active:scale-95 flex items-center gap-2">
            <span>{t.nav.offer}</span>
          </Link>
        </div>

        {/* MOBİL MENÜ BUTONU */}
        <button
          className="md:hidden text-white p-1"
          onClick={() => {
            setIsMobileMenuOpen(!isMobileMenuOpen);
            setIsMobileLangOpen(false); // Menü kapanıp açılırken dil alt menüsünü sıfırla
          }}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* --- MOBİL MENÜ DROPDOWN --- */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 mt-4 w-full bg-[#111] border border-white/10 rounded-2xl p-4 flex flex-col gap-2 shadow-xl animate-fade-in-up md:hidden z-40 max-h-[85vh] overflow-y-auto scrollbar-none" style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
            {navLinks.map((link) => (
              <div key={link.name} className="flex flex-col">
                <div className="flex items-center justify-between">
                  <Link
                    to={link.href}
                    className="text-gray-300 font-heading text-sm py-3 px-4 hover:bg-white/5 rounded-lg hover:text-main-yellow transition-all flex-grow"
                    onClick={() => {
                      if (link.href !== '/product') setIsMobileMenuOpen(false);
                    }}
                  >
                    {link.name}
                  </Link>
                </div>

                {/* Mobil Ürünler Dropdown (Artık hep açık) */}
                {link.href === '/product' && (
                  <div className="flex flex-col gap-1 pl-4 pr-2 py-2 border-l-2 border-white/5 ml-4">
                    {categories.filter(c => c.id !== 'tum').map((category) => (
                      <Link
                        key={category.id}
                        to={`/product?category=${category.id}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors"
                      >
                        {category.image ? (
                          <div className="w-10 h-10 rounded-md overflow-hidden bg-white/5 flex-shrink-0">
                            <img src={category.image} alt={category.name[locale]} className="w-full h-full object-cover" />
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-md bg-white/5 flex items-center justify-center flex-shrink-0 text-gray-400">
                            <Box size={16} />
                          </div>
                        )}
                        <span className="text-sm font-heading text-gray-400">{category.name[locale]}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="h-[1px] bg-white/10 my-1"></div>

            {/* MOBİL DİL SEÇİM ALANI */}
            <div className="flex flex-col">
              <button
                onClick={() => setIsMobileLangOpen(!isMobileLangOpen)}
                className="text-gray-300 font-heading text-sm py-3 px-4 hover:bg-white/5 rounded-lg flex items-center justify-between transition-all"
              >
                <div className="flex items-center gap-3">
                  <Globe size={18} className="text-gray-400" />
                  <span>{t.nav.language} ({currentLang.name})</span>
                </div>
                <ChevronDown size={16} className={`transform transition-transform ${isMobileLangOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Mobil Dil Listesi */}
              {isMobileLangOpen && (
                <div
                  className="flex flex-col gap-1 pl-4 pr-2 max-h-48 overflow-y-auto mt-1 scrollbar-none"
                  style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
                >
                  {languageItem.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        changeLanguage(lang.code);
                        setIsMobileLangOpen(false);
                        setIsMobileMenuOpen(false); // Dil seçilince tüm menüyü kapatmak istersen
                      }}
                      className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-xs font-heading transition-all text-left ${locale === lang.code
                          ? 'bg-main-yellow/20 text-main-yellow font-bold'
                          : 'text-gray-400 hover:bg-white/5 hover:text-white'
                        }`}
                    >
                      <img src={lang.img} alt={lang.name} className="w-5 h-3.5 object-cover rounded-sm" />
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="h-[1px] bg-white/10 my-1"></div>

            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="bg-main-yellow text-black py-3 rounded-lg font-heading font-bold text-center block uppercase">
              {t.nav.contact}
            </Link>
          </div>
        )}

      </nav>
    </header>
  );
};

export default Header;