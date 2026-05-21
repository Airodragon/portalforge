'use client';

import { useState, useEffect } from 'react';
import { buttonVariants } from '@/components/ui/button';
import { ArrowRight, Sparkles, Upload } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const ROTATING_WORDS = [
  'payment API',
  'ride-booking API',
  'authentication service',
  'messaging platform',
  'e-commerce API',
  'AI model API',
];

export function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setWordIndex((i) => (i + 1) % ROTATING_WORDS.length);
        setVisible(true);
      }, 300);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden">
      {/* Radial gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(99,91,255,0.15),transparent)]" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-32 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-medium mb-8"
        >
          <Sparkles className="w-3.5 h-3.5" />
          AI-Powered Developer Portal Builder
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight tracking-tight"
        >
          Build a portal for
          <br />
          <span className="relative">
            <span
              className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent transition-opacity duration-300"
              style={{ opacity: visible ? 1 : 0 }}
            >
              {ROTATING_WORDS[wordIndex]}
            </span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Type a prompt or upload an OpenAPI spec. Get a complete developer portal
          with docs, SDK examples, interactive playground, and auth guides — in 30 seconds.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <Link
            href="/create"
            className={buttonVariants({ size: 'lg' }) + ' text-base font-semibold bg-indigo-600 hover:bg-indigo-700 text-white px-8 h-12'}
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Generate Portal
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
          <Link
            href="/create?tab=openapi"
            className={buttonVariants({ variant: 'outline', size: 'lg' }) + ' text-base font-semibold h-12 border-gray-200 text-gray-700 hover:bg-gray-50'}
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload OpenAPI Spec
          </Link>
        </motion.div>

        {/* Social proof */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-sm text-gray-400"
        >
          No account required · Generates in ~10 seconds · Deploy to Vercel in one click
        </motion.p>
      </div>
    </section>
  );
}
