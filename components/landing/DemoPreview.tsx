'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import Link from 'next/link';

const DEMO_STEPS = [
  { num: '01', label: 'Type a prompt', desc: '"Build a developer portal for a ride-booking API"' },
  { num: '02', label: 'AI generates your portal', desc: 'Full docs, playground, SDK examples, auth guide — in 10 seconds' },
  { num: '03', label: 'Refine with prompts', desc: '"Make it dark mode" · "Add a pricing section" · "Use Stripe theme"' },
  { num: '04', label: 'Share & deploy', desc: 'Get a live URL instantly. Deploy to Vercel in one click.' },
];

export function DemoPreview() {
  return (
    <section className="bg-gray-950 py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white mb-4"
          >
            How it works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg max-w-lg mx-auto"
          >
            From idea to live developer portal in four steps.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {DEMO_STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              {i < DEMO_STEPS.length - 1 && (
                <ArrowRight className="absolute -right-3 top-5 w-4 h-4 text-gray-600 hidden lg:block" />
              )}
              <div className="p-6 rounded-2xl bg-gray-900 border border-gray-800">
                <span className="text-4xl font-black text-indigo-500/20">{step.num}</span>
                <h3 className="text-white font-semibold mt-2 mb-2">{step.label}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Portal preview mock */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-gray-800 overflow-hidden bg-gray-900 shadow-2xl shadow-black/50"
        >
          {/* Browser chrome */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800 bg-gray-950">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-amber-500/60" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
            <div className="flex-1 mx-4 bg-gray-800 rounded-md px-3 py-1 text-xs text-gray-500 font-mono">
              portalforge.ai/portal/ride-api
            </div>
          </div>

          {/* Fake portal layout */}
          <div className="flex h-72">
            {/* Sidebar */}
            <div className="w-48 border-r border-gray-800 p-4 space-y-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-5 h-5 rounded bg-indigo-500" />
                <span className="text-white text-xs font-semibold">RideAPI</span>
              </div>
              {['Overview', 'API Reference', 'SDKs', 'Playground', 'Auth', 'Changelog'].map((item, i) => (
                <div
                  key={item}
                  className={`text-xs px-2 py-1.5 rounded-md ${i === 1 ? 'bg-indigo-500/20 text-indigo-400' : 'text-gray-500'}`}
                >
                  {item}
                </div>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1 p-6 space-y-4 overflow-hidden">
              <div className="space-y-2">
                <div className="h-4 bg-gray-700 rounded w-48" />
                <div className="h-3 bg-gray-800 rounded w-full" />
                <div className="h-3 bg-gray-800 rounded w-3/4" />
              </div>
              {['POST /rides', 'GET /rides/{id}', 'PUT /rides/{id}/cancel', 'GET /drivers'].map((ep, i) => (
                <div key={ep} className="flex items-center gap-3 p-3 rounded-lg bg-gray-800 border border-gray-700">
                  <span className={`text-xs font-mono px-1.5 py-0.5 rounded text-white ${['bg-blue-600', 'bg-emerald-600', 'bg-amber-600', 'bg-emerald-600'][i]}`}>
                    {['POST', 'GET', 'PUT', 'GET'][i]}
                  </span>
                  <span className="text-gray-300 text-xs font-mono">{ep}</span>
                  <span className="text-gray-600 text-xs ml-auto hidden sm:block">
                    {['Request a ride', 'Get ride details', 'Cancel ride', 'List drivers'][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="text-center mt-10">
          <Link
            href="/create"
            className={buttonVariants({ size: 'lg' }) + ' bg-indigo-600 hover:bg-indigo-700 text-white text-base font-semibold h-12 px-8'}
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Build Your Portal Free
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
