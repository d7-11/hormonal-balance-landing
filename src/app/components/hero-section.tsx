import React, { useState, useEffect } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import authorImage from '@/assets/images/author_hero.png';
import { motion } from 'motion/react';

export function HeroSection() {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const today = new Date();

    const formattedDate = today.toLocaleDateString('uk-UA', {
      day: 'numeric',
      month: 'long',
    });

    setCurrentDate(formattedDate);
  }, []);

  const benefits = [
    '8+ тижнів відновлення',
    '18 відео інструкцій',
    'Гормональне кето-меню',
    'Підходить при гіпо- та гіперфункції, АІТ'
  ];

  const scrollToBottom = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  return (
    <section className="bg-background text-forground">
      <div className="">

        {/* Банер */}
        <div className="text-center pt-6">
          <div className="inline-block bg-brand-accent-pamkin text-white text-xs px-2 mx-2  py-2 rounded-full uppercase tracking-wide">
            СТАРТ {currentDate}
          </div>
          <div className="inline-block bg-brand-primary-light text-white text-xs px-2 mx-2  py-2 rounded-full uppercase tracking-wide">
            Доступ назавжди
          </div>
        </div>
        

        {/* Заголовок */}
        <h1 className="py-2 text-3xl text-color-primary font-semibold leading-tight text-center text-brand-primary">
          ГОРМОНАЛЬНИЙ БАЛАНС 8+ ТИЖНІВ
        </h1>

        {/* 2 колонки */}
        <div
          className="
            relative
            grid grid-cols-2
            items-start
            p-6
            rounded-3xl
            overflow-hidden
          "
          style={{
            backgroundImage: `url(${authorImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >

          {/* Ліва колонка */}
          <div className="space-y-4">
          </div>

            {/* Benefits */}
            <div className="space-y-2 mt-60">

            {benefits.map((benefit, index) => (
              <motion.div 
                key={index} 
                className="flex items-start gap-3 bg-white/70 backdrop-blur-md p-2 rounded-2xl shadow-sm"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
              >
                <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br from-brand-primary to-brand-primary-light flex items-center justify-center shadow-md">
            <Check className="w-4 h-4 text-white" strokeWidth={3} />
            </div>
                <span className="text-primary font-medium text-base text-xs ">{benefit}</span>
              </motion.div>
            ))}
{/* Ціна */}
<div className="flex flex-col items-center">

<div className="
  px-2
  rounded-2xl
  bg-white/80
  backdrop-blur-md
  border border-white/40
  shadow-[0_10px_40px_rgba(244,64,48,0.25)]
">

  <div className="p-2 flex items-end gap-3">

    <span className="text-4xl font-semibold text-brand-accent-pamkin">
      1399 грн
    </span>

    <span className="text-sm line-through text-text-tertiary">
      2500 грн
    </span>

  </div>

</div>



</div>
            </div>
                      
                    </div>
            
        
                {/* CTA */}
                <div className="pt-2">
                <button
                    onClick={scrollToBottom}
                    className="
                      liquid-glass
                      relative
                      w-full
                      flex items-center justify-center gap-3
                      px-6 py-5
                      rounded-full
                      text-xl
                      font-semibold
                      text-white
                      bg-brand-accent-pamkin/90
                      border border-white/30
                      shadow-2xl
                      transition-all duration-300
                      hover:scale-[1.02]
                      active:scale-95
                    "
                  >
                <span className="relative z-10">
                  Почати програму
                </span>

                  <ArrowRight className="w-5 h-5 relative z-10" />
                  </button>
                 
        </div>

            {/* Опис */}
            <p className="mt-4 mb-4 text-sm text-text-secondary text-center max-w-md mx-auto leading-relaxed">
              Системна програма для жінок <br/>з гіпотиреозом та АІТ
            </p>
              </div>
            </section>
          );
        }