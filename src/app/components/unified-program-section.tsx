import { motion } from 'motion/react';
import React from 'react';
import { Calendar, Dumbbell, Apple, MessageCircle, Clock, Video } from 'lucide-react';

import balanceImage from '@/assets/images/balance.jpeg';
import monsteraImage from '@/assets/images/montstera.jpeg';
import fitnessImage from '@/assets/images/power.jpeg';
import wellnessImage from '@/assets/images/yogamat.jpeg';

export function UnifiedProgramSection() {
  const phases = [
    {
      number: '01',
      title: 'Стабілізація',
      weeks: 'Тижні 1–2',
      focus: 'Знімаємо стрес з тіла',
      result: 'Менше набряків, стабільний ранок',
      image: balanceImage,
    },
    {
      number: '02',
      title: 'Активація',
      weeks: 'Тижні 3–4',
      focus: 'Мʼякий розгін метаболізму',
      result: 'Йдуть обʼєми, зʼявляється тонус',
      image: monsteraImage,
    },
    {
      number: '03',
      title: 'Формування сили',
      weeks: 'Тижні 5–6',
      focus: 'Будуємо мʼязову базу',
      result: 'Тіло змінюється, енергії більше',
      image: fitnessImage,
    },
    {
      number: '04',
      title: 'Закріплення',
      weeks: 'Тижні 7–8',
      focus: 'Перетворюємо систему на звичку',
      result: 'Підтримуєш форму без стресу',
      image: wellnessImage,
    }
  ];

  const systemBlocks = [
    {
      icon: Apple,
      title: 'Гормональне меню',
      description: 'Раціон + список продуктів + пояснення.'
    },
    {
      icon: Dumbbell,
      title: '18 вправ',
      description: 'Прогресія без виснаження.'
    },
    {
      icon: Video,
      title: 'Відеоінструкції',
      description: 'Техніка та пояснення.'
    },
    {
      icon: MessageCircle,
      title: 'Підтримка',
      description: 'Telegram + відповіді.'
    },
    {
      icon: Calendar,
      title: 'Чіткий план',
      description: 'Ти просто відкриваєш і робиш.'
    },
    {
      icon: Clock,
      title: 'Довічний доступ',
      description: 'Матеріали залишаються з тобою.'
    }
  ];

  return (
    <section className="py-16">
      <div className="space-y-14">

        {/* Заголовок */}
        <div className="text-center space-y-4">
          <h2
            className="text-2xl leading-snug"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            8 тижнів — система, яку ти зможеш підтримувати
          </h2>
          <p className="text-sm text-gray-500">
            Від стабілізації до звички.
          </p>
        </div>

        {/* Фази */}
        <div className="space-y-8">
          {phases.map((phase, index) => (
            <motion.div
              key={index}
              className="flex gap-4 items-start"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {/* Маленьке фото */}
              <div className="w-20 h-24 rounded-xl overflow-hidden shrink-0 shadow-md">
                <img
                  src={phase.image}
                  alt={phase.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Текст */}
              <div className="space-y-2">
                <div className="text-xs uppercase tracking-wide text-gray-400">
                  Фаза {phase.number} · {phase.weeks}
                </div>

                <h3
                  className="text-lg leading-tight"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {phase.title}
                </h3>

                <p className="text-sm text-gray-600">
                  {phase.focus}
                </p>

                <p className="text-xs text-brand-primary font-medium">
                  → {phase.result}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Система */}
        <div className="space-y-6 pt-6 border-t border-gray-200">
          <div className="text-center space-y-2">
            <h3
              className="text-xl"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              За рахунок чого це працює?
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {systemBlocks.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  className="bg-milk rounded-2xl p-4 space-y-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  <Icon className="w-5 h-5 text-brand-primary" />

                  <h4
                    className="text-sm"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {item.title}
                  </h4>

                  <p className="text-xs text-gray-500 leading-snug">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Фінальний акцент */}
        <div className="text-center pt-4">
          <div className="inline-block bg-gradient-primary text-white text-sm px-6 py-3 rounded-full shadow-md">
            8 тижнів — і ти більше не починаєш “з понеділка”
          </div>
        </div>

      </div>
    </section>
  );
}