import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';

export function FinalCtaSection() {
  const benefits = [
    '8 тижнів чіткої системи',
    'Гормональне харчування',
    'Адаптивні тренування',
    'Підтримка в Telegram',
    'Довічний доступ',
    'Відеоінструкції'
  ];

  return (
    <section className="py-20 lg:py-32 relative overflow-hidden" style={{ background: 'linear-gradient(to bottom right, #0f463f, var(--brand-primary), var(--brand-primary-light))' }}>
      {/* Animated decorative elements */}
      <motion.div 
        className="absolute top-10 right-10 w-96 h-96 bg-white-opacity-10 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.15, 0.1]
        }}
        transition={{ 
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      ></motion.div>
      <motion.div 
        className="absolute bottom-10 left-10 w-96 h-96 rounded-full blur-3xl"
        style={{ backgroundColor: 'rgba(212, 165, 165, 0.1)' }}
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.15, 0.1]
        }}
        transition={{ 
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3
        }}
      ></motion.div>

      <div className="max-w-5xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          className="text-center space-y-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Main Headline */}
          <div className="space-y-6">
            <motion.div 
              className="inline-block bg-white-opacity-20 backdrop-blur-sm px-5 py-2 rounded-full text-white text-sm uppercase tracking-wide"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Обмежена кількість місць
            </motion.div>

            <h2 
              className="text-4xl md:text-5xl lg:text-6xl tracking-tight leading-tight text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              ГОТОВА ПОЧАТИ СВОЮ ТРАНСФОРМАЦІЮ?
            </h2>
            
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              8 тижнів системної роботи. Гормонально адаптоване харчування. Грамотні тренування. 
              Підтримка на кожному кроці.
            </p>
          </div>

          {/* Benefits List */}
          <motion.div 
            className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white-opacity-10 backdrop-blur-sm rounded-2xl p-6 text-white">
                <p className="text-lg font-medium">{benefit}</p>
              </div>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.div
            className="pt-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <motion.button 
              className="group inline-flex items-center gap-3 bg-white px-10 py-5 rounded-full hover:bg-gray-100 transition-all duration-300 text-lg font-medium"
              style={{ color: 'var(--brand-primary)', boxShadow: 'var(--shadow-2xl)' }}
              whileHover={{ scale: 1.05, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)" }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Приєднатись до програми</span>
            </motion.button>
            
            <p className="mt-6 text-white/80 text-sm">
              Довічний доступ до всіх матеріалів
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}