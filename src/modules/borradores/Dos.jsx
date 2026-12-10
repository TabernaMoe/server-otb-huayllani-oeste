import {
  ArrowRightIcon,
  BanknotesIcon,
  Bars3Icon,
  CalendarDaysIcon,
  CheckCircleIcon,
  ClipboardDocumentCheckIcon,
  DocumentChartBarIcon,
  EnvelopeIcon,
  HomeModernIcon,
  MapPinIcon,
  MegaphoneIcon,
  PhoneIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  UsersIcon,
  WrenchScrewdriverIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

import { useState } from 'react';

const accesos = [
  {
    title: 'Servicio de agua',
    description: 'Consultas, avisos y mantenimiento del servicio.',
    icon: WrenchScrewdriverIcon,
  },
  {
    title: 'Comunicados',
    description: 'Mantente informado con los últimos avisos.',
    icon: MegaphoneIcon,
  },
  {
    title: 'Actividades',
    description: 'Reuniones, campañas y eventos comunitarios.',
    icon: CalendarDaysIcon,
  },
  {
    title: 'Transparencia',
    description: 'Informes, proyectos y rendición de cuentas.',
    icon: DocumentChartBarIcon,
  },
];

const comunicados = [
  {
    id: 1,
    tipo: 'Servicio de agua',
    titulo: 'Corte programado de agua',
    fecha: '29 de agosto de 2026',
    descripcion:
      'Se comunica a todos los vecinos que se realizará un corte programado por trabajos de mantenimiento.',
  },
  {
    id: 2,
    tipo: 'Reunión',
    titulo: 'Reunión general de vecinos',
    fecha: '31 de agosto de 2026',
    descripcion:
      'Se convoca a todos los socios y vecinos a participar de la próxima reunión general de nuestra OTB.',
  },
  {
    id: 3,
    tipo: 'Comunicado',
    titulo: 'Actualización de datos de socios',
    fecha: '27 de agosto de 2026',
    descripcion:
      'Solicitamos a los socios actualizar sus datos personales para mantener nuestros registros al día.',
  },
];

const actividades = [
  {
    dia: '31',
    mes: 'AGO',
    titulo: 'Reunión general de vecinos',
    hora: '19:00',
    lugar: 'Sede de la OTB',
  },
  {
    dia: '05',
    mes: 'SEP',
    titulo: 'Limpieza comunitaria',
    hora: '08:00',
    lugar: 'Plaza principal',
  },
  {
    dia: '12',
    mes: 'SEP',
    titulo: 'Mantenimiento del sistema de agua',
    hora: '07:30',
    lugar: 'Tanque principal',
  },
];

const directiva = [
  {
    nombre: 'Juan Pérez',
    cargo: 'Presidente',
    iniciales: 'JP',
  },
  {
    nombre: 'María López',
    cargo: 'Vicepresidenta',
    iniciales: 'ML',
  },
  {
    nombre: 'Carlos Flores',
    cargo: 'Secretario de Hacienda',
    iniciales: 'CF',
  },
  {
    nombre: 'Ana Vargas',
    cargo: 'Secretaria de Actas',
    iniciales: 'AV',
  },
];

export default function InicioOTB() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* ============================================
          NAVBAR
      ============================================ */}

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-700 text-white">
              <HomeModernIcon className="h-6 w-6" />
            </div>

            <div>
              <p className="font-black leading-none text-slate-900">
                OTB Villa Esperanza
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Comunidad organizada
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {[
              'Inicio',
              'Nosotros',
              'Servicios',
              'Comunicados',
              'Transparencia',
              'Contacto',
            ].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-semibold text-slate-600 transition hover:text-emerald-700"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <button
              type="button"
              className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-800"
            >
              Ingresar
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-slate-700 lg:hidden"
          >
            {menuOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-5 py-5 lg:hidden">
            <nav className="flex flex-col gap-2">
              {[
                'Inicio',
                'Nosotros',
                'Servicios',
                'Comunicados',
                'Transparencia',
                'Contacto',
              ].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {item}
                </a>
              ))}

              <button
                type="button"
                className="mt-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white"
              >
                Ingresar
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* ============================================
          HERO
      ============================================ */}

      <section
        id="inicio"
        className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800"
      >
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />

        <div className="absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <span className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-200">
              Organización Territorial de Base
            </span>

            <h1 className="mt-6 max-w-2xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Juntos construimos una mejor comunidad
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-emerald-100">
              Información, servicios y comunicación directa para todos los
              vecinos de nuestra OTB.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-emerald-900 transition hover:bg-emerald-50"
              >
                Ver comunicados
                <ArrowRightIcon className="h-5 w-5" />
              </button>

              <button
                type="button"
                className="rounded-xl border border-white/30 px-6 py-3.5 font-bold text-white transition hover:bg-white/10"
              >
                Conoce nuestra OTB
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur">
              <div className="flex min-h-[390px] items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-700 to-emerald-950">
                <div className="text-center text-white">
                  <HomeModernIcon className="mx-auto h-24 w-24 text-emerald-300" />

                  <p className="mt-6 text-xl font-bold">Nuestra comunidad</p>

                  <p className="mt-2 text-sm text-emerald-200">
                    Aquí puedes colocar una fotografía de la OTB
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-5 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-100 p-3">
                  <UsersIcon className="h-6 w-6 text-emerald-700" />
                </div>

                <div>
                  <p className="text-2xl font-black">+400</p>

                  <p className="text-xs text-slate-500">Vecinos registrados</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          ACCESOS RÁPIDOS
      ============================================ */}

      <section
        id="servicios"
        className="relative z-10 mx-auto -mt-8 max-w-7xl px-5 lg:px-8"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {accesos.map((item) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-lg shadow-slate-200/50 transition hover:-translate-y-1 hover:border-emerald-200"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-700 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-5 font-bold">{item.title}</h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>

                <div className="mt-4 flex items-center gap-1 text-sm font-bold text-emerald-700">
                  Ver más
                  <ArrowRightIcon className="h-4 w-4" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ============================================
          COMUNICADOS
      ============================================ */}

      <section
        id="comunicados"
        className="mx-auto max-w-7xl px-5 py-24 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-emerald-700">
              Información
            </span>

            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
              Últimos comunicados
            </h2>

            <p className="mt-3 max-w-2xl text-slate-500">
              Conoce los últimos avisos y novedades de nuestra comunidad.
            </p>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-2 font-bold text-emerald-700"
          >
            Ver todos
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {comunicados.map((comunicado) => (
            <article
              key={comunicado.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  {comunicado.tipo}
                </span>

                <MegaphoneIcon className="h-5 w-5 text-slate-400" />
              </div>

              <p className="mt-5 text-sm font-medium text-slate-400">
                {comunicado.fecha}
              </p>

              <h3 className="mt-2 text-xl font-bold">{comunicado.titulo}</h3>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                {comunicado.descripcion}
              </p>

              <button
                type="button"
                className="mt-6 flex items-center gap-1 text-sm font-bold text-emerald-700"
              >
                Leer comunicado
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* ============================================
          NOSOTROS
      ============================================ */}

      <section id="nosotros" className="bg-slate-50 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <div className="rounded-3xl bg-emerald-900 p-10 text-white">
            <HomeModernIcon className="h-16 w-16 text-emerald-300" />

            <h3 className="mt-8 text-3xl font-black">
              Una organización al servicio de nuestros vecinos
            </h3>

            <p className="mt-5 leading-7 text-emerald-100">
              Promovemos la participación comunitaria, el mejoramiento de
              nuestros servicios y una gestión responsable y transparente.
            </p>
          </div>

          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-emerald-700">
              Nuestra OTB
            </span>

            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Trabajamos juntos por nuestra comunidad
            </h2>

            <p className="mt-6 leading-7 text-slate-500">
              Nuestra OTB trabaja por el bienestar y desarrollo de la zona,
              promoviendo la participación vecinal, la transparencia y la mejora
              constante de nuestros servicios comunitarios.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {[
                ['+400', 'Socios'],
                ['15', 'Años'],
                ['12', 'Proyectos'],
              ].map(([valor, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-slate-200 bg-white p-5 text-center"
                >
                  <p className="text-3xl font-black text-emerald-700">
                    {valor}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          SERVICIO DE AGUA
      ============================================ */}

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-sky-950 to-emerald-950 text-white">
          <div className="grid gap-12 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
            <div>
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-emerald-100">
                Servicio comunitario
              </span>

              <h2 className="mt-6 text-3xl font-black sm:text-4xl">
                Servicio de agua
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-slate-200">
                Consulta información importante relacionada con el servicio de
                agua de nuestra comunidad.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  'Fechas de cobro',
                  'Comunicados del servicio',
                  'Cortes programados',
                  'Mantenimiento',
                  'Información de tarifas',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircleIcon className="h-5 w-5 text-emerald-400" />

                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="mt-8 rounded-xl bg-white px-6 py-3 font-bold text-emerald-950"
              >
                Más información
              </button>
            </div>

            <div className="flex items-center justify-center">
              <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/10 p-7 backdrop-blur">
                <p className="text-sm text-slate-300">Consulta rápida</p>

                <h3 className="mt-2 text-2xl font-bold">
                  Consulta tu deuda de agua
                </h3>

                <p className="mt-3 text-sm text-slate-300">
                  Ingresa tu número de acción o medidor.
                </p>

                <input
                  type="text"
                  placeholder="Ej. ACC-001"
                  className="mt-6 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-slate-400 focus:border-emerald-400"
                />

                <button
                  type="button"
                  className="mt-3 w-full rounded-xl bg-emerald-500 px-5 py-3 font-bold text-white transition hover:bg-emerald-400"
                >
                  Consultar
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          ACTIVIDADES
      ============================================ */}

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-emerald-700">
              Comunidad
            </span>

            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Próximas actividades
            </h2>
          </div>

          <div className="mx-auto mt-10 max-w-4xl space-y-4">
            {actividades.map((actividad) => (
              <div
                key={`${actividad.dia}-${actividad.titulo}`}
                className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
              >
                <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-emerald-700 text-white">
                  <span className="text-2xl font-black">{actividad.dia}</span>

                  <span className="text-xs font-bold">{actividad.mes}</span>
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-bold">{actividad.titulo}</h3>

                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-500">
                    <span>🕐 {actividad.hora}</span>

                    <span>📍 {actividad.lugar}</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-700"
                >
                  Ver detalle
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          TRANSPARENCIA
      ============================================ */}

      <section
        id="transparencia"
        className="mx-auto max-w-7xl px-5 py-24 lg:px-8"
      >
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-emerald-700">
            Gestión responsable
          </span>

          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Transparencia y gestión
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            Conoce cómo se administran los recursos y proyectos de nuestra
            comunidad.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              titulo: 'Reportes',
              icon: DocumentChartBarIcon,
            },
            {
              titulo: 'Rendición de cuentas',
              icon: BanknotesIcon,
            },
            {
              titulo: 'Proyectos',
              icon: ClipboardDocumentCheckIcon,
            },
            {
              titulo: 'Gestión actual',
              icon: ShieldCheckIcon,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.titulo}
                className="rounded-2xl border border-slate-200 bg-white p-7 text-left transition hover:border-emerald-300 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50">
                  <Icon className="h-6 w-6 text-emerald-700" />
                </div>

                <h3 className="mt-5 font-bold">{item.titulo}</h3>

                <p className="mt-2 text-sm text-slate-500">
                  Consulta información pública de nuestra administración.
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* ============================================
          DIRECTIVA
      ============================================ */}

      <section className="bg-emerald-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-emerald-300">
              Representantes
            </span>

            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Nuestra directiva
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-emerald-100">
              Conoce a los representantes responsables de nuestra gestión.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {directiva.map((persona) => (
              <article
                key={persona.nombre}
                className="rounded-2xl border border-white/10 bg-white/10 p-6 text-center"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-xl font-black">
                  {persona.iniciales}
                </div>

                <h3 className="mt-5 text-lg font-bold">{persona.nombre}</h3>

                <p className="mt-1 text-sm text-emerald-200">{persona.cargo}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          CONTACTO
      ============================================ */}

      <section id="contacto" className="bg-slate-50 py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-emerald-700">
              Contacto
            </span>

            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              ¿Necesitas comunicarte con nosotros?
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-slate-500">
              Puedes comunicarte con nuestra directiva o acudir a nuestras
              oficinas en los horarios de atención.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-emerald-100 p-3">
                  <MapPinIcon className="h-6 w-6 text-emerald-700" />
                </div>

                <div>
                  <p className="font-bold">Sede OTB Villa Esperanza</p>

                  <p className="text-sm text-slate-500">Cochabamba, Bolivia</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-emerald-100 p-3">
                  <PhoneIcon className="h-6 w-6 text-emerald-700" />
                </div>

                <div>
                  <p className="font-bold">+591 70000000</p>

                  <p className="text-sm text-slate-500">
                    Lunes a viernes, 18:00 - 20:00
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-emerald-100 p-3">
                  <EnvelopeIcon className="h-6 w-6 text-emerald-700" />
                </div>

                <div>
                  <p className="font-bold">contacto@otb.com</p>

                  <p className="text-sm text-slate-500">Correo institucional</p>
                </div>
              </div>
            </div>
          </div>

          <form className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
            <h3 className="text-xl font-bold">Envíanos un mensaje</h3>

            <div className="mt-6 grid gap-5">
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Nombre completo
                </label>

                <input
                  type="text"
                  placeholder="Tu nombre"
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Teléfono
                </label>

                <input
                  type="text"
                  placeholder="70000000"
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Mensaje
                </label>

                <textarea
                  rows="5"
                  placeholder="Escribe tu mensaje..."
                  className="mt-2 w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                />
              </div>

              <button
                type="button"
                className="rounded-xl bg-emerald-700 px-5 py-3.5 font-bold text-white transition hover:bg-emerald-800"
              >
                Enviar mensaje
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* ============================================
          FOOTER
      ============================================ */}

      <footer className="bg-slate-950 text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600">
                <HomeModernIcon className="h-6 w-6 text-white" />
              </div>

              <div>
                <p className="font-bold text-white">OTB Villa Esperanza</p>

                <p className="text-xs text-slate-400">Comunidad organizada</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-6 text-slate-400">
              Trabajamos por el desarrollo, participación y bienestar de nuestra
              comunidad.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white">Navegación</h4>

            <div className="mt-5 space-y-3 text-sm">
              <p>Inicio</p>
              <p>Nosotros</p>
              <p>Servicios</p>
              <p>Comunicados</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white">Servicios</h4>

            <div className="mt-5 space-y-3 text-sm">
              <p>Servicio de agua</p>
              <p>Actividades</p>
              <p>Transparencia</p>
              <p>Reportes</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white">Contacto</h4>

            <div className="mt-5 space-y-3 text-sm text-slate-400">
              <p>Cochabamba, Bolivia</p>
              <p>+591 70000000</p>
              <p>contacto@otb.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-6 text-xs text-slate-500 sm:flex-row lg:px-8">
            <p>© 2026 OTB Villa Esperanza. Todos los derechos reservados.</p>

            <p>Sistema de Gestión OTB</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
