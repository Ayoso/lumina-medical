'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    id: 'aesthetic-dentistry',
    title: 'Aesthetic Dentistry',
    description: 'Comprehensive smile makeovers using ultra-thin porcelain veneers, 3D smile design, and professional whitening.',
    image: '/images/service-1.webp'
  },
  {
    id: 'maxillofacial-surgery',
    title: 'Maxillofacial Surgery',
    description: 'Advanced surgical interventions including complex implantology, bone grafting, and orthognathic reconstruction.',
    image: '/images/service-2.webp'
  },
  {
    id: 'orthodontics',
    title: 'Advanced Orthodontics',
    description: 'Discreet alignment solutions with custom clear aligners and lingual braces tailored for adult professionals.',
    image: '/images/service-3.webp'
  },
  {
    id: 'concierge-medicine',
    title: 'Concierge Care',
    description: 'Exclusive access to our medical team, personalized health planning, and priority scheduling without waiting rooms.',
    image: '/images/service-4.webp'
  }
];

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-20 max-w-3xl"
      >
        <h1 className="text-4xl md:text-5xl font-light tracking-tight text-slate-900 mb-6">
          Our <span className="font-semibold">Services</span>
        </h1>
        <p className="text-lg text-slate-500">
          We offer a comprehensive suite of advanced medical and dental procedures. Every treatment plan is meticulously tailored to your specific physiology and aesthetic goals.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group flex flex-col"
          >
            <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden mb-6">
              {/*
                ВСТАВЛЯТЬ ФОТО СЮДА:
                Пути: public/images/service-1.webp (от 1 до 4)
                Размер: строго 800x600 пикселей.
                Формат: WebP.
                Ищи макросъемку медицинских инструментов, оборудования или абстрактные чистые текстуры.
              */}
              <img
                src={service.image}
                alt={service.title}
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            
            <h3 className="text-2xl font-semibold text-slate-900 mb-3">
              {service.title}
            </h3>
            
            <p className="text-slate-600 mb-6 flex-grow">
              {service.description}
            </p>
            
            <Link 
              href="/contact" 
              className="inline-flex items-center text-sm font-medium text-slate-900 hover:text-slate-600 transition-colors"
            >
              Request Consultation
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}