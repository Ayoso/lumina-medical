'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Activity, Shield, Clock } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-slate-50">
        <div className="absolute inset-0 z-0">
          {/*
            ВСТАВЛЯТЬ ФОТО СЮДА:
            Путь: public/images/hero-bg.webp
            Размер: 1920x1080 пикселей.
            Формат: WebP.
            Ищи светлый современный интерьер клиники.
          */}
          <img 
            src="/images/hero-bg.webp" 
            alt="Lumina Medical Facility" 
            className="w-full h-full object-cover object-center"
          />
          {/* Полупрозрачный оверлей, чтобы текст читался на любом фоне */}
          <div className="absolute inset-0 bg-white/70 md:bg-gradient-to-r from-white/95 via-white/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-light tracking-tight text-slate-900 mb-6 leading-tight">
              Advanced care for a <span className="font-semibold">better life.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-xl">
              Experience concierge-level medical care tailored to your unique needs. We combine world-class expertise with cutting-edge technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/contact" 
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-slate-900 hover:bg-slate-800 transition-colors"
              >
                Book Consultation
              </Link>
              <Link 
                href="/doctors" 
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                Meet Our Physicians
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Activity className="h-8 w-8 text-slate-400 mb-6" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">State-of-the-art Technology</h3>
              <p className="text-slate-500">
                Equipped with the latest diagnostic and treatment technologies to ensure precise and effective medical care.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Shield className="h-8 w-8 text-slate-400 mb-6" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Highest Standards</h3>
              <p className="text-slate-500">
                Our practice adheres to the strictest safety and quality protocols, guaranteeing your peace of mind.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Clock className="h-8 w-8 text-slate-400 mb-6" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">No Waiting Rooms</h3>
              <p className="text-slate-500">
                We value your time. Our scheduling system ensures you are seen promptly by your dedicated physician.
              </p>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}