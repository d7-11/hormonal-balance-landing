import { Shield, Heart, Activity, AlertCircle, Zap, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';

export function SafeConditionsSection() {
  const conditions = [
    {
      icon: Activity,
      text: 'Гіпотиреоз'
    },
    {
      icon: TrendingUp,
      text: 'Підвищений ТТГ'
    },
    {
      icon: Zap,
      text: 'Високий Т4 (з адаптацією навантаження)'
    },
    {
      icon: Shield,
      text: 'Аутоімунний тиреоїдит (без загострення)'
    },
    {
      icon: Heart,
      text: 'Гормональна чутливість'
    },
    {
      icon: AlertCircle,
      text: 'Інсулінорезистентність'
    }
  ];

  return (
    <section className="py-20" style={{ background: 'var(--gradient-background-subtle)' }}>
      <div className=" mx-auto px-6">
        <motion.div 
          className="text-center mb-12 space-y-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 
            className="text-3xl tracking-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            ПРОГРАМА БЕЗПЕЧНА ПРИ ТАКИХ СТАНАХ
          </h2>
          <p className="text-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Розроблено з урахуванням особливостей гормональних порушень
          </p>
        </motion.div>

        <div className="grid gap-6 mb-10">
          {conditions.map((condition, index) => {
            const Icon = condition.icon;
            return (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-6 flex items-start gap-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                style={{ boxShadow: 'var(--shadow-md)' }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-primary-br flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="font-medium pt-2" style={{ color: 'var(--text-primary)' }}>
                  {condition.text}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Disclaimer */}
        <motion.div 
          className="bg-milk rounded-r-2xl p-6 mx-auto"
          style={{ borderLeft: '4px solid var(--brand-primary)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <strong>Важливо:</strong> Програма не замінює лікування та не скасовує медикаментозну терапію.
          </p>
        </motion.div>
      </div>
    </section>
  );
}