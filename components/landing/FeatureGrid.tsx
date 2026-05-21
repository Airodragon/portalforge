'use client';

import { motion } from 'framer-motion';
import {
  Sparkles,
  FileCode2,
  Palette,
  Play,
  Code2,
  Rocket,
  BookOpen,
  GitMerge,
} from 'lucide-react';

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Prompt → Portal',
    description: 'Describe your API in plain English and get a full developer portal generated instantly.',
    color: 'from-indigo-500 to-purple-600',
    bg: 'bg-indigo-50',
  },
  {
    icon: FileCode2,
    title: 'OpenAPI Import',
    description: 'Upload a Swagger or OpenAPI spec and watch a complete portal materialize in 30 seconds.',
    color: 'from-blue-500 to-cyan-600',
    bg: 'bg-blue-50',
  },
  {
    icon: Palette,
    title: 'AI Theme Generator',
    description: 'Type "make it look like Stripe" and the portal theme updates instantly with a single prompt.',
    color: 'from-purple-500 to-pink-600',
    bg: 'bg-purple-50',
  },
  {
    icon: Play,
    title: 'Interactive Playground',
    description: 'Let developers test API calls directly in the browser with a Monaco-powered request editor.',
    color: 'from-emerald-500 to-teal-600',
    bg: 'bg-emerald-50',
  },
  {
    icon: Code2,
    title: 'Multi-Language SDKs',
    description: 'Auto-generate JavaScript, Python, and cURL code examples for every endpoint.',
    color: 'from-orange-500 to-red-600',
    bg: 'bg-orange-50',
  },
  {
    icon: BookOpen,
    title: 'Full API Reference',
    description: 'Expandable endpoint cards with parameters, request bodies, response examples, and status codes.',
    color: 'from-sky-500 to-blue-600',
    bg: 'bg-sky-50',
  },
  {
    icon: GitMerge,
    title: 'AI Changelog Writer',
    description: 'Automatically generates a versioned changelog with semantic versioning and categorized changes.',
    color: 'from-teal-500 to-emerald-600',
    bg: 'bg-teal-50',
  },
  {
    icon: Rocket,
    title: 'Deploy in One Click',
    description: 'Every generated portal gets a shareable URL. Deploy to Vercel or export as static HTML.',
    color: 'from-rose-500 to-pink-600',
    bg: 'bg-rose-50',
  },
];

export function FeatureGrid() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-gray-900 mb-4"
        >
          Everything a developer portal needs
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg text-gray-500 max-w-xl mx-auto"
        >
          From zero to production-quality docs in the time it takes to write a Slack message.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {FEATURES.map((feature, i) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group p-6 rounded-2xl border border-gray-100 bg-white hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-50 transition-all duration-300"
            >
              <div className={`${feature.bg} w-10 h-10 rounded-xl flex items-center justify-center mb-4`}>
                <Icon className={`w-5 h-5 bg-gradient-to-br ${feature.color} bg-clip-text`} style={{ color: 'transparent', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
