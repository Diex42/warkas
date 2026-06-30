import BreadCrumb from '../BreadCrumb';
import { useLanguage } from '../../context/LanguageContext';

function AboutHero() {
    const { t } = useLanguage();
    return (
        <section className="relative w-full h-[450px] flex items-center bg-[#111] overflow-hidden group">

            {/* 1. ARKA PLAN GÖRSELİ (Parallax ve Zoom Efekti) */}
            <div className="absolute inset-0 z-0 w-full h-full flex justify-around">
                <img
                    src="https://images.unsplash.com/photo-1731397978274-f38ecfcb8e18?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Warkas Factory"
                    className="order-2 h-full w-auto  object-bottom opacity-40 group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
                {/* Koyu Overlay (Yazı okunurluğu için) */}
                 <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div> 
            </div>

            {/* 2. DEKORATİF ÇİZGİLER (Endüstriyel Hava) */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10"></div>
            <div className="absolute bottom-0 left-0 w-32 h-1 bg-main-yellow"></div> {/* Sarı vurgu çizgisi */}

            {/* 3. İÇERİK */}
            <div className="container mx-auto flex flex-col gap-5 px-6 relative z-10 pt-10">

                <BreadCrumb
                    items={[
                        { label: t.nav.about }
                    ]}
                />

                {/* Başlık Grubu */}
                <div className="max-w-3xl">
                    <h1 className="text-4xl md:text-5xl font-heading text-white leading-tight mb-4">
                        {t.aboutHero.title1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-main-yellow to-yellow-700">{t.aboutHero.title2}</span> <br />
                        {t.aboutHero.title3}
                    </h1>

                    <p className="text-gray-300 text-lg font-text max-w-xl border-l-4 border-main-yellow pl-4 leading-relaxed">
                        {t.aboutHero.desc}
                    </p>
                </div>

            </div>

            {/* Sağ Tarafta Dekoratif Sayı veya Logo Flu Şekilde */}
            <div className="absolute right-[-50px] bottom-[-50px] text-white/5 font-heading font-black text-9xl select-none pointer-events-none z-0">
                WARKAS
            </div>

        </section>
    );
};

export default AboutHero;