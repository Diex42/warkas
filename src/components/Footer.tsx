import { Link } from 'react-router-dom';
import logo from '../assets/warkas_trailer_logo-beyaz.png'
import { FaWhatsapp } from 'react-icons/fa';
import { FiFacebook, FiInstagram, FiLinkedin } from 'react-icons/fi';
import { TbBrandTiktok } from 'react-icons/tb';
import { CiMail } from 'react-icons/ci';
import { MdPhonelinkRing } from 'react-icons/md';
import banilogo from '../assets/BANİ LOGO.png'
import { useLanguage } from '../context/LanguageContext';

const navLinks = [
  {
    id: 'instagram',
    name: 'Instagram',
    icon: FiInstagram,
    href: 'https://www.instagram.com/warkastrailer/',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: FiLinkedin,
    href: 'https://www.linkedin.com/in/warkas-trailer-883413385/?originalSubdomain=tr',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: FiFacebook,
    href: 'https://www.facebook.com/p/Warkas-trailer-100090938402834/',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: TbBrandTiktok,
    href: 'https://www.tiktok.com/@warkastreyler',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    icon: FaWhatsapp,
    href: 'https://wa.me/905425424434',
  },
];

function Footer() {
  const { t } = useLanguage();

  return (
    <section className="bg-black">
      <div className="container mx-auto py-5 px-6">

        {/* --- ÜST KISIM (DOKUNULMADI) --- */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/*Logo*/}
          <div className='flex items-center justify-center'>
            <img src={logo} alt="" className='w-50' />
          </div>

          {/*Menüler*/}
          <div className='col-span-2 flex flex-wrap items-center justify-around  gap-4'>
            {navLinks.map((item) => (
              <Link
                to={item.href}
                key={item.name}
                target="_blank"               
                rel="noopener noreferrer"
                className='text-white flex flex-col items-center justify-center gap-3 group transition-all '
              >
                <div className='w-5 md:w-10'>
                  <item.icon className='duration-300 w-full h-full group-hover:text-main-yellow group-hover:drop-shadow-[0_0_15px_rgba(253,185,42,0.8)]' />
                </div>
                <p className='group-hover:text-main-yellow font-heading  md:text-lg'>{item.name}</p>
              </Link>
            ))}
          </div>

          {/*İletişim*/}
          <div className='flex flex-col gap-5 items-center justify-center'>
            <div className='flex flex-row items-center gap-3 group transition-all'>
              <CiMail size={40} className='text-white duration-300 group-hover:text-main-yellow group-hover:drop-shadow-[0_0_15px_rgba(253,185,42,0.8)]' />
              <Link className='text-white font-text font-medium duration-300 group-hover:text-main-yellow'
                to={"mailto:satis@warkas.com"}
              >
                satis@warkas.com
              </Link>
            </div>

            <div className='flex flex-row items-center gap-3 group transition-all'>
              <MdPhonelinkRing size={40} className='text-white duration-300 group-hover:text-main-yellow group-hover:drop-shadow-[0_0_15px_rgba(253,185,42,0.8)]' />
              <div className='text-white font-text font-medium'>
                <Link to={"tel:+903325028536"} className='hover:text-main-yellow duration-300'>+90 332 502 85 36</Link>
                <Link to={"tel:+905425424434"} className='hover:text-main-yellow duration-300 block'>+90 542 542 44 34</Link>
              </div>
            </div>
          </div>
        </div>

        {/* --- ALT KISIM (YENİ EKLENEN) --- */}
        <div className='w-full border-t border-gray-900 mt-12 pt-2 '>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">

            {/* 1. SOL: Telif Hakkı */}
            <div className="text-gray-500 text-sm font-text text-center md:text-left order-3 md:order-1">
              © {new Date().getFullYear()} Warkas Trailer. <br className="hidden md:block" /> {t.footer.rights}
            </div>

            {/* 2. ORTA: ÖZEL LOGO ALANI */}
            <Link to={"https://banilab.co/#home"} className="order-3 md:order-2 flex items-center justify-center invert-100"  target="_blank" rel="noopener noreferrer">
              <img src={banilogo} alt="" className='w-15' />
            </Link>

            {/* 3. SAĞ: KVKK ve Linkler */}
            <div className="flex gap-6 text-sm font-text text-gray-500 order-2 md:order-3">
              <Link to="/kvkk" className="hover:text-main-yellow transition-colors">{t.footer.kvkk}</Link>
              <Link to="/gizlilik" className="hover:text-main-yellow transition-colors">{t.footer.privacy}</Link>
              <Link to="/cerezler" className="hover:text-main-yellow transition-colors">{t.footer.cookies}</Link>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Footer