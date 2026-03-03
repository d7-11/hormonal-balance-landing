import React from 'react';

export function WhoIsItForSection() {
  const forYou = [
    'У тебе діагностовано гіпотиреоз або АІТ',
    'Ти приймаєш L-тироксин або під наглядом лікаря',
    'Вага стоїть або повільно йде, попри дієти',
    'Набряки, туман в голові, хронічна втома',
    'Ти готова працювати системно 8 тижнів',
    'Хочеш навчитись розуміти своє тіло'
  ];

  const notForYou = [
    'Ти шукаєш швидке схуднення за тиждень',
    'Не готова тренуватись 3-4 рази на тиждень',
    'Не маєш діагнозу і не під наглядом лікаря',
    'Очікуєш магічної таблетки без зусиль',
    'Не віриш у силові тренування',
    'Шукаєш жорстку дієту та обмеження'
  ];

  return (
    <section className="bg-milk py-20">
      <div className="mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className="text-3xl tracking-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            ДЛЯ КОГО ЦЯ ПРОГРАМА
          </h2>
        </div>

        <div className="grid gap-8">
          {/* For You */}
          <div className="bg-white rounded-3xl p-8 space-y-6 border-2 border-brand-primary">
            <div className="space-y-2">
              <div className="inline-block bg-brand-primary text-white px-4 py-2 rounded-full">
                ✓ Для тебе, якщо
              </div>
              <h3 
                className="text-2xl"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Це твоя програма
              </h3>
            </div>

            <div className="space-y-4">
              {forYou.map((item, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-3 p-4 bg-primary-opacity-10 rounded-xl"
                >
                  <div className="w-6 h-6 rounded-full bg-brand-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="leading-relaxed" style={{ color: 'var(--text-primary)' }}>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <p className="italic text-center" style={{ color: 'var(--text-secondary)' }}>
                Якщо ти впізнала себе — ця програма створена для тебе
              </p>
            </div>
          </div>

          {/* Not For You */}
          <div className="bg-soft-grey rounded-3xl p-8 space-y-6">
            <div className="space-y-2">
              <div className="inline-block bg-gray-600 text-white px-4 py-2 rounded-full">
                ✗ Не для тебе, якщо
              </div>
              <h3 
                className="text-2xl"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Це не підійде
              </h3>
            </div>

            <div className="space-y-4">
              {notForYou.map((item, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-3 p-4 bg-white/50 rounded-xl"
                >
                  <div className="w-6 h-6 rounded-full bg-gray-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-sm">✗</span>
                  </div>
                  <span className="leading-relaxed" style={{ color: 'var(--text-primary)' }}>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <p className="italic text-center" style={{ color: 'var(--text-secondary)' }}>
                Будь чесна з собою — це заощадить твій час
              </p>
            </div>
          </div>
        </div>

        {/* Important Note */}
        <div className="mt-12 rounded-2xl p-8" style={{ backgroundColor: 'rgba(212, 165, 165, 0.2)', borderLeft: '4px solid var(--brand-accent-pink)' }}>
          <p className="leading-relaxed text-center" style={{ color: 'var(--text-primary)' }}>
            <strong>Важливо:</strong> Програма не замінює лікування і не скасовує прийом ліків. 
            Вона доповнює медичну терапію через харчування та рух.
          </p>
        </div>
      </div>
    </section>
  );
}