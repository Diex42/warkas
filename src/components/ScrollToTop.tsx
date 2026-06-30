import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  // location nesnesini ve key'i alıyoruz.
  // key: Aynı sayfaya tekrar tıklandığında değişir, böylece efekt tekrar çalışır.
  const { pathname, state, key } = useLocation();

  useEffect(() => {
    // 1. Durum: Ürünler sayfasına kategori filtresiyle gelindiyse
    if (pathname === '/product' && state && (state as any).category) {
      
      // DOM'un hazır olması için minik gecikme
      setTimeout(() => {
        const element = document.getElementById('product-showcase');
        
        if (element) {
          // HEADER PAYI AYARI (OFFSET)
          // Elementin sayfanın en tepesine olan mesafesini alıyoruz.
          const elementPosition = element.getBoundingClientRect().top + window.scrollY;
          
          // Ne kadar yukarıda durmasını istiyorsan bu değeri artır.
          // Örn: Header yüksekliğin 80px ise, 120-150px arası idealdir.
          const offset = 140; 

          window.scrollTo({
            top: elementPosition - offset, // Hedef konumdan 140px yukarıya git
            behavior: 'smooth'
          });
        }
      }, 100);
      
    } 
    // 2. Durum: Normal sayfa değişimi veya aynı sayfaya tıklama
    else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }, [pathname, state, key]); // 'key' ekleyerek aynı linke tıklamayı da yakalıyoruz

  return null;
};

export default ScrollToTop;