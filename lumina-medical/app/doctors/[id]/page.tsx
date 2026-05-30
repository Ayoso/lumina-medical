'use client';

import { use } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const doctorsDb = {
  'dr-smith': {
    name: 'Dr. Sarah Smith',
    specialty: 'Aesthetic Dentistry',
    image: '/images/doctor-1.webp',
    bio: 'Dr. Smith specializes in advanced aesthetic dentistry, focusing on minimally invasive procedures to restore and enhance natural smiles. With over 15 years of clinical experience, she utilizes the latest digital scanning and 3D printing technologies.',
    credentials: 'DDS, New York University College of Dentistry',
    focus: 'Cosmetic Veneers, Invisalign, Full Mouth Rehabilitation'
  },
  'dr-jones': {
    name: 'Dr. Michael Jones',
    specialty: 'Maxillofacial Surgeon',
    image: '/images/doctor-2.webp',
    bio: 'Dr. Jones is a board-certified maxillofacial surgeon with extensive experience in complex reconstructive procedures and orthognathic surgery. He is dedicated to patient comfort and utilizes state-of-the-art surgical planning software.',
    credentials: 'MD, DMD, Harvard Medical School',
    focus: 'Orthognathic Surgery, Complex Implants, Facial Trauma'
  },
  'dr-davis': {
    name: 'Dr. Emily Davis',
    specialty: 'Orthodontist',
    image: '/images/doctor-3.webp',
    bio: 'Dr. Davis is a leading orthodontist committed to creating harmonious, functional bites and beautiful smiles. She is a pioneer in clear aligner therapy and interceptive orthodontics for early intervention.',
    credentials: 'DDS, MS, UCLA School of Dentistry',
    focus: 'Clear Aligners, Lingual Braces, Interceptive Orthodontics'
  }
};

export default function DoctorProfile({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const doctor = doctorsDb[resolvedParams.id as keyof typeof doctorsDb];

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <h1 className="text-2xl text-slate-500">Physician not found</h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 bg-white">
      <Link href="/doctors" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 mb-12 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Physicians
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative aspect-[4/5] bg-slate-100 overflow-hidden">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="object-cover w-full h-full"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col justify-center"
        >
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-slate-900 mb-2">
            {doctor.name}
          </h1>
          <p className="text-xl text-slate-500 mb-8">{doctor.specialty}</p>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 mb-3">Biography</h3>
              <p className="text-slate-600 leading-relaxed">{doctor.bio}</p>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 mb-3">Credentials</h3>
              <p className="text-slate-600">{doctor.credentials}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 mb-3">Clinical Focus</h3>
              <p className="text-slate-600">{doctor.focus}</p>
            </div>
          </div>

          <div className="mt-12">
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-slate-900 hover:bg-slate-800 transition-colors w-full sm:w-auto"
            >
              Book Appointment with {doctor.name.split(' ')[1]}
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}