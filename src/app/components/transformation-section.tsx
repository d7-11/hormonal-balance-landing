import { CheckCircle2 } from 'lucide-react';
import React from 'react';
import { motion } from 'motion/react';

export function TransformationSection() {
  const week4Changes = [
    'Набряки зменшились — голова та ноги легші',
    'Енергія стабільніша: без провалів посеред дня',
    'Сон глибший — легше прокидатися',
    'Апетит вирівнявся: менше тягне до солодкого',
    'Одяг сидить вільніше',
  ];

  const month3Changes = [
    "Об'єми значно зменшились",
    "М'язовий тонус покращився",
    'Шкіра щільніша, менш пухка',
    'Стабільна енергія протягом дня',
    'Ти знаєш, як підтримувати результат',
    'Відчуття контролю над своїм тілом',
  ];

  return (
    <section className="bg-bg-light-beige py-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Заголовок */}
        <div className="text-center mb-16 space-y-4">
          <h2
            className="text-3xl font-semibold tracking-tight"
            style={{ fontFamily: 'Playfair Display, serif', color: 'var(--brand-primary)' }}
          >
            ТВОЯ ТРАНСФОРМАЦІЯ
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}
          >
            Реальні зміни, що відчуваються в тілі та житті
          </p>
        </div>

        <div className="grid gap-8">
          {/* 4 тижні */}
          <motion.div
            className="bg-bg-white rounded-3xl p-8 space-y-6 shadow-md hover:shadow-xl transition-shadow duration-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="space-y-2">
              <div className="inline-block bg-brand-primary-light text-white px-4 py-1 rounded-full text-sm uppercase tracking-wide">
                4 тижні
              </div>
              <h3
                className="text-2xl font-semibold"
                style={{ fontFamily: 'Playfair Display, serif', color: 'var(--brand-primary)' }}
              >
                Відчутні результати
              </h3>
            </div>

            <div className="space-y-3">
              {week4Changes.map((change, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 flex-shrink-0 mt-0.5"
                    color="var(--brand-primary-light)"
                  />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
                    {change}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 3 місяці */}
          <motion.div
            className="bg-gradient-primary-br text-white rounded-3xl p-8 space-y-6 shadow-md hover:shadow-xl transition-shadow duration-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="space-y-2">
              <div className="inline-block bg-brand-primary text-white px-4 py-1 rounded-full text-sm uppercase tracking-wide">
                3 місяці
              </div>
              <h3
                className="text-2xl font-semibold"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Закріплений результат
              </h3>
            </div>

            <div className="space-y-3">
              {month3Changes.map((change, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" color="white" />
                  <span className="text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {change}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}