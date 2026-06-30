import { useState } from 'react';
import { Target, History, Eye, Quote, CheckCircle2 } from 'lucide-react';
import trailerimg from '../../assets/hakkimizda_trailer.jpg'
import { FaGear } from 'react-icons/fa6';
import { useLanguage } from '../../context/LanguageContext';

function AboutStory() {
  const { t } = useLanguage();
  // Aktif sekmeyi takip eden state
  const [activeTab, setActiveTab] = useState<'story' | 'mission' | 'vision'>('story');

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      
      {/* Arka Plan Deseni (Hafif Grid) */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-500/10 -skew-x-12 transform translate-x-20 z-0"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-start">

          {/* SOL TARAFI: GÖRSEL KOMPOZİSYON */}
          <div className="w-full lg:w-1/2 relative px-3">
            
            {/* Ana Resim */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group z-10">
               <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
               <img 
                 src={trailerimg}
                 alt="Warkas Üretim Tesisi" 
                 className="w-full h-[500px] object-bottom object-cover transform group-hover:scale-110 transition-transform duration-1000"
               />
            </div>

            {/* Yüzen Deneyim Kartı */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border-l-4 border-main-yellow max-w-xs z-20">
              <div className="flex items-start gap-4">
                <Quote className="text-main-yellow shrink-0 fill-current" size={32} />
                <p className="text-gray-600 text-sm font-text italic">
                  "{t.aboutStory.quote}" 
                  {/* Kaynak:  */}
                </p>
              </div>
            </div>

            {/* Dekoratif Noktalar */}
            <div className="absolute -top-9 -left-5 text-main-yellow animate-spin-slow opacity-90 z-0">
                <FaGear size={80}/>
            </div>
                
          </div>

          {/* SAĞ TARAF: İÇERİK VE SEKMELER */}
          <div className="w-full lg:w-1/2 pt-4">
            
            <h2 className="text-sm font-heading text-main-yellow tracking-widest uppercase mb-2">{t.aboutStory.badge}</h2>
            <h3 className="text-3xl md:text-4xl font-heading text-gray-900 mb-8 leading-tight">
              {t.aboutStory.title1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-gray-600">{t.aboutStory.title2}</span>
              {t.aboutStory.title3}
            </h3>

            {/* --- TAB BUTONLARI --- */}
            <div className="flex flex-wrap gap-4 border-b border-gray-200 pb-1 mb-8">
              {[
                { id: 'story', label: t.aboutStory.tabs.story, icon: History },
                { id: 'mission', label: t.aboutStory.tabs.mission, icon: Target },
                { id: 'vision', label: t.aboutStory.tabs.vision, icon: Eye },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 pb-3 px-2 text-sm font-heading transition-all relative ${
                    activeTab === tab.id 
                      ? 'text-black' 
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  <tab.icon size={18} className={activeTab === tab.id ? 'text-main-yellow' : ''} />
                  {tab.label}
                  {/* Alt Çizgi Animasyonu */}
                  <span className={`absolute bottom-0 left-0 h-[3px] bg-main-yellow transition-all duration-300 ${
                    activeTab === tab.id ? 'w-full' : 'w-0'
                  }`}></span>
                </button>
              ))}
            </div>

            {/* --- İÇERİK ALANI --- */}
            <div className="min-h-[200px]">
              
              {/* HİKAYE İÇERİĞİ */}
              {activeTab === 'story' && (
                <div className="animate-fade-in space-y-4">
                  <p className="text-gray-600 font-text font-medium leading-relaxed">
                    {t.aboutStory.story1}                 
                  </p>
                  <p className="text-gray-600 font-text font-medium leading-relaxed">
                    {t.aboutStory.story2}
                  </p>
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="flex items-center font-text gap-2 text-sm font-bold text-gray-800">
                      <CheckCircle2 size={16} className="text-main-yellow" /> {t.aboutStory.storyCheck1} {/* Kaynak: [cite: 45] */}
                    </div>
                    <div className="flex items-center gap-2 font-text text-sm font-bold text-gray-800">
                      <CheckCircle2 size={16} className="text-main-yellow" /> {t.aboutStory.storyCheck2}
                    </div>
                  </div>
                </div>
              )}

              {/* MİSYON İÇERİĞİ */}
              {activeTab === 'mission' && (
                <div className="animate-fade-in space-y-4">
                  <p className="text-gray-600 font-text  leading-relaxed text-xl font-medium">
                    "{t.aboutStory.mission1}"
                    {/* Kaynak:  */}
                  </p>
                  <p className="text-gray-600 font-text font-medium leading-relaxed">
                    {t.aboutStory.mission2}
                  </p>
                  <ul className="space-y-2 mt-4 text-gray-500 text-sm">
                    <li className="flex items-center gap-2 font-text font-medium ">• {t.aboutStory.missionCheck1}</li>
                    <li className="flex items-center gap-2 font-text font-medium">• {t.aboutStory.missionCheck2}</li>
                  </ul>
                </div>
              )}

              {/* VİZYON İÇERİĞİ */}
              {activeTab === 'vision' && (
                <div className="animate-fade-in space-y-4">
                  <p className="text-gray-600 leading-relaxed font-text font-medium">
                    {t.aboutStory.vision1}
                    {/* Kaynak: [cite: 28, 29] */}
                  </p>
                  <p className="text-gray-600 leading-relaxed font-text font-medium">
                    {t.aboutStory.vision2}
                    {/* Kaynak: [cite: 29, 32] */}
                  </p>
                </div>
              )}

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutStory;