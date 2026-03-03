import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import skinImage from '@/assets/images/glowSkin.jpeg';
import hairImage from '@/assets/images/hair.jpeg';
import sleepImage from '@/assets/images/sleep.jpeg';
import React from 'react';

export function VisualResultsSection() {
  const results = [
    {
      image: skinImage,
      title: 'Сяюча шкіра',
      description: 'Коли гормони в балансі, — це видно на обличчі. Менше запалень, більше сяйва.',
      gradientStyle: { background: 'var(--gradient-accent-warm)' }
    },
    {
      image: hairImage,
      title: 'Здорове волосся',
      description: 'Правильне харчування та баланс щитоподібної залози повертають силу і блиск.',
      gradientStyle: { background: 'var(--gradient-primary-br)' }
    },
    {
      image: sleepImage,
      title: 'Якісний відпочинок',
      description: 'Стабільний сон — основа відновлення. Коли тіло відпочиває, воно може відновлюватись і самостійно стабілізуватись.',
      gradientStyle: { background: 'linear-gradient(to bottom right, var(--brand-primary), var(--brand-primary-light))' }
    }
  ];

  return (
    <section className="py-20" style={{ background: 'var(--gradient-background-subtle)' }}>
      <div className="mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <motion.div
            className="inline-flex items-center gap-2 bg-primary-opacity-10 text-brand-primary px-4 py-2 rounded-full mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium uppercase tracking-wide">Візуальні зміни</span>
          </motion.div>
          
          <h2 
            className="text-3xl tracking-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            РЕЗУЛЬТАТИ, ЯКІ ВИДНО
          </h2>
          <p className="text-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Гормональний баланс впливає на все — від шкіри до енергії
          </p>
        </div>

        <div className="gap-8">
          {results.map((result, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              {/* Image Container */}
              <div className="relative rounded-3xl overflow-hidden aspect-[3/4] mb-6">
                <motion.img
                  src={result.image}
                  alt={result.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-300" style={result.gradientStyle}></div>
                
                {/* Floating badge */}
                <motion.div
                  className="absolute top-6 right-6 bg-white-opacity-95 backdrop-blur-sm rounded-full px-4 py-2"
                  style={{ boxShadow: 'var(--shadow-lg)' }}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                >
                  <Sparkles className="w-5 h-5 text-brand-primary" />
                </motion.div>
              </div>

              {/* Text Content */}
              <div className="space-y-3">
                <h3 
                  className="text-2xl tracking-tight"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {result.title}
                </h3>
                <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {result.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="inline-block bg-brand-primary-light text-white px-8 py-4 rounded-2xl" style={{ boxShadow: 'var(--shadow-lg)' }}>
            <p className="text-lg">
              <strong>Твоє тіло знає, як відновитися.</strong> Подаруй собі систему.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}