
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { ArrowRight, Info } from 'lucide-react';
import { categories, products, type CategoryId } from '../../data/products';
import { useSearchParams, Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';



// --- SADE & ŞIK (SOFT FADE UP) ANİMASYON ---

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
        }
    },
    exit: {
        opacity: 0,
        transition: { duration: 0.2 }
    }
};

const cardVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 20,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeOut"
        }
    },
    exit: {
        opacity: 0,
        y: 10,
        transition: { duration: 0.2 }
    }
};

function ProductShowcase() {
    const { t, locale } = useLanguage();
    const [searchParams, setSearchParams] = useSearchParams();
    const activeCategory = (searchParams.get('category') as CategoryId) || 'tum';
    
    const setActiveCategory = (cat: CategoryId) => {
        if (cat === 'tum') {
            setSearchParams({});
        } else {
            setSearchParams({ category: cat });
        }
    };
    const filteredProducts = activeCategory === 'tum'
        ? products
        : products.filter(p => p.categoryId === activeCategory);

    return (
        <section className="py-20 bg-gray-50 min-h-screen">
            <div className="container mx-auto px-6">

                <div className="flex flex-col lg:flex-row gap-12">

                    {/* SIDEBAR */}
                    <aside className="w-full lg:w-1/4 shrink-0">
                        <div className="bg-white rounded-xl shadow-lg shadow-gray-200/50 border border-gray-100 p-6 sticky top-24 z-20">
                            <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-4">
                                <h3 className="font-heading text-lg font-bold text-gray-800">{t.productShowcase.title}</h3>
                            </div>
                            <div className="space-y-2">
                                {categories.map((cat) => {
                                    const count = cat.id === 'tum' ? products.length : products.filter(p => p.categoryId === cat.id).length;
                                    const isActive = activeCategory === cat.id;
                                    return (
                                        <button
                                            key={cat.id}
                                            onClick={() => setActiveCategory(cat.id)}
                                            className={`w-full flex items-center justify-between p-3 rounded-lg transition-all duration-300 group ${isActive ? 'bg-black text-white shadow-md transform scale-105' : 'bg-gray-50 text-gray-600 hover:bg-main-yellow hover:text-black'
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <span className="font-heading text-sm tracking-wide font-bold">{cat.name[locale]}</span>
                                            </div>
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-500 group-hover:bg-black/10 group-hover:text-black'}`}>
                                                {count}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* SIDEBAR ALT BANNER */}
                            <div className="mt-8 p-6 bg-[#111] rounded-xl text-center relative overflow-hidden group">
                                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#fdb92a 1px, transparent 1px)', backgroundSize: '10px 10px' }}></div>
                                <h4 className="text-white font-heading text-lg mb-2 relative z-10">{t.productShowcase.specialProject}</h4>
                                <p className="text-gray-400 text-xs mb-4 relative z-10 leading-relaxed">{t.productShowcase.specialDesc}</p>

                                {/* DEĞİŞİKLİK: TEKLİF İSTEYİN BUTONU */}
                                <Link
                                    to="/contact"
                                    className="w-full py-3 rounded-lg bg-main-yellow text-black font-heading text-xs font-bold flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all duration-300 relative z-10 shadow-lg shadow-yellow-500/20"
                                >
                                    {t.productShowcase.requestQuote} <ArrowRight size={14} />
                                </Link>
                            </div>
                        </div>
                    </aside>

                    {/* GRID ALANI */}
                    <div className="w-full lg:w-3/4">

                        <div className="mb-6 flex items-center justify-between bg-white p-4 rounded-lg border border-gray-100 shadow-sm relative z-10">
                            <h2 className="text-xl font-heading text-gray-800">
                                {categories.find(c => c.id === activeCategory)?.name?.[locale] || t.productShowcase.title}
                            </h2>
                            <span className="text-xs font-bold text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                                {filteredProducts.length} {t.productShowcase.results}
                            </span>
                        </div>

                        <motion.div
                            key={activeCategory}
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-0"
                        >
                            <AnimatePresence mode='wait'>
                                {filteredProducts.map((product) => (
                                    // motion.div: Animasyon Kutusu
                                    <motion.div
                                        key={product.id}
                                        layout
                                        variants={cardVariants}
                                        className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-main-yellow shadow-sm hover:shadow-xl hover:shadow-yellow-500/10 transition-all duration-300 h-full"
                                    >
                                        {/* DEĞİŞİKLİK: Link, tüm içeriği kaplıyor */}
                                        <Link to={`/product/${product.id}`} className="flex flex-col h-full cursor-pointer">

                                            {/* Resim */}
                                            <div className="relative h-52 bg-gradient-to-b from-gray-50 to-gray-100 overflow-hidden flex items-center justify-center">
                                                <img
                                                    src={product.image}
                                                    alt={product.title[locale]}
                                                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                                                />
                                                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm border border-gray-200 text-gray-600 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider shadow-sm">
                                                    {categories.find(c => c.id === product.categoryId)?.name?.[locale]}
                                                </div>
                                            </div>

                                            {/* İçerik */}
                                            <div className="p-5 flex flex-col flex-grow relative">
                                                <h3 className="font-heading text-md text-gray-900 mb-2 line-clamp-1 group-hover:text-main-yellow transition-colors">
                                                    {product.title[locale]}
                                                </h3>
                                                <p className="text-gray-500 text-xs font-text font-medium mb-4 line-clamp-2 leading-relaxed h-8">
                                                    {product.shortDesc[locale]}
                                                </p>
                                                <div className="mt-auto mb-5 p-2 bg-gray-50 rounded border border-gray-100 flex items-center gap-2">
                                                    <Info size={14} className="text-main-yellow shrink-0" />
                                                    <span className="text-[10px] font-bold text-gray-600 uppercase truncate">
                                                        {product.specs.axle?.[locale] || t.productShowcase.standardEq}
                                                    </span>
                                                </div>

                                                {/* Görsel Buton (Artık Link değil, sadece görsel) */}
                                                <div className="w-full py-3 rounded-lg bg-black text-white font-heading text-xs font-bold flex items-center justify-center gap-2 group-hover:bg-main-yellow group-hover:text-black transition-all duration-300 shadow-lg shadow-black/10">
                                                    {t.productShowcase.viewDetails}
                                                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default ProductShowcase;