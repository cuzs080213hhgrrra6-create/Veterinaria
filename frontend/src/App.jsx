import React, { useEffect, useRef, useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Stethoscope,
  ShieldCheck,
  HeartHandshake,
  PawPrint,
  Menu,
  X,
  Phone,
  MapPin,
  Clock3,
  Sparkles,
  BadgeCheck,
} from 'lucide-react'
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import './App.css'

const services = [
  { title: 'Consulta general', description: 'Valoración integral para detectar y prevenir problemas de salud.', image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=80' },
  { title: 'Vacunación', description: 'Programas preventivos adaptados a cada etapa de vida.', image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80' },
  { title: 'Desparasitación', description: 'Control de parásitos para mantenerlos sanos y cómodos.', image: 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80' },
  { title: 'Cirugía veterinaria', description: 'Procedimientos seguros con monitoreo profesional.', image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=80' },
  { title: 'Estética canina y felina', description: 'Baños, cortes y cuidados especiales con amor.', image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80' },
  { title: 'Hospitalización', description: 'Cuidado intensivo para recuperación y seguimiento.', image: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=900&q=80' },
]

const promotions = [
  'Vacunas con descuento para mascotas de primer año',
  'Consulta gratuita en la primera visita',
  'Baño y corte con promoción especial',
  'Paquetes preventivos para perros y gatos',
]

const patients = [
  'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=900&q=80',
]

const testimonials = [
  { name: 'Valeria M.', comment: 'Un equipo increíble, muy atento y profesional. Mi gato mejoró mucho.', rating: 5, image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80' },
  { name: 'Carlos R.', comment: 'La atención fue rápida, humana y con explicaciones muy claras.', rating: 5, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80' },
  { name: 'Mariana P.', comment: 'Siempre confío en Patitas Felices para el cuidado de mi perro.', rating: 5, image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=300&q=80' },
]

const strategicPartners = [
  {
    name: 'PetFood Natural Co.',
    type: 'Aliado nutricional',
    description: 'Suplementos y alimentos premium para planes de nutrición clínica.',
  },
  {
    name: 'Laboratorio VetCare',
    type: 'Aliado diagnóstico',
    description: 'Pruebas de laboratorio con resultados rápidos y confiables.',
  },
  {
    name: 'Fundación Huellas Vivas',
    type: 'Cliente institucional',
    description: 'Atención preventiva y campañas de salud para mascotas rescatadas.',
  },
  {
    name: 'Red Grooming Expert',
    type: 'Aliado de estética',
    description: 'Protocolos de higiene y cuidado estético con enfoque veterinario.',
  },
]

function HomePage() {
  const initialForm = {
    nombre: '',
    correo: '',
    telefono: '',
    asunto: '',
    mensaje: '',
  }

  const [formData, setFormData] = useState(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState({ type: '', message: '' })
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isQuickMenuOpen, setIsQuickMenuOpen] = useState(false)
  const quickMenuRef = useRef(null)

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (quickMenuRef.current && !quickMenuRef.current.contains(event.target)) {
        setIsQuickMenuOpen(false)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsQuickMenuOpen(false)
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('touchstart', handlePointerDown)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('touchstart', handlePointerDown)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
    if (feedback.message) {
      setFeedback({ type: '', message: '' })
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!formData.nombre || !formData.correo || !formData.telefono || !formData.asunto || !formData.mensaje) {
      setFeedback({ type: 'error', message: 'Por favor completa todos los campos del formulario.' })
      return
    }

    setIsSubmitting(true)
    setFeedback({ type: '', message: '' })

    try {
      const response = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'No se pudo enviar el mensaje.')
      }

      setFeedback({ type: 'success', message: result.message || 'Mensaje enviado correctamente.' })
      setFormData(initialForm)
    } catch (error) {
      const message = error instanceof Error && error.message && error.message !== 'Failed to fetch'
        ? error.message
        : 'No se pudo conectar con la función de contacto. Verifica la configuración en Netlify.'
      setFeedback({ type: 'error', message })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#fdf9f1_0%,#f4fbf7_45%,#eef7f4_100%)] text-slate-800">
      <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8" aria-label="Navegación principal">
          <a href="#inicio" className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <PawPrint className="h-5 w-5 text-emerald-600" />
            Patitas Felices
          </a>
          <div className="hidden items-center gap-6 md:flex">
            <a href="#inicio" className="transition hover:text-emerald-600">Inicio</a>
            <a href="#nosotros" className="transition hover:text-emerald-600">Nosotros</a>
            <a href="#servicios" className="transition hover:text-emerald-600">Servicios</a>
            <a href="#aliados" className="transition hover:text-emerald-600">Aliados</a>
            <a href="#promociones" className="transition hover:text-emerald-600">Promociones</a>
            <a href="#contacto" className="transition hover:text-emerald-600">Contacto</a>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative" ref={quickMenuRef}>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-emerald-400 hover:text-emerald-700"
                aria-haspopup="true"
                aria-expanded={isQuickMenuOpen}
                aria-controls="quick-menu"
                onClick={() => {
                  setIsQuickMenuOpen((open) => !open)
                  setIsMenuOpen(false)
                }}
              >
                <Menu className="h-4 w-4" />
                Menú
              </button>
              {isQuickMenuOpen ? (
                <div id="quick-menu" className="absolute right-0 z-50 mt-2 w-52 overflow-hidden rounded-2xl border border-emerald-100 bg-white p-2 shadow-xl">
                  <div className="flex flex-col text-sm font-medium text-slate-700">
                    <a href="#inicio" className="rounded-xl px-3 py-2 transition hover:bg-emerald-50 hover:text-emerald-700" onClick={() => setIsQuickMenuOpen(false)}>Inicio</a>
                    <a href="#nosotros" className="rounded-xl px-3 py-2 transition hover:bg-emerald-50 hover:text-emerald-700" onClick={() => setIsQuickMenuOpen(false)}>Nosotros</a>
                    <a href="#servicios" className="rounded-xl px-3 py-2 transition hover:bg-emerald-50 hover:text-emerald-700" onClick={() => setIsQuickMenuOpen(false)}>Servicios</a>
                    <a href="#aliados" className="rounded-xl px-3 py-2 transition hover:bg-emerald-50 hover:text-emerald-700" onClick={() => setIsQuickMenuOpen(false)}>Aliados</a>
                    <a href="#promociones" className="rounded-xl px-3 py-2 transition hover:bg-emerald-50 hover:text-emerald-700" onClick={() => setIsQuickMenuOpen(false)}>Promociones</a>
                    <a href="#contacto" className="rounded-xl px-3 py-2 transition hover:bg-emerald-50 hover:text-emerald-700" onClick={() => setIsQuickMenuOpen(false)}>Contacto</a>
                  </div>
                </div>
              ) : null}
            </div>
            <a href="#contacto" className="hidden rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 md:inline-flex">Agenda ya</a>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald-200 bg-white text-slate-700 transition hover:border-emerald-400 hover:text-emerald-700 md:hidden"
              aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => {
                setIsMenuOpen((open) => !open)
                setIsQuickMenuOpen(false)
              }}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
        {isMenuOpen ? (
          <div id="mobile-menu" className="border-t border-emerald-100 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
              <a href="#inicio" className="transition hover:text-emerald-600" onClick={() => setIsMenuOpen(false)}>Inicio</a>
              <a href="#nosotros" className="transition hover:text-emerald-600" onClick={() => setIsMenuOpen(false)}>Nosotros</a>
              <a href="#servicios" className="transition hover:text-emerald-600" onClick={() => setIsMenuOpen(false)}>Servicios</a>
              <a href="#aliados" className="transition hover:text-emerald-600" onClick={() => setIsMenuOpen(false)}>Aliados</a>
              <a href="#promociones" className="transition hover:text-emerald-600" onClick={() => setIsMenuOpen(false)}>Promociones</a>
              <a href="#contacto" className="transition hover:text-emerald-600" onClick={() => setIsMenuOpen(false)}>Contacto</a>
              <a href="#contacto" className="mt-1 inline-flex w-full items-center justify-center rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700" onClick={() => setIsMenuOpen(false)}>Agenda ya</a>
            </div>
          </div>
        ) : null}
      </header>

      <main id="inicio">
        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
              <Sparkles className="h-4 w-4" />
              Atención veterinaria moderna y amorosa
            </div>
            <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">Veterinaria Patitas Felices <span className="mt-2 block text-3xl text-emerald-700 sm:text-4xl lg:text-5xl">Cuidamos a tus mascotas con profesionalismo, calidez y tecnología.</span></h1>
            <p className="max-w-2xl text-lg text-slate-600">En nuestra clínica ofrecemos consultas, vacunas, esterilización, hospitalización y seguimiento personalizado para que cada visita sea segura y tranquila.</p>
            <div className="flex flex-wrap gap-3">
              <a href="#servicios" className="rounded-full bg-emerald-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-emerald-700">Conoce nuestros servicios</a>
              <a href="#contacto" className="rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-700">Contáctanos</a>
            </div>
            <div className="flex flex-wrap gap-4 pt-4 text-sm text-slate-600">
              <span className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-emerald-600" /> Atención integral</span>
              <span className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-emerald-600" /> Médicos veterinarios certificados</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="rounded-[2rem] border border-emerald-100 bg-white/80 p-3 shadow-[0_20px_80px_rgba(16,185,129,0.15)] backdrop-blur">
            <img src="https://i.pinimg.com/originals/a2/87/78/a287784213224c38cde9973a5eb7336c.jpg?nii=t" alt="Veterinaria atendiendo a una mascota" className="h-[460px] w-full rounded-[1.5rem] object-cover" />
          </motion.div>
        </section>

        <section id="nosotros" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-[2rem] border border-emerald-100 bg-white/90 p-8 shadow-[0_12px_40px_rgba(16,185,129,0.08)] lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <img src="https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&w=1000&q=80" alt="Equipo veterinario con mascotas" className="h-full min-h-[280px] w-full rounded-[1.5rem] object-cover" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700"><HeartHandshake className="h-4 w-4" /> Sobre nosotros</div>
              <h2 className="text-3xl font-semibold text-slate-900">Historia y compromiso con el bienestar animal</h2>
              <p className="text-lg text-slate-600">Patitas Felices nace con el propósito de brindar atención veterinaria integral, cercana y de calidad para perros, gatos y mascotas especiales. Desde el primer día, nuestra clínica ha priorizado la confianza, el cuidado y la excelencia en cada consulta.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <h3 className="font-semibold text-slate-900">Misión</h3>
                  <p className="mt-2 text-sm text-slate-600">Proteger la salud y el bienestar animal mediante una atención profesional, amable y accesible.</p>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <h3 className="font-semibold text-slate-900">Visión</h3>
                  <p className="mt-2 text-sm text-slate-600">Ser referente en cuidado veterinario con un modelo innovador, humano y de excelencia.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-emerald-600 to-teal-600 p-8 text-white shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/20"><ShieldCheck className="h-6 w-6" /></div>
              <h3 className="text-2xl font-semibold">Misión</h3>
              <p className="mt-3 text-emerald-50">Brindar atención veterinaria responsable y compasiva para preservar la salud y la felicidad de cada mascota.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="rounded-[2rem] border border-sky-100 bg-gradient-to-br from-sky-600 to-cyan-600 p-8 text-white shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/20"><Stethoscope className="h-6 w-6" /></div>
              <h3 className="text-2xl font-semibold">Visión</h3>
              <p className="mt-3 text-sky-50">Convertirnos en el espacio de referencia para el cuidado animal, con innovación y un trato humano.</p>
            </motion.div>
          </div>
        </section>

        <section id="servicios" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.4em] text-emerald-700">Servicios</p>
              <h2 className="text-3xl font-semibold text-slate-900">Atención integral para cada etapa de tu mascota</h2>
            </div>
            <p className="max-w-2xl text-slate-600">Cada servicio está pensado para ofrecer prevención, diagnóstico y recuperación con el mayor cuidado posible.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <motion.article key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.05 }} className="overflow-hidden rounded-[1.75rem] border border-emerald-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <img src={service.image} alt={service.title} className="h-48 w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{service.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="promociones" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-emerald-500/20 bg-[linear-gradient(135deg,#0f172a_0%,#134e4a_100%)] p-8 text-white shadow-2xl lg:p-12">
            <div className="mb-8 max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.4em] text-emerald-300">Promociones</p>
              <h2 className="mt-2 text-3xl font-semibold">Ofertas vigentes para cuidar mejor a tu compañero</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {promotions.map((promo) => (
                <div key={promo} className="rounded-[1.5rem] border border-white/10 bg-white/10 p-6 backdrop-blur">
                  <p className="font-medium">{promo}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-8 rounded-[2rem] border border-emerald-100 bg-white/90 p-8 shadow-[0_12px_40px_rgba(16,185,129,0.08)] lg:grid-cols-[0.95fr_1.05fr] lg:p-12">
            <div className="flex flex-col justify-center">
              <p className="text-sm font-semibold uppercase tracking-[0.4em] text-emerald-700">Video institucional</p>
              <h2 className="mt-2 text-3xl font-semibold text-slate-900">Descubre la esencia de nuestra clínica</h2>
              <p className="mt-4 text-lg text-slate-600">Mira este video dentro de la página para conocer más sobre el cuidado, la tecnología y la calidez con la que atendemos a cada mascota.</p>
            </div>
            <div className="overflow-hidden rounded-[1.5rem] border border-emerald-100 bg-slate-950 shadow-2xl">
              <iframe
                className="aspect-video w-full"
                src="https://www.youtube.com/embed/RLh_sELXQGU?si=FEWXo8uWqkjH8i_j"
                title="Video institucional de la veterinaria"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-emerald-700">Nuestros pacientes</p>
            <h2 className="text-3xl font-semibold text-slate-900">Galería de mascotas atendidas con mucho cariño</h2>
          </div>
          <Swiper modules={[Autoplay, Pagination]} autoplay={{ delay: 2500 }} pagination={{ clickable: true }} spaceBetween={20} slidesPerView={1} breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}>
            {patients.map((patient) => (
              <SwiperSlide key={patient}>
                <img src={patient} alt="Mascota atendida" className="h-72 w-full rounded-[1.5rem] object-cover" />
              </SwiperSlide>
            ))}
          </Swiper>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-emerald-700">Testimonios</p>
            <h2 className="text-3xl font-semibold text-slate-900">Lo que dicen nuestros clientes</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <motion.article key={item.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-[1.75rem] border border-emerald-100 bg-white p-6 shadow-sm">
                <img src={item.image} alt={item.name} className="h-16 w-16 rounded-full object-cover" />
                <div className="mt-4 text-amber-500">{'★'.repeat(item.rating)}</div>
                <p className="mt-4 text-slate-600">“{item.comment}”</p>
                <p className="mt-4 font-semibold text-slate-900">{item.name}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="aliados" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.4em] text-emerald-700">Clientes y aliados</p>
              <h2 className="text-3xl font-semibold text-slate-900">Red de clientes y aliados estratégicos</h2>
            </div>
            <p className="max-w-2xl text-slate-600">Trabajamos en conjunto con organizaciones, laboratorios y marcas especializadas para elevar la calidad de cada tratamiento.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {strategicPartners.map((partner, index) => (
              <motion.article
                key={partner.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="rounded-[1.5rem] border border-emerald-100 bg-white p-6 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">{partner.type}</p>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">{partner.name}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{partner.description}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-[2rem] border border-emerald-100 bg-white/90 p-8 shadow-sm lg:grid-cols-[1fr_0.95fr] lg:p-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.4em] text-emerald-700">Horarios</p>
              <h2 className="mt-2 text-3xl font-semibold text-slate-900">Nuestro horario de atención</h2>
              <p className="mt-4 text-slate-600">Atendemos de lunes a viernes con horarios amplios y emergencias los fines de semana.</p>
              <table className="mt-6 min-w-full overflow-hidden rounded-2xl border border-slate-200 text-left text-sm">
                <thead className="bg-slate-100 text-slate-700">
                  <tr><th className="p-3">Día</th><th className="p-3">Horario</th></tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-200"><td className="p-3">Lunes</td><td className="p-3">9:00 - 18:00</td></tr>
                  <tr className="border-t border-slate-200"><td className="p-3">Martes</td><td className="p-3">9:00 - 18:00</td></tr>
                  <tr className="border-t border-slate-200"><td className="p-3">Miércoles</td><td className="p-3">9:00 - 18:00</td></tr>
                  <tr className="border-t border-slate-200"><td className="p-3">Jueves</td><td className="p-3">9:00 - 18:00</td></tr>
                  <tr className="border-t border-slate-200"><td className="p-3">Viernes</td><td className="p-3">9:00 - 19:00</td></tr>
                  <tr className="border-t border-slate-200"><td className="p-3">Sábado</td><td className="p-3">9:00 - 15:00</td></tr>
                  <tr className="border-t border-slate-200"><td className="p-3">Domingo</td><td className="p-3">Emergencias</td></tr>
                </tbody>
              </table>
            </div>
            <div className="space-y-6">
              <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50 p-6">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900"><Clock3 className="h-5 w-5 text-emerald-600" /> Proceso de atención</h3>
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-600">
                  <li>Registro</li>
                  <li>Evaluación médica</li>
                  <li>Diagnóstico</li>
                  <li>Tratamiento</li>
                  <li>Seguimiento</li>
                </ol>
              </div>
              <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50 p-6">
                <h3 className="text-lg font-semibold text-slate-900">Especialidades de la clínica</h3>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
                  <li>Medicina preventiva</li>
                  <li>Vacunación</li>
                  <li>Cirugía</li>
                  <li>Estética</li>
                  <li>Hospitalización</li>
                  <li>Nutrición</li>
                  <li>Emergencias</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="contacto" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-sm lg:grid-cols-[0.95fr_1.05fr] lg:p-12">
            <div className="space-y-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.4em] text-emerald-700">Contacto</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-900">Estamos listos para atender a tu mascota</h2>
              </div>
              <div className="space-y-3 text-slate-600">
                <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-emerald-600" /> (55) 1234-5678</p>
                <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-emerald-600" /> Av. Principal 123, Ciudad de México</p>
                <p className="flex items-center gap-3"><Clock3 className="h-5 w-5 text-emerald-600" /> Lunes a Domingo, atención integral</p>
              </div>
              <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50 p-4">
                <iframe
                  title="Ubicación de la veterinaria"
                  src="https://www.google.com/maps?q=19.432608,-99.133208&z=15&output=embed"
                  className="h-64 w-full rounded-[1rem] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="rounded-full bg-slate-100 p-3 text-slate-700 transition hover:bg-emerald-100 hover:text-emerald-700" aria-label="Facebook"><FaFacebookF /></a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="rounded-full bg-slate-100 p-3 text-slate-700 transition hover:bg-emerald-100 hover:text-emerald-700" aria-label="Instagram"><FaInstagram /></a>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="rounded-full bg-slate-100 p-3 text-slate-700 transition hover:bg-emerald-100 hover:text-emerald-700" aria-label="TikTok"><FaTiktok /></a>
                <a href="https://wa.me/5215512345678" target="_blank" rel="noreferrer" className="rounded-full bg-slate-100 p-3 text-slate-700 transition hover:bg-emerald-100 hover:text-emerald-700" aria-label="WhatsApp"><FaWhatsapp /></a>
              </div>
            </div>
            <form className="space-y-4 rounded-[1.5rem] border border-slate-100 bg-slate-50 p-6" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">Nombre<input className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100" type="text" name="nombre" value={formData.nombre} onChange={handleChange} placeholder="Tu nombre" aria-label="Nombre" /></label>
                <label className="text-sm font-medium text-slate-700">Correo<input className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100" type="email" name="correo" value={formData.correo} onChange={handleChange} placeholder="correo@ejemplo.com" aria-label="Correo" /></label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">Teléfono<input className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100" type="tel" name="telefono" value={formData.telefono} onChange={handleChange} placeholder="55 1234 5678" aria-label="Teléfono" /></label>
                <label className="text-sm font-medium text-slate-700">Asunto<input className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100" type="text" name="asunto" value={formData.asunto} onChange={handleChange} placeholder="Consulta o emergencia" aria-label="Asunto" /></label>
              </div>
              <label className="text-sm font-medium text-slate-700">Mensaje<textarea className="mt-2 min-h-32 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100" name="mensaje" value={formData.mensaje} onChange={handleChange} placeholder="Cuéntanos cómo podemos ayudarte" aria-label="Mensaje"></textarea></label>
              {feedback.message ? <p role="status" className={`rounded-xl px-3 py-2 text-sm ${feedback.type === 'success' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>{feedback.message}</p> : null}
              <button type="submit" disabled={isSubmitting} className="w-full rounded-full bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-400">{isSubmitting ? 'Enviando...' : 'Enviar mensaje'}</button>
            </form>
          </div>
        </section>

      </main>

      <footer className="border-t border-white/70 bg-slate-900/95 text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div>
            <h3 className="text-lg font-semibold text-white">Patitas Felices</h3>
            <p className="mt-3 text-sm">Atención veterinaria profesional, cálida y humana para tus mascotas.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Contacto</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>info@patitasfelices.com</li>
              <li>(55) 1234-5678</li>
              <li>Av. Principal 123</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Horarios</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>Lunes a Viernes 9:00 - 19:00</li>
              <li>Sábado 9:00 - 15:00</li>
              <li>Domingo Emergencias</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Enlaces</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/privacidad" className="hover:text-white">Aviso de privacidad</Link></li>
              <li><Link to="/terminos" className="hover:text-white">Términos y condiciones</Link></li>
              <li><a href="https://maps.google.com" target="_blank" rel="noreferrer" className="hover:text-white">Google Maps</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-4 text-center text-sm text-slate-400">© 2026 Patitas Felices. Todos los derechos reservados.</div>
      </footer>
    </div>
  )
}

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#f8f7f2_0%,#eef8f4_100%)] px-4 py-20 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-sm lg:p-12">
        <h1 className="text-3xl font-semibold text-slate-900">Aviso de privacidad</h1>
        <p className="mt-4 text-slate-600">Este sitio recopila datos de contacto únicamente para responder solicitudes y atender consultas de clientes.</p>
        <h2 className="mt-8 text-xl font-semibold text-slate-900">Información que recopilamos</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
          <li>Nombre</li>
          <li>Correo electrónico</li>
          <li>Teléfono</li>
          <li>Mensaje de contacto</li>
        </ul>
        <h2 className="mt-8 text-xl font-semibold text-slate-900">Uso de la información</h2>
        <p className="mt-3 text-slate-600">La información se utilizará únicamente para responder mensajes de contacto y gestionar solicitudes de atención.</p>
      </div>
    </div>
  )
}

function TermsPage() {
  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#f8f7f2_0%,#eef8f4_100%)] px-4 py-20 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-sm lg:p-12">
        <h1 className="text-3xl font-semibold text-slate-900">Términos y condiciones</h1>
        <p className="mt-4 text-slate-600">El uso de este sitio implica la aceptación de los siguientes términos. La información proporcionada es informativa y no sustituye diagnóstico veterinario profesional.</p>
        <ol className="mt-6 list-decimal space-y-2 pl-6 text-slate-600">
          <li>Los mensajes enviados por el formulario serán atendidos en el menor tiempo posible.</li>
          <li>Para emergencias, se recomienda acudir de forma inmediata a la clínica.</li>
          <li>La información publicada puede modificarse sin previo aviso.</li>
        </ol>
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/privacidad" element={<PrivacyPage />} />
      <Route path="/terminos" element={<TermsPage />} />
    </Routes>
  )
}

export default App
