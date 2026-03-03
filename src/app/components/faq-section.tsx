import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import React from 'react';

export function FaqSection() {
  const faqs = [
    {
      question: 'Чи підходить програма, якщо я ніколи не тренувалась?',
      answer: 'Так! Програма побудована з поступовим збільшенням навантаження. Перші тижні — м\'які, адаптаційні. Ти навчишся техніці, і тіло звикне. Головне — почати і дотримуватись плану.'
    },
    {
      question: 'Скільки часу потрібно на тренування?',
      answer: '3-4 рази на тиждень по 30-45 хвилин. Це реально навіть з дітьми та роботою. Все можна робити вдома з мінімальним обладнанням.'
    },
    {
      question: 'Чи потрібно купувати спортивне обладнання?',
      answer: 'Мінімум: гантелі або пляшки з водою, килимок. Все інше — опціонально. Програма адаптована під домашні умови.'
    },
    {
      question: 'Що робити, якщо у мене обмеження за здоров\'ям?',
      answer: 'Всі вправи мають альтернативи. Якщо є протипоказання (проблеми з суглобами, спиною тощо) — пиши в підтримку, адаптуємо під тебе. Але консультація лікаря обов\'язкова перед початком.'
    },
    {
      question: 'Скільки кілограмів я втрачу?',
      answer: 'Це залежить від багатьох факторів: початкового стану, дози гормонів, генетики. У середньому жінки втрачають 3-7 кг за 8 тижнів + зменшують об\'єми. Але головне — не цифра на вагах, а як ти себе відчуваєш.'
    },
    {
      question: 'Чи можна поєднувати програму з прийомом L-тироксину?',
      answer: 'Так, програма створена саме для жінок, які приймають гормональну терапію. Вона не втручається в лікування, а підтримує твоє тіло через харчування та рух.'
    },
    {
      question: 'Що буде після 8 тижнів?',
      answer: 'Ти отримаєш інструменти, які працюватимуть довго. Зможеш самостійно підтримувати результат, коригувати харчування та тренування під свої потреби. Доступ до матеріалів — довічний.'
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
            ВІДПОВІДІ НА ЗАПИТАННЯ
          </h2>
          <p className="text-lg text-gray-600">
            Все, що ти хотіла знати про програму
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-milk rounded-2xl px-6 border-none"
            >
              <AccordionTrigger className="text-left hover:no-underline py-6">
                <span 
                  className="text-lg"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {faq.question}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 text-center space-y-4">
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
            Залишились питання?
          </p>
          <button className="text-brand-primary underline transition-colors" style={{ color: 'var(--brand-primary)' }}>
            Напиши мені в Telegram
          </button>
        </div>
      </div>
    </section>
  );
}