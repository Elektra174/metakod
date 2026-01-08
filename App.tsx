
import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Brain, 
  Target, 
  Cpu, 
  ShieldCheck, 
  Activity, 
  ChevronRight,
  Play,
  FileText,
  Volume2,
  Lock,
  Network
} from 'lucide-react';

// --- Компоненты ---

const LiquidGoldButton: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <button className={`relative group overflow-hidden bg-liquid-gold text-obsidian font-display font-black py-5 px-10 rounded-sm tracking-widest uppercase transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_40px_rgba(212,175,55,0.5)] active:scale-95 ${className}`}>
    <span className="relative z-10 flex items-center justify-center gap-3">
      {children}
    </span>
    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
  </button>
);

const SectionTitle: React.FC<{ children: React.ReactNode; subtitle?: string }> = ({ children, subtitle }) => (
  <div className="mb-16 text-center">
    <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter text-white mb-4">
      {children}
    </h2>
    {subtitle && <p className="text-gold font-mono tracking-[0.3em] text-sm uppercase opacity-70">{subtitle}</p>}
    <div className="w-24 h-1 bg-gold mx-auto mt-6 opacity-50"></div>
  </div>
);

const Step: React.FC<{ number: string; title: string; description: string; icon: React.ReactNode }> = ({ number, title, description, icon }) => (
  <div className="relative group p-10 bg-matte border border-gold/10 hover:border-gold/40 transition-all duration-500 rounded-lg overflow-hidden gold-border-glow">
    <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
      <span className="text-9xl font-black font-display italic text-gold">{number}</span>
    </div>
    <div className="mb-8 text-gold group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-2xl font-display font-bold text-white mb-6 uppercase tracking-tight group-hover:text-gold transition-colors">
      {title}
    </h3>
    <p className="text-gray-400 leading-relaxed font-light text-base">
      {description}
    </p>
  </div>
);

const ScientificIcon: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
  <div className="flex flex-col items-center justify-center p-8 border border-white/5 bg-matte/40 rounded-xl text-center hover:bg-gold/5 transition-all duration-300 group">
    <Activity className="text-gold/40 group-hover:text-gold mb-4 w-6 h-6 transition-colors" />
    <span className="text-white text-lg font-bold mb-1 tracking-tight">{title}</span>
    <span className="text-gold/60 text-[10px] uppercase tracking-[0.2em] font-medium">{subtitle}</span>
  </div>
);

// --- Основное приложение (Один контейнер-wrapper для Elementor) ---

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="metaformula-root min-h-screen font-sans bg-[#0A0A0A] text-gray-200 selection:bg-gold selection:text-obsidian antialiased overflow-x-hidden">
      
      {/* Навигация */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-obsidian/90 backdrop-blur-md py-4 border-b border-gold/10' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gold flex items-center justify-center rounded-sm shadow-[0_0_15px_rgba(212,175,55,0.3)]">
              <Cpu size={22} className="text-obsidian" />
            </div>
            <span className="font-display font-black tracking-tighter text-2xl text-white uppercase">МЕТАФОРМУЛА<span className="text-gold">КОД</span></span>
          </div>
          <div className="hidden md:flex gap-10 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">
            <a href="#problem" className="hover:text-gold transition-colors">Проблема</a>
            <a href="#pillars" className="hover:text-gold transition-colors">Протокол</a>
            <a href="#offer" className="hover:text-gold transition-colors">Активация</a>
          </div>
        </div>
      </nav>

      {/* Герой-секция (Hero Section) */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-8 overflow-hidden">
        {/* Анимированный фон */}
        <div className="absolute inset-0 z-0 opacity-25 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=2000" 
            alt="Нейронная сеть" 
            className="w-full h-full object-cover filter grayscale mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-transparent to-[#0A0A0A]"></div>
        </div>

        <div className="relative z-10 max-w-6xl text-center">
          <div className="inline-block px-5 py-1.5 mb-10 border border-gold/30 bg-gold/10 rounded-full animate-pulse">
            <span className="text-gold text-[10px] md:text-xs font-bold uppercase tracking-[0.4em]">НЕЙРО-ИНЖЕНЕРИЯ // V.3.1</span>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-display font-black text-white mb-8 uppercase tracking-tighter leading-[0.85]">
            КОД МЕТАФОРМУЛЫ: <br/>
            <span className="bg-clip-text text-transparent bg-liquid-gold animate-shine">РЕФАКТОРИНГ</span> <br/>
            ИДЕНТИЧНОСТИ
          </h1>
          
          <p className="max-w-3xl mx-auto text-xl md:text-2xl text-gray-400 mb-14 leading-relaxed font-light">
            Перестань сливать 80% ресурсов мозга вхолостую. <br className="hidden md:block" /> 
            Инженерная настройка твоей нейрофизиологии <span className="text-white font-medium italic underline decoration-gold/40">за 60 минут.</span>
          </p>

          <div className="flex flex-col items-center gap-8">
            <a href="#offer">
              <LiquidGoldButton>
                АКТИВИРОВАТЬ КОД <ChevronRight size={22} />
              </LiquidGoldButton>
            </a>
            <div className="text-[10px] uppercase tracking-[0.4em] text-gray-500 font-bold border-l border-gold/30 pl-6 py-2 text-left">
              Специальное предложение: 990 рублей <br/> <span className="text-[9px] text-gold/60 font-normal italic lowercase">вместо 4 900 ₽</span>
            </div>
          </div>
        </div>
      </section>

      {/* Проблема (Биологический баг) */}
      <section id="problem" className="py-32 px-8 bg-matte/30 relative border-y border-white/5">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <SectionTitle subtitle="Когнитивная энтропия">Биологический баг: <br/><span className="text-gold/80">Куда уходят силы?</span></SectionTitle>
            <div className="space-y-8 text-gray-400 text-lg leading-relaxed">
              <p>
                Твой мозг — самый энергозатратный орган, потребляющий 20% энергии тела. Но для высокоинтеллектуальных людей («головастиков») есть критическая системная ошибка:
              </p>
              <div className="p-8 border-l-4 border-gold bg-gold/5 rounded-r-xl shadow-2xl">
                <p className="text-white font-bold text-xl mb-4 italic leading-tight">
                  80% этой энергии сжигается Сетью Пассивного Режима (DMN) на фоновый «шум» и руминацию.
                </p>
                <p className="text-sm opacity-80 leading-relaxed">
                  Когда ты застрял в режиме «Пассажира», твой мозг работает как сервер под DDoS-атакой собственных мыслей, превращая потенциал в тревогу и стагнацию.
                </p>
              </div>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-gold/10 rounded-2xl blur-3xl group-hover:bg-gold/20 transition-all duration-1000"></div>
            <div className="relative rounded-2xl overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl">
               <img 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200" 
                alt="Системная перегрузка" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-6 left-6 font-mono text-[10px] text-gold/70 bg-black/80 backdrop-blur-md p-4 rounded border border-gold/20">
                <p>&gt; ВНИМАНИЕ: ПЕРЕГРУЗКА_DMN_ОБНАРУЖЕНА</p>
                <p>&gt; УТЕЧКА_ЭНЕРГИИ: 82.4% [КРИТИЧЕСКИ]</p>
                <p>&gt; СТАТУС: РЕЖИМ_ПАССАЖИРА_АКТИВЕН</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Решение (Три столпа) */}
      <section id="pillars" className="py-32 px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Протокол Нейро-Инженерии">Мета-Протокол</SectionTitle>
          
          <div className="grid md:grid-cols-3 gap-10">
            <Step 
              number="01"
              icon={<Lock size={40} />}
              title="Дешифровка DMN"
              description="Остановка мыслительной жвачки и высвобождение «темной энергии» мозга. Блокировка фонового шума для полной концентрации на задачах."
            />
            <Step 
              number="02"
              icon={<Network size={40} />}
              title="Смена Доминанты"
              description="Технология академика Ухтомского для создания нового очага возбуждения (Мета-маяка), автоматически перехватывающего управление."
            />
            <Step 
              number="03"
              icon={<Target size={40} />}
              title="Соматическая прошивка"
              description="Bottom-Up подход: фиксация изменений на уровне нейронных связей через тело. Прошивка новых состояний в архитектуру личности."
            />
          </div>
        </div>
      </section>

      {/* Научный фундамент */}
      <section className="py-24 px-8 bg-obsidian">
        <div className="max-w-6xl mx-auto border-t border-white/5 pt-24">
          <p className="text-center text-[10px] font-black uppercase tracking-[0.5em] text-gray-500 mb-16 italic">Протокол Научной Верификации</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <ScientificIcon title="Affect Labeling" subtitle="Торможение амигдалы" />
            <ScientificIcon title="Memory Reconsolidation" subtitle="Перезапись реакций" />
            <ScientificIcon title="RAS Tuning" subtitle="Настройка РАС" />
          </div>
        </div>
      </section>

      {/* Предложение (Оффер) */}
      <section id="offer" className="py-32 px-8 relative">
        <div className="max-w-5xl mx-auto">
          <div className="relative group p-1 bg-gradient-to-br from-gold/40 via-gold/5 to-gold/40 rounded-[2.5rem] overflow-hidden shadow-2xl">
            <div className="bg-[#111] p-10 md:p-20 rounded-[2.4rem] flex flex-col lg:flex-row gap-16 items-center">
              <div className="w-full lg:w-1/2">
                <div className="relative aspect-video rounded-2xl overflow-hidden border border-gold/20 mb-8 group shadow-2xl bg-black">
                  <img 
                    src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800" 
                    alt="Видео-практикум превью" 
                    className="w-full h-full object-cover grayscale opacity-60 group-hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-obsidian/40 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-gold/90 flex items-center justify-center text-obsidian shadow-[0_0_30px_rgba(212,175,55,0.6)] animate-pulse">
                      <Play fill="currentColor" size={32} />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-5">
                   <div className="flex items-center gap-4 text-sm text-gray-400">
                      <ShieldCheck size={20} className="text-gold" />
                      <span className="font-medium tracking-tight">4K Кинематографическая практика</span>
                   </div>
                   <div className="flex items-center gap-4 text-sm text-gray-400">
                      <Volume2 size={20} className="text-gold" />
                      <span className="font-medium tracking-tight">Бинауральный звук (4Гц / 40Гц)</span>
                   </div>
                   <div className="flex items-center gap-4 text-sm text-gray-400">
                      <FileText size={20} className="text-gold" />
                      <span className="font-medium tracking-tight">PDF: Руководство по отладке идентичности</span>
                   </div>
                </div>
              </div>
              
              <div className="w-full lg:w-1/2 text-center lg:text-left">
                <h3 className="text-4xl md:text-5xl font-display font-black text-white uppercase tracking-tighter mb-6 leading-tight">
                  Видео-практикум <br/>
                  <span className="text-gold">Код Метаформулы</span>
                </h3>
                <p className="text-gray-400 mb-10 text-lg font-light italic leading-relaxed">
                  Единственная практика, которая работает с фундаментом твоих реакций, а не с их последствиями.
                </p>
                
                <div className="mb-12">
                  <div className="flex items-baseline justify-center lg:justify-start gap-4">
                    <span className="text-6xl font-display font-black text-white">990 ₽</span>
                    <span className="text-2xl text-gray-600 line-through">4 900 ₽</span>
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold mt-3">Единоразовый платеж // Доступ навсегда</p>
                </div>

                <LiquidGoldButton className="w-full">
                  АКТИВИРОВАТЬ КОД
                </LiquidGoldButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Подвал (Footer) */}
      <footer className="py-20 px-8 border-t border-white/5 text-center">
        <div className="flex flex-col items-center gap-6 opacity-30 hover:opacity-100 transition-opacity duration-500">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gold flex items-center justify-center rounded-sm">
              <Cpu size={16} className="text-obsidian" />
            </div>
            <span className="font-display font-black tracking-tighter text-lg text-white uppercase">МЕТАФОРМУЛА<span className="text-gold">КОД</span></span>
          </div>
          <p className="text-[10px] text-gray-500 uppercase tracking-[0.5em] font-bold">
            © 2024 ИНЖЕНЕРИЯ НЕЙРОСОСТОЯНИЙ. Все системы работают штатно.
          </p>
        </div>
      </footer>

      {/* Эффект зернистости (Noise/Grain) */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[9999] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    </div>
  );
}
