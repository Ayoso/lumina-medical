'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const physicians = [
  {
    id: 'dr-smith',
    name: 'Dr. Sarah Smith',
    specialty: 'Aesthetic Dentistry',
    image: '/images/doctor-1.webp',
  },
  {
    id: 'dr-jones',
    name: 'Dr. Michael Jones',
    specialty: 'Maxillofacial Surgeon',
    image: '/images/doctor-2.webp',
  },
  {
    id: 'dr-davis',
    name: 'Dr. Emily Davis',
    specialty: 'Orthodontist',
    image: '/images/doctor-3.webp',
  }
];

export default function DoctorsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-light tracking-tight text-slate-900 mb-4">
          Our <span className="font-semibold">Physicians</span>
        </h1>
        <p className="text-lg text-slate-500 max-w-2xl">
          A team of world-class specialists dedicated to providing exceptional care using the latest advancements in medical technology.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {physicians.map((doc, index) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group cursor-pointer"
          >
            <Link href={`/doctors/${doc.id}`}>
              <div className="relative aspect-[4/5] overflow-hidden bg-slate-100 mb-6">
                {/*
                  ВСТАВЛЯТЬ ФОТО СЮДА:
                  Путь: public/images/doctor-1.webp
                  Размер: строго 800x1000 пикселей.
                  Формат: WebP.
                  Это сохранит сетку ровной и не сломает адаптив.
                */}
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{doc.name}</h3>
              <p className="text-slate-500 mt-1">{doc.specialty}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}