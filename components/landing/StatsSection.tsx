'use client';

import { motion } from 'framer-motion';

const STATS = [
  { value: '30s', label: 'Average generation time' },
  { value: '6+', label: 'Pages generated per portal' },
  { value: '3', label: 'SDK languages per portal' },
  { value: '∞', label: 'Portals you can build' },
];

export function StatsSection() {
  return (
    <section className="border-y border-gray-100 py-14 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="text-center"
            >
              <p className="text-4xl font-black text-indigo-600 mb-1">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
