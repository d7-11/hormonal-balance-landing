import { Calendar, Dumbbell, Apple, MessageCircle, Clock, Video, ListChecks } from 'lucide-react';
import React from 'react';

export function ProgramFormatSection() {
  const features = [
    {
      icon: Dumbbell,
      title: '18 вправ з поступовим збільшенням навантаження',
      description: 'Вправи з поступовим збільшенням навантаження, побудовані на принципі гормональної безпеки без перевантаження серцево-судинної системи і виснаження наднирників',
      highlight: true
    },
    {
      icon: Apple,
      title: 'Гормональне меню',
      description: 'Готовий раціон, орієнтований на зниження запалення, стабілізацію цукру та інсуліну, м\'яке зниження або стабілізацію ваги',
      highlight: true
    },
    {
      icon: Calendar,
      title: '8 тижнів структурованої системи',
      description: 'Чіткий план на кожен тиждень: харчування + тренування + підтримка'
    },
    {
      icon: MessageCircle,
      title: 'Підтримка в Telegram',
      description: 'Відповіді на запитання, коригування під твою ситуацію, мотивація'
    },
    {
      icon: Clock,
      title: 'Довічний доступ',
      description: 'Всі матеріали залишаються з тобою назавжди — повертайся, коли потрібно'
    },
    {
      icon: Video,
      title: 'Відеоінструкції',
      description: 'Техніка виконання вправ, приклади харчування, відповіді на частіші запитання'
    }
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 
            className="text-3xl tracking-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            ЩО ВКЛЮЧАЄ ПРОГРАМА
          </h2>
          <p className="text-lg text-gray-600 mx-auto">
            Все, що потрібно для результату — нічого зайвого
          </p>
        </div>

        <div className="grid gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className={`rounded-2xl p-8 space-y-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                  feature.highlight 
                    ? 'text-white' 
                    : 'bg-milk'
                }`}
                style={feature.highlight ? { background: 'var(--gradient-primary-br)' } : {}}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                  feature.highlight ? '' : 'bg-brand-primary'
                }`}
                  style={feature.highlight ? { backgroundColor: 'var(--white-opacity-20)' } : {}}
                >
                  <Icon className={`w-7 h-7 ${feature.highlight ? 'text-white' : 'text-white'}`} />
                </div>
                
                <h3 
                  className="text-xl"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {feature.title}
                </h3>
                
                <p className={`leading-relaxed ${feature.highlight ? '' : ''}`}
                  style={{ color: feature.highlight ? 'var(--text-on-dark)' : 'var(--text-secondary)' }}
                >
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Inside the Program - Detailed Breakdown */}
        <div className="mt-16 rounded-3xl p-10" style={{ background: 'linear-gradient(to bottom right, var(--bg-light-beige), var(--bg-soft-grey))' }}>
          <div className="mx-auto space-y-8">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 bg-brand-primary text-white px-4 py-2 rounded-full mb-2">
                <ListChecks className="w-4 h-4" />
                <span className="text-sm font-medium uppercase tracking-wide">Всередині програми</span>
              </div>
              <h3 
                className="text-2xl "
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Ти отримуєш:
              </h3>
            </div>
            
            <div className="grid gap-6">
              {/* Nutrition Block */}
              <div className="bg-white rounded-2xl p-6 space-y-4">
                <h4 className="font-semibold text-lg text-brand-primary">Харчування</h4>
                <div className="space-y-3" style={{ color: 'var(--text-secondary)' }}>
                  <div className="flex items-start gap-2">
                    <span className="text-brand-primary mt-1">✓</span>
                    <span>Меню на весь період програми</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-brand-primary mt-1">✓</span>
                    <span>Список продуктів</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-brand-primary mt-1">✓</span>
                    <span>Що уникати при захворюваннях щитовидки (глютен, надлишкова соя, трансжири)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-brand-primary mt-1">✓</span>
                    <span>Які продукти підтримують щитовидку (Омега-3, йод, B-вітаміни)</span>
                  </div>
                </div>
              </div>

              {/* Training & Support Block */}
              <div className="bg-white rounded-2xl p-6 space-y-4">
                <h4 className="font-semibold text-lg text-brand-primary">Тренування та підтримка</h4>
                <div className="space-y-3" style={{ color: 'var(--text-secondary)' }}>
                  <div className="flex items-start gap-2">
                    <span className="text-brand-primary mt-1">✓</span>
                    <span>8-тижневий план тренувань</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-brand-primary mt-1">✓</span>
                    <span>Відеоінструкції до вправ</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-brand-primary mt-1">✓</span>
                    <span>Чек-листи та трекери</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-brand-primary mt-1">✓</span>
                    <span>Група підтримки в Telegram</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}