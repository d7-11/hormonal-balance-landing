import React from 'react';

export function DisclaimerSection() {
  return (
    <section className="bg-milk py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="border-t border-gray-300 pt-8">
          <p className="text-sm text-center leading-relaxed" style={{ color: 'var(--text-tertiary)' }}>
            <strong>Медичний дисклеймер:</strong> Програма не є медичним лікуванням і не замінює консультацію з лікарем. 
            Якщо у вас є захворювання щитоподібної залози, обов'язково проконсультуйтесь з ендокринологом перед початком програми. 
            Програма створена як доповнення до традиційної медичної терапії.
          </p>
        </div>
      </div>
    </section>
  );
}