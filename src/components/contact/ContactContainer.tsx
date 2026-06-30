import { useState } from 'react';
import { motion, type Variants, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Send, User, Building2, MessageSquare, FileText, X, Globe } from 'lucide-react';
import { FaInstagram, FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import trailer from '../../assets/contact_trailer-3.png'
import { FiFacebook, FiInstagram, FiLinkedin } from 'react-icons/fi';
import { TbBrandTiktok } from 'react-icons/tb';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

function ContactContainer() {
  const { t } = useLanguage();
  const [isFormOpen, setIsFormOpen] = useState(false);

  const navLinks = [
    { id: 'instagram', name: 'Instagram', icon: FiInstagram, href: 'https://www.instagram.com/warkastrailer/' },
    { id: 'linkedin', name: 'LinkedIn', icon: FiLinkedin, href: 'https://www.linkedin.com/in/warkas-trailer-883413385/?originalSubdomain=tr' },
    { id: 'facebook', name: 'Facebook', icon: FiFacebook, href: 'https://www.facebook.com/p/Warkas-trailer-100090938402834/' },
    { id: 'tiktok', name: 'TikTok', icon: TbBrandTiktok, href: 'https://www.tiktok.com/@warkastreyler' },
  ];

  const transitionSettings = { 
    type: "spring" as const,
    stiffness: 40, 
    damping: 25, 
    duration: 2 
  };

  const driveInLeft: Variants = {
    hidden: { x: '-100%', opacity: 0, scale: 0.95 },
    visible: { 
      x: 0, opacity: 1, scale: 1,
      transition: { ...transitionSettings, delay: 0.2 }
    }
  };

  const driveInRight: Variants = {
    hidden: { x: '100%', opacity: 0, scale: 0.95 },
    visible: { 
      x: 0, opacity: 1, scale: 1,
      transition: { ...transitionSettings, delay: 1.0 }
    }
  };

  return (
    <section className="bg-[#080808] overflow-hidden min-h-screen flex items-center justify-center relative">
      
      {/*ARKA PLAN*/}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 opacity-100 bg-[url('https://www.transparenttextures.com/patterns/dark-concrete.png')]"></div>
          <svg className="absolute inset-0 w-full h-full opacity-100" xmlns="http://www.w3.org/2000/svg">
             <pattern id="tech-grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#FDB929" strokeWidth="0.5"/>
                <circle cx="0" cy="0" r="1.5" fill="#FDB929" />
                <circle cx="60" cy="60" r="1.5" fill="#FDB929" />
             </pattern>
             <rect width="100%" height="100%" fill="url(#tech-grid)" />
          </svg>
          <svg className="absolute inset-0 w-full h-full opacity-100 stroke-main-yellow/50" viewBox="0 0 1000 1000" fill="none">
             <path d="M0,500 Q250,450 500,500 T1000,500" strokeWidth="1" strokeDasharray="10,5" className="animate-pulse"/>
             <path d="M100,0 Q150,500 100,1000" strokeWidth="1" strokeDasharray="10,5" className="animate-pulse delay-700"/>
             <path d="M900,0 Q850,500 900,1000" strokeWidth="1" strokeDasharray="10,5" className="animate-pulse delay-1000"/>
          </svg>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(253,185,41,0.05)_0%,transparent_50%,#000_90%)]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80"></div>
      </div>


      <div className='container mx-auto py-24 px-4 relative w-full z-10'>

        {/*Mobil Görünüm- Düz Kartlar */}
        <div className="md:hidden flex flex-col gap-8">
            
            {/* MOBİL İLETİŞİM KARTI */}
            <div className="bg-[#151515] border border-white/10 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-main-yellow/10 rounded-full blur-2xl"></div>
                
                <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                    <Globe className="text-main-yellow animate-pulse" size={24} />
                    <h3 className="text-white font-heading text-xl tracking-wider">{t.contactContainer.mobileTitle}</h3>
                </div>

                <div className="space-y-5">
                    <ContactItem icon={Phone} label={t.contactContainer.mainLine} value="+90 332 502 85 36" />
                    <ContactItem icon={Mail} label={t.contactContainer.email} value="info@warkas.com" />
                    
                    <div className="flex items-start gap-3 bg-black/40 p-4 rounded-lg border border-white/5">
                        <MapPin size={20} className="text-main-yellow shrink-0 mt-1"/>
                        <p className="text-sm text-gray-300 leading-relaxed">
                            {t.contactContainer.address}
                        </p>
                    </div>

                    <div className="flex gap-3 justify-center pt-2">
                        {[FaInstagram, FaLinkedinIn, FaFacebookF].map((Icon, i) => (
                            <a key={i} href="#" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-main-yellow hover:bg-main-yellow hover:text-black transition-all">
                                <Icon size={20}/>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* MOBİL FORM KARTI */}
            <div className="bg-[#151515] border border-white/10 rounded-2xl p-6 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                    <FileText className="text-main-yellow" size={24} />
                    <h3 className="text-white font-heading text-xl tracking-wider">{t.contactContainer.formTitle}</h3>
                </div>

                <form className="space-y-4">
                    <FormInput icon={User} placeholder={t.contactContainer.formName} />
                    <FormInput icon={Building2} placeholder={t.contactContainer.formCompany} />
                    <FormInput icon={Mail} placeholder={t.contactContainer.formEmail} />
                    
                    <div className="relative group">
                        <MessageSquare className="absolute left-3 top-3 text-gray-500 group-focus-within:text-main-yellow transition-colors z-20" size={18} />
                        <textarea placeholder={t.contactContainer.formMessage} className="w-full min-h-[100px] bg-black/40 border border-white/10 rounded-lg py-3 pl-10 text-sm focus:border-main-yellow focus:bg-black/60 focus:outline-none text-white placeholder-gray-500 transition-all resize-none relative z-10"></textarea>
                    </div>

                    <button type="button" className="w-full bg-main-yellow text-black font-bold py-4 rounded-lg hover:bg-white transition-colors flex items-center justify-center gap-2 shadow-lg shadow-yellow-500/10 active:scale-95">
                        {t.contactContainer.sendBtn} <Send size={18} />
                    </button>
                </form>
            </div>

        </div>


        {/*Masaüstü Görünüm - Kayan Kartlar*/}
        <div className="hidden md:flex flex-col gap-24">

            {/* 1. Tır*/}
            <motion.div 
                className='relative w-full max-w-6xl mx-auto h-[400px]'
                initial="hidden" animate="visible" variants={driveInLeft}
            >
                <img src={trailer} alt="Warkas Trailer Right" className='absolute inset-0 w-full h-full object-contain object-left z-0 drop-shadow-2xl' />

                <div className='absolute top-[10%] bottom-[37%] left-[2%] w-[74%] p-8 flex flex-col justify-center  text-gray-200 z-10 '>
                    <div className="flex items-center gap-3 border-b border-white/10 pb-3 mb-6">
                        <Globe className="text-main-yellow animate-pulse" size={20} />
                        <h3 className='text-main-yellow font-heading text-xl tracking-widest'>{t.contactContainer.globalTitle}</h3>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                        <div className="gap-6 flex flex-col">
                            <Link to="tel:+903325028536">
                                <ContactItem icon={Phone} label={t.contactContainer.mainLine} value="+90 332 502 85 36" />
                            </Link>
                            <Link to="mailto:info@warkas.com">
                                <ContactItem icon={Mail} label={t.contactContainer.email} value="info@warkas.com" />
                            </Link>
                        </div>
                        <div className="flex flex-col justify-between gap-4">
                            <Link to="https://maps.app.goo.gl/LgQkkLgZMDN3oyT7A" target="_blank" rel="noopener noreferrer"
                                className="flex items-start gap-3 bg-white/5 p-3 rounded-lg border border-white/5 hover:bg-white/10 transition-colors duration-300 group">
                                <MapPin size={18} className="text-main-yellow shrink-0 mt-1 group-hover:scale-110 transition-all duration-300"/>
                                <p className="text-xs leading-relaxed opacity-90">
                                    {t.contactContainer.globalAddress}
                                </p>
                            </Link>
                            <div className="flex gap-3">
                                {[navLinks.map((Icon) => (
                                    <a 
                                    key={Icon.id} href={Icon.href} target="_blank" rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-md bg-main-yellow/10 border border-main-yellow/20 flex items-center justify-center text-main-yellow hover:bg-main-yellow hover:text-black transition-all hover:scale-105 hover:shadow-lg hover:shadow-main-yellow/20">
                                        <Icon.icon size={16}/>
                                    </a>
                                ))]}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* 2.Tır*/}
            <motion.div 
                className='relative w-full max-w-6xl mx-auto h-[450px] self-end'
                initial="hidden" animate="visible" variants={driveInRight}
            >
                <img src={trailer} alt="Warkas Trailer Left" className='absolute inset-0 w-full h-full object-contain object-right z-0 drop-shadow-2xl transform -scale-x-100' />

                <div className='absolute top-[10%] bottom-[37%] right-[2%] w-[74%]  flex flex-row items-center justify-center z-10  p-8 text-center gap-5 group cursor-pointer transition-all '
                    onClick={() => setIsFormOpen(true)}
                >
                    <div className="w-20 h-20 rounded-full bg-main-yellow/5 border border-main-yellow/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-main-yellow/20 transition-all duration-500 relative">
                        <div className="absolute inset-0 bg-main-yellow/20 rounded-full animate-ping opacity-50"></div>
                        <FileText size={36} className="text-main-yellow relative z-10" />
                    </div>
                    
                    <div>
                        <h3 className="text-white font-heading text-2xl tracking-widest mb-2 group-hover:text-main-yellow transition-colors">{t.contactContainer.projectTitle}</h3>
                        <p className="text-gray-400 text-sm max-w-xs mx-auto">{t.contactContainer.projectDesc}</p>
                    </div>

                    <button className="mt-2 bg-main-yellow text-black font-heading font-bold py-3 px-8 rounded-full hover:bg-white transition-all shadow-lg shadow-yellow-500/20 hover:shadow-white/20 flex items-center gap-2 group-hover:gap-4">
                        {t.contactContainer.startForm} <Send size={16} className="group-hover:rotate-45 transition-transform"/>
                    </button>
                </div>
            </motion.div>
        </div>

      </div>

      {/* --- MODAL (Sadece Masaüstünde Kullanılır, Mobilde Form Direkt Açık) --- */}
      <AnimatePresence>
        {isFormOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4 hidden md:flex">
                <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    onClick={() => setIsFormOpen(false)}
                    className="absolute inset-0 bg-black/95 backdrop-blur-sm"
                />
                <motion.div 
                    initial={{ scale: 0.9, opacity: 0, y: 50 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 50 }}
                    className="bg-[#151515] w-full max-w-lg rounded-2xl border border-white/10 shadow-2xl relative z-10 overflow-hidden"
                >
                    <div className="bg-main-yellow p-6 flex justify-between items-center">
                        <div>
                            <h3 className="text-black font-heading text-xl font-bold">{t.contactContainer.formTitle}</h3>
                            <p className="text-black/70 text-xs font-bold">{t.contactContainer.modalDesc}</p>
                        </div>
                        <button onClick={() => setIsFormOpen(false)} className="p-2 bg-black/10 rounded-full hover:bg-black/20 transition-colors">
                            <X size={24} className="text-black" />
                        </button>
                    </div>
                    <form className="p-6 md:p-8 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <FormInput icon={User} placeholder={t.contactContainer.formName} />
                            <FormInput icon={Building2} placeholder={t.contactContainer.formCompany} />
                        </div>
                        <FormInput icon={Mail} placeholder={t.contactContainer.formEmail} />
                        <div className="relative group">
                            <MessageSquare className="absolute left-3 top-3 text-gray-500 group-focus-within:text-main-yellow transition-colors z-20" size={18} />
                            <textarea placeholder={t.contactContainer.formMessage} className="w-full min-h-[120px] bg-black/40 border border-white/10 rounded-lg py-3 pl-10 text-sm focus:border-main-yellow focus:bg-black/60 focus:outline-none text-white placeholder-gray-500 transition-all resize-none relative z-10"></textarea>
                        </div>
                        <button type="button" className="w-full bg-main-yellow text-black font-bold py-4 rounded-lg hover:bg-white transition-colors flex items-center justify-center gap-2 shadow-lg shadow-yellow-500/10 active:scale-95">
                            {t.contactContainer.sendBtn} <Send size={18} />
                        </button>
                    </form>
                </motion.div>
            </div>
        )}
      </AnimatePresence>

    </section>
  )
}

// Yardımcı Bileşenler
const ContactItem = ({ icon: Icon, label, value }: any) => (
    <div className="flex items-center gap-3 group">
      <div className="p-2.5 bg-main-yellow/10 border border-main-yellow/20 rounded-lg text-main-yellow group-hover:bg-main-yellow group-hover:text-black transition-all duration-300 shadow-sm shrink-0">
        <Icon size={18}/>
      </div>
      <div className="overflow-hidden">
        <span className="text-[10px] text-gray-500 font-bold block tracking-wider mb-0.5">{label}</span>
        <span className="text-sm font-bold text-white truncate block">{value}</span>
      </div>
    </div>
);
  
const FormInput = ({ icon: Icon, placeholder }: any) => (
    <div className="relative group">
      <Icon className="absolute left-3 top-3 text-gray-500 group-focus-within:text-main-yellow transition-colors z-20" size={18} />
      <input type="text" placeholder={placeholder} className="w-full bg-black/40 border border-white/10 rounded-lg py-3 pl-10 text-sm focus:border-main-yellow focus:bg-black/60 focus:outline-none text-white placeholder-gray-500 transition-all relative z-10" />
    </div>
);

export default ContactContainer;