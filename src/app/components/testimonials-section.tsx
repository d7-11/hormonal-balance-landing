import { Star } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { AnimatedCounter } from './animated-counter';
import React from 'react';

export function TestimonialsSection() {
  const statsRef = useRef(null);
  const isStatsInView = useInView(statsRef, { once: true, amount: 0.3 });

  const testimonials = [
    {
      name: 'Оксана',
      age: 34,
      diagnosis: 'АІТ, 3 роки',
      quote: 'Перші 2 тижні я скептично ставилась, бо вже мала досвід самостійних спроб корегування ваги. Але коли побачила, що набряки справді йдуть — повірила. Через 8 тижнів я -6 см в талії і -4,5 кг. І це без голодування.',
      results: ['-6 см талія', '-4,5 кг', 'Набряки зникли']
    },
    {
      name: 'Анастасія',
      age: 41,
      diagnosis: 'Гіпотиреоз, 5 років',
      quote: 'Я перестала боятись їжі. Раніше кожен прийом їжі для мене був стрес. Тепер я їм без остраху, бо не боюсь помилитись і переїсти норму. Перестала "досипати" вранці. Вага почала йти, а головне — легкі вправи стали для мене рутиною дня, і я відчуваю себе живою.',
      results: ['-3 кг', 'Енергія повернулась', 'Покращився сон']
    },
    {
      name: 'Софія',
      age: 37,
      diagnosis: 'АІТ + інсулінорезистентність',
      quote: 'Це перша програма, де мене не змушують бігати годинами. Силові + харчування = і я нарешті побачила форму.',
      results: ['-7 см стегна', 'Покращення самопочуття', 'Більше енергії']
    }
  ];

  const stats = [
    { value: 47, suffix: '+', label: 'жінок пройшли програму' },
    { value: 72, suffix: '%', label: 'зменшили набряки' },
    { value: 67, suffix: '%', label: 'покращили сон' },
    { value: 59, suffix: '%', label: 'зменшили об\'єми' },
    { value: 83, suffix: '%', label: 'підвищили енергію' }
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 
            className="text-3xl tracking-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            ВОНИ ТЕПЕРІШНІ
          </h2>
          <p className="text-lg text-gray-600 mx-auto">
            Історії жінок, які вийшли з того самого кола
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              className="bg-milk rounded-2xl p-8 space-y-6 hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              {/* Rating */}
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                  key={i} 
                  className="w-5 h-5 text-brand-accent-pamkin" 
                  fill="currentColor" 
                  stroke="none"
                />
                ))}
              </div>

              {/* Quote */}
              <p className="leading-relaxed italic" style={{ color: 'var(--text-secondary)' }}>
                "{testimonial.quote}"
              </p>

              {/* Results */}
              <div className="flex flex-wrap gap-2">
                {testimonial.results.map((result, idx) => (
                  <div 
                    key={idx}
                    className="bg-primary-opacity-10 text-brand-primary px-3 py-1 rounded-full text-sm"
                  >
                    {result}
                  </div>
                ))}
              </div>

              {/* Author */}
              <div className="pt-4 border-t border-gray-200">
                <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{testimonial.name}, {testimonial.age}</p>
                <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>{testimonial.diagnosis}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div 
          ref={statsRef}
          className="rounded-3xl p-10 relative overflow-hidden"
          style={{ background: 'linear-gradient(to bottom right, var(--brand-primary), var(--brand-primary-light), var(--brand-primary))' }}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white-opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white-opacity-10 rounded-full blur-3xl"></div>
          
          <h3 
            className="text-2xl text-white text-center mb-12 relative z-10"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Результати в цифрах
          </h3>

          <div className="grid grid-cols-2 gap-8 relative z-10">
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={isStatsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <AnimatedCounter
                  end={stat.value}
                  suffix={stat.suffix}
                  duration={2.5}
                  className="text-4xl text-white mb-2 font-bold"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                />
                <p className="text-white/80 text-sm">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}