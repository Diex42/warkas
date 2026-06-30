import { useEffect} from 'react';
import { useParams, Link } from 'react-router-dom';
import { products, categories } from '../../data/products'; 
import BreadCrumb from '../BreadCrumb'
import { CheckCircle2, FileText, Phone, ArrowRight, Truck, ShieldCheck, Ruler, Settings } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

function ProductDetail() {
  const { id } = useParams<{ id: string }>(); // URL'den ID'yi al
  const { t, locale } = useLanguage();

  // ID'ye göre ürünü bul
  const product = products.find((p) => p.id === id);

  // Sayfa açıldığında en üste kaydır
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Ürün bulunamazsa hata veya yönlendirme göster
  if (!product) {
    return (
      <div className="h-screen flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl font-heading text-gray-800 mb-4">{t.productDetail.notFound}</h2>
        <Link to="/products" className="bg-main-yellow text-black px-6 py-3 rounded-lg font-bold">
          {t.productDetail.returnProducts}
        </Link>
      </div>
    );
  }

  // Kategori ismini bul (Breadcrumb için)
  const categoryName = categories.find(c => c.id === product.categoryId)?.name?.[locale] || "";

  return (
    <div className="bg-white min-h-screen pt-24 pb-20">
      
      {/* 1. ÜST KISIM: BREADCRUMB */}
      <div className="container mx-auto px-6 mb-8">
        <BreadCrumb 
          textColor="text-gray-500" 
          items={[
            { label: t.nav.product, link: '/product' }, // Geri dönülebilir link
            { label: categoryName, link: '/product' },
            { label: product.title[locale] } // Aktif sayfa
          ]} 
        />
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">

          {/* --- SOL TARAF: GÖRSEL GALERİSİ --- */}
          <div className="w-full lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gray-50 rounded-3xl border border-gray-100 p-8 lg:p-12 relative overflow-hidden group"
            >
              {/* Arka Plan Deseni */}
              <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
              
              {/* Ana Resim */}
              <img 
                src={product.image} 
                alt={product.title[locale]} 
                className="w-full h-auto object-contain drop-shadow-2xl transform group-hover:scale-105 transition-transform duration-700" 
              />

              {/* Rozet */}
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg shadow-sm border border-gray-100">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">{t.productDetail.category}</span>
                <span className="text-sm font-heading font-bold text-gray-900">{categoryName}</span>
              </div>
            </motion.div>

            {/* Thumbnail Alanı (Gelecekte çoklu resim olursa burası dolacak) */}
            <div className="flex gap-4 mt-6 overflow-x-auto pb-2">
               {[1, 2, 3].map((_, i) => (
                 <div key={i} className={`w-24 h-24 rounded-xl border-2 flex-shrink-0 cursor-pointer p-2 flex items-center justify-center bg-gray-50 ${i === 0 ? 'border-main-yellow' : 'border-transparent hover:border-gray-200'}`}>
                    <img src={product.image} alt="" className="w-full h-full object-contain opacity-80" />
                 </div>
               ))}
            </div>
          </div>

          {/* --- SAĞ TARAF: BİLGİ VE ÖZELLİKLER --- */}
          <div className="w-full lg:w-1/2">
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="text-3xl lg:text-5xl font-heading text-gray-900 mb-4 leading-tight">
                {product.title[locale]}
              </h1>
              
              <p className="text-gray-500 text-lg leading-relaxed mb-8 border-l-4 border-main-yellow pl-4">
                {product.shortDesc[locale]}
                {/* Kaynak: Warkas.com analizinden gelen özet açıklama */}
              </p>

              {/* Butonlar */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <a 
                  href="https://wa.me/905425424434" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex-1 bg-black text-white px-8 py-4 rounded-xl font-heading font-bold flex items-center justify-center gap-3 hover:bg-main-yellow hover:text-black transition-all shadow-xl shadow-black/10 group"
                >
                  <Phone size={20} />
                  {t.productDetail.getQuote}
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
                
                <button className="flex-1 border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-heading font-bold flex items-center justify-center gap-3 hover:border-black hover:text-black transition-all">
                  <FileText size={20} />
                  {t.productDetail.downloadCatalog}
                </button>
              </div>

              {/* Teknik Özellik Tablosu */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-lg shadow-gray-200/50 overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex items-center gap-2">
                   <Settings className="text-main-yellow" size={20} />
                   <h3 className="font-heading text-lg font-bold text-gray-800">{t.productDetail.techSpecs}</h3>
                </div>
                
                <div className="divide-y divide-gray-100">
                  {/* Dinamik Özellik Listesi */}
                  <div className="grid grid-cols-1 md:grid-cols-2 p-6 gap-y-6 gap-x-12">
                     <FeatureRow label={t.productDetail.chassis} value={product.specs.chassis[locale]} icon={ShieldCheck} />
                     <FeatureRow label={t.productDetail.axle} value={product.specs.axle?.[locale] || ""} icon={Truck} />
                     <FeatureRow label={t.productDetail.suspension} value={product.specs.suspension?.[locale] || ""} icon={Settings} />
                     <FeatureRow label={t.productDetail.brake} value={product.specs.brake?.[locale] || ""} icon={CheckCircle2} />
                     <FeatureRow label={t.productDetail.tyre} value={product.specs.tyre?.[locale] || ""} icon={Ruler} />
                     <FeatureRow label={t.productDetail.electric} value={product.specs.electric?.[locale] || ""} icon={Settings} />
                  </div>
                  
                  {/* Varsa Ekstra Özellikler */}
                  {product.specs.extras && product.specs.extras[locale] && (
                    <div className="p-6 bg-yellow-50/30">
                      <span className="text-xs font-bold text-main-yellow uppercase tracking-wider block mb-2">{t.productDetail.extrasTitle}</span>
                      <p className="text-sm text-gray-700 font-medium leading-relaxed">
                        {product.specs.extras[locale]}
                      </p>
                    </div>
                  )}
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
};

// Yardımcı Bileşen: Özellik Satırı (Kod tekrarını önlemek için)
const FeatureRow = ({ label, value, icon: Icon }: { label: string, value: string, icon: any }) => (
  <div className="flex flex-col gap-1">
    <span className="text-xs text-gray-400 uppercase tracking-wider font-bold flex items-center gap-2">
      <Icon size={14} className="text-main-yellow" />
      {label}
    </span>
    <span className="text-sm font-bold text-gray-800 leading-snug">
      {value}
    </span>
  </div>
);

export default ProductDetail;