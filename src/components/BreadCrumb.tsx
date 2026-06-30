import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';


interface BreadCrumbItem {
  label: string;  
  link?: string; 
}

interface BreadCrumbProps {
  items: BreadCrumbItem[]; 
  textColor?: string;
}

function BreadCrumb ({ items, textColor = 'text-white' }: BreadCrumbProps)  {
  return (
    <div className={`flex items-center flex-wrap gap-2 text-xs md:text-sm font-text tracking-wider  animate-fade-in ${textColor}`}>
      
      {/* 1. ANASAYFA İKONU (Sabit) */}
      <Link to="/" className="hover:text-main-yellow transition-colors opacity-80 hover:opacity-100 flex items-center">
        <Home size={16} className="mb-1" />
      </Link>

      {/* 2. LİSTE ELEMANLARI DÖNGÜSÜ */}
      {items.map((item, index) => {
        // Son eleman mı kontrol et (Son eleman kalın ve link verilemez olur)
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={index}>
            
            {/* Araya Ok İşareti Koy */}
            <ChevronRight size={14} className="opacity-50" />

            {/* Eleman Linkli mi, Düz Yazı mı? */}
            {item.link && !isLast ? (
              // Eğer linki varsa ve son eleman değilse -> Tıklanabilir Link
              <Link 
                to={item.link} 
                className="hover:text-main-yellow transition-colors opacity-80 hover:opacity-100"
              >
                {item.label}
              </Link>
            ) : (
              // Linki yoksa veya son elemansa -> Kalın Yazı (Aktif Sayfa)
              <span className="font-bold opacity-100">
                {item.label}
              </span>
            )}

          </React.Fragment>
        );
      })}
      
    </div>
  );
};

export default BreadCrumb;