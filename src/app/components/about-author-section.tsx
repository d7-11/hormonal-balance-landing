import { Award, Heart, Users } from 'lucide-react';
import React from 'react';
import authorImage from '@/assets/images/author.png';
import { motion } from 'motion/react';

export function AboutAuthorSection() {
  const credentials = [
    '10 років практики в фітнес тренерстві',
    'Сертифікований експерт з харчування',
    'Спеціалізація на підтримці щитоподібної залози',
    'Мама трьох дітей',
    'Особистий досвід роботи з гормонами'
  ];

  const expertise = [
    { icon: Award, text: 'Сертифікований нутриціолог' },
    { icon: Heart, text: 'Гормональне здоровʼя жінок' },
    { icon: Users, text: '200+ жінок під супроводом' },
    { icon: Users, text: 'Особистий блог на всих платформах' }
  ];

  return (
    <section className="py-6 relative overflow-hidden">

      {/* Мʼякий градієнт фон */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-milk via-bg-light-beige to-bg-milk -z-10" />

      <div className="mx-auto px-4">

        {/* Заголовок */}
        <div className="text-center mb-4">
          <h2 className="text-3xl font-semibold text-brand-accent-pamkin">
            Авторка програми
          </h2>
          <p className="text-text-secondary mt-4">
            Підтримка, досвід і глибоке розуміння жіночого гормонального здоровʼя
          </p>
        </div>

        <div className="grid gap-2 items-center">

          {/* Фото */}
          <div className="relative">

            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={authorImage}
                alt="Авторка програми"
                className="w-full h-[450px] object-cover"
              />
            </div>

            {/* Glass-бейдж */}
            <div className="
              absolute bottom-6 left-6
              bg-white/70 backdrop-blur-lg
              px-6 py-3
              rounded-2xl
              border border-white/40
              shadow-lg
            ">
              <p className="text-sm text-brand-primary font-medium">
                10+ років практики
              </p>
            </div>

          </div>

          {/* Контент */}
          <div className="space-y-10">

            {/* Імʼя */}
            <div>
              <h3 className="text-2xl font-semibold text-brand-primary mb-6">
                <span className="text-brand-accent-pamkin">
                Юлія</span>, сертифікований тренер і нутриціолог
              </h3>

              <div className="space-y-4">
  {credentials.map((credential, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="
        group
        flex items-start gap-4
        p-4
        rounded-2xl
        bg-white/60
        backdrop-blur-md
        border border-white/40
        shadow-sm
        hover:shadow-lg
        hover:-translate-y-1
        transition-all duration-300
      "
    >
      <div className="
        mt-1
        w-6 h-6
        rounded-full
        bg-gradient-to-br
        from-brand-primary
        to-brand-primary-light
        flex items-center justify-center
        text-white
        text-xs
        font-bold
        shadow-md
      ">
        ✓
      </div>

      <p className="text-text-secondary leading-relaxed text-sm">
        {credential}
      </p>
    </motion.div>
  ))}
</div>
            </div>

            {/* Спеціалізація — glass блок */}
            <div className="
            
              bg-white/60
              backdrop-blur-xl
              rounded-3xl
              p-8
              border border-white/40
              shadow-xl
            ">
              <h4 className="text-lg font-semibold text-brand-primary mb-6">
                Спеціалізація
              </h4>

              <div className="grid grid-cols-2 gap-6">
                {expertise.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="text-center space-y-3">
                      <div className="
                        w-12 h-12
                        mx-auto
                        rounded-full
                        bg-brand-primary/10
                        flex items-center justify-center
                      ">
                        <Icon className="w-6 h-6 text-brand-primary" />
                      </div>
                      <p className="text-xs text-text-secondary leading-tight">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Цитата */}
            <div className="
              relative
              p-8
              rounded-3xl
              bg-brand-primary/5
              border-l-4 border-brand-primary
            ">
              <p className="italic text-text-secondary leading-relaxed">
                "Моя місія — допомогти жінкам з АІТ та гіпотиреозом відчути,
                що їхнє тіло може бути союзником, а не ворогом.
                Це можливо. Я бачила це десятки разів."
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}