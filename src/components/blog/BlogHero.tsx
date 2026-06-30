import BreadCrumb from '../BreadCrumb';
import hero from '../../assets/blog_hero.png'
import { useLanguage } from '../../context/LanguageContext';

function BlogHero() {
    const { t } = useLanguage();
    return (
        <section className="relative w-full h-[450px] flex items-center bg-[#111] overflow-hidden group">

            {/* 1. ARKA PLAN GÖRSELİ (Parallax ve Zoom Efekti) */}
            <div className="absolute inset-0 z-0 w-full h-full flex justify-around">
                <img
                    src={hero}
                    alt="Warkas Factory"
                    className="absolute md:right-70 h-full group-hover:scale-105 transition-transform duration-1000 ease-out"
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
                        { label: t.nav.blog }
                    ]}
                />

                {/* Başlık Grubu */}
                <div className="max-w-3xl">
                    <h1 className="text-4xl md:text-5xl font-heading text-white leading-tight mb-4">
                        {t.blogHero.title.split(' ')[0]} <span className="text-transparent bg-clip-text bg-gradient-to-r from-main-yellow to-yellow-700">{t.blogHero.title.split(' ')[1]}</span>
                    </h1>

                    <p className="text-gray-300 text-lg font-text max-w-xl border-l-4 border-main-yellow pl-4 leading-relaxed">
                        {t.blogHero.desc}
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

export default BlogHero;