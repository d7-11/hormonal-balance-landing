import React, { useState, useEffect } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import authorImage from '@/assets/images/author_hero.png';
import { motion } from 'motion/react';

export function HeroSection() {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();
    setCurrentDate(
      `${day.toString().padStart(2, '0')}.${month
        .toString()
        .padStart(2, '0')}.${year}`
    );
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
    <section className="relative overflow-hidden bg-background">
  
      {/* Фон з фото */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${authorImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
  
      {/* Темний wellness-overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 backdrop-blur-[2px]" />
  
      {/* Контент */}
      <div className="relative z-10 px-6 py-12 max-w-md mx-auto text-white">
  
        {/* Верхні бейджі */}
        <div className="flex flex-col items-center gap-3 mb-6">
          <div className="px-4 py-2 text-xs uppercase tracking-widest rounded-full bg-white/15 backdrop-blur-md border border-white/20">
            Старт {currentDate}
          </div>
  
          <div className="px-4 py-2 text-xs uppercase tracking-widest rounded-full bg-white/10 backdrop-blur-md border border-white/20">
            Доступ назавжди
          </div>
        </div>
  
        {/* Заголовок */}
        <h1 className="text-4xl font-bold leading-tight text-center mb-6">
          ГОРМОНАЛЬНИЙ БАЛАНС
          <br />
          8+ ТИЖНІВ
        </h1>
  
        {/* Benefits */}
        <div className="space-y-3 mb-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="
                flex items-start gap-3
                p-4
                rounded-2xl
                bg-white/10
                backdrop-blur-xl
                border border-white/20
                shadow-xl
              "
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                <Check className="w-4 h-4 text-white" strokeWidth={3} />
              </div>
  
              <span className="text-base font-medium leading-snug">
                {benefit}
              </span>
            </motion.div>
          ))}
        </div>
  
        {/* Ціна */}
        <div className="text-center mb-6">
          <div className="flex justify-center items-end gap-3">
            <span className="text-4xl font-bold">
              1399 грн
            </span>
            <span className="text-sm line-through opacity-70">
              2500 грн
            </span>
          </div>
  
          <p className="text-xs mt-1 opacity-80">
            Спеціальна ціна до 8 березня
          </p>
        </div>
  
        {/* Опис */}
        <p className="text-sm text-center opacity-90 leading-relaxed mb-8">
          Системна програма для жінок з гіпотиреозом та АІТ.
          Відновлення через харчування, рух і підтримку щитоподібної залози.
        </p>
  
        {/* CTA */}
        <button
          onClick={scrollToBottom}
          className="
            relative
            w-full
            py-5
            rounded-full
            text-xl
            font-semibold
            bg-white
            text-brand-primary
            shadow-2xl
            transition-all duration-300
            hover:scale-[1.03]
            active:scale-95
          "
        >
          Почати програму сьогодні
        </button>
  
        <p className="text-[11px] text-center mt-3 opacity-70">
          Довічний доступ • Безпечне навантаження • Telegram-підтримка
        </p>
  
      </div>
    </section>
  );
}