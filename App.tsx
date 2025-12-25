import React, { useState } from 'react';
import { Menu, X, Share2, Heart } from 'lucide-react';
import { RadioPlayer } from './components/RadioPlayer';
import { Section } from './components/Section';
import { QURAN_SCIENCES, TEXT_QURAN_LINKS } from './constants';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'إذاعة القرآن الكريم',
          text: 'استمع للقرآن الكريم بث مباشر واكتشف علوم القرآن.',
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing', error);
      }
    } else {
      alert('تم نسخ رابط الموقع');
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-islamic-dark text-white shadow-lg backdrop-blur-lg bg-opacity-95">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-islamic-gold rounded-lg flex items-center justify-center text-islamic-dark font-bold text-xl font-serif">
                ق
              </div>
              <div>
                <h1 className="text-xl font-bold font-serif leading-none">إذاعة القرآن الكريم</h1>
                <span className="text-xs text-islamic-gold/80">منهج حياة</span>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('home')} className="hover:text-islamic-gold transition-colors font-medium">الرئيسية</button>
              <button onClick={() => scrollToSection('sciences')} className="hover:text-islamic-gold transition-colors font-medium">علوم القرآن</button>
              <button onClick={() => scrollToSection('text-quran')} className="hover:text-islamic-gold transition-colors font-medium">المصحف</button>
              <button onClick={() => scrollToSection('about')} className="hover:text-islamic-gold transition-colors font-medium">عن الموقع</button>
              <button 
                onClick={handleShare}
                className="bg-islamic-gold/20 hover:bg-islamic-gold hover:text-islamic-dark px-4 py-2 rounded-full transition-all flex items-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                <span>مشاركة</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={toggleMenu} className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-islamic-primary border-t border-white/10">
            <div className="flex flex-col p-4 gap-4">
              <button onClick={() => scrollToSection('home')} className="text-right py-2 hover:bg-white/10 px-4 rounded-lg">الرئيسية</button>
              <button onClick={() => scrollToSection('sciences')} className="text-right py-2 hover:bg-white/10 px-4 rounded-lg">علوم القرآن</button>
              <button onClick={() => scrollToSection('text-quran')} className="text-right py-2 hover:bg-white/10 px-4 rounded-lg">المصحف</button>
              <button onClick={() => scrollToSection('about')} className="text-right py-2 hover:bg-white/10 px-4 rounded-lg">عن الموقع</button>
              <button onClick={handleShare} className="text-right py-2 hover:bg-white/10 px-4 rounded-lg flex items-center gap-2">
                <Share2 className="w-4 h-4" />
                مشاركة الموقع
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section with Radio */}
      <main className="flex-grow">
        <div id="home" className="relative bg-islamic-dark pt-12 pb-24 px-4 overflow-hidden">
          {/* Decorative Background Elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-islamic-primary/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-islamic-gold/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
          <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>

          <div className="container mx-auto max-w-4xl relative z-10">
            <div className="text-center mb-10">
              <span className="text-islamic-gold font-medium mb-2 block">بث مباشر ٢٤ ساعة</span>
              <h2 className="text-3xl md:text-5xl font-bold text-white font-serif mb-4 leading-tight">
                استمع إلى كلام الله
                <br />
                <span className="text-islamic-gold">بأعذب الأصوات</span>
              </h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
                منصة إسلامية متكاملة تتيح لك الاستماع إلى إذاعة القرآن الكريم المباشرة، مع باقة مختارة من علوم القرآن والتفاسير.
              </p>
            </div>

            <RadioPlayer />
          </div>
        </div>

        {/* Sciences Section */}
        <Section data={QURAN_SCIENCES} bgColor="bg-gray-50" />

        {/* Text Quran Section */}
        <Section data={TEXT_QURAN_LINKS} bgColor="bg-white" />

        {/* About / Info Section */}
        <section id="about" className="py-20 bg-islamic-dark text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
          <div className="container mx-auto px-4 max-w-6xl relative z-10">
            <div className="grid md:grid-cols-3 gap-10 text-center md:text-right">
              
              <div>
                <h3 className="text-xl font-bold text-islamic-gold font-serif mb-4">من نحن</h3>
                <p className="text-gray-300 leading-relaxed text-sm">
                  موقع خيري وقفي يهدف لنشر القرآن الكريم وعلومه، وتسهيل الوصول إلى المصادر الشرعية الموثوقة للمسلمين في كل مكان. نسأل الله أن يجعله في ميزان حسنات الجميع.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-islamic-gold font-serif mb-4">سياسة الخصوصية</h3>
                <p className="text-gray-300 leading-relaxed text-sm">
                  نحن نحترم خصوصيتك. هذا الموقع لا يجمع أي بيانات شخصية ولا يستخدم ملفات تعريف الارتباط التتبعية. الهدف هو الفائدة الخالصة لوجه الله تعالى.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-islamic-gold font-serif mb-4">تواصل معنا</h3>
                <p className="text-gray-300 leading-relaxed text-sm mb-4">
                  للاقتراحات أو التبليغ عن مشكلة في البث، يرجى مراسلتنا.
                </p>
                <a href="mailto:contact@example.com" className="inline-flex items-center gap-2 text-white hover:text-islamic-gold transition-colors">
                  <span className="underline">contact@example.com</span>
                </a>
              </div>

            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#011c15] text-gray-400 py-8 border-t border-white/5">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span>صمم بـ</span>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <span>لخدمة كتاب الله</span>
          </div>
          <p className="text-sm">
            © {new Date().getFullYear()} إذاعة القرآن الكريم. جميع الحقوق محفوظة.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;