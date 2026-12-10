import {
  BanknotesIcon,
  ChartBarIcon,
  ChevronRightIcon,
  CreditCardIcon,
  DocumentChartBarIcon,
  HomeIcon,
  UsersIcon,
  WalletIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';

const stats = [
  {
    title: 'Total socios',
    value: '428',
    description: '12 nuevos este mes',
    icon: UsersIcon,
  },
  {
    title: 'Cobros del mes',
    value: 'Bs 8.450',
    description: '86 pagos registrados',
    icon: BanknotesIcon,
  },
  {
    title: 'Cobros pendientes',
    value: '34',
    description: 'Bs 3.240 pendientes',
    icon: CreditCardIcon,
  },
  {
    title: 'Saldo en caja',
    value: 'Bs 12.680',
    description: 'Caja actualmente abierta',
    icon: WalletIcon,
  },
];

const menuItems = [
  {
    name: 'Inicio',
    icon: HomeIcon,
    active: true,
  },
  {
    name: 'Socios',
    icon: UsersIcon,
  },
  {
    name: 'Acciones',
    icon: WrenchScrewdriverIcon,
  },
  {
    name: 'Cobros de agua',
    icon: BanknotesIcon,
  },
  {
    name: 'Caja',
    icon: WalletIcon,
  },
  {
    name: 'Reportes',
    icon: DocumentChartBarIcon,
  },
];

const pagos = [
  {
    id: 1,
    socio: 'Juan Carlos López',
    accion: 'ACC-001',
    fecha: '29/08/2026',
    monto: 85,
    estado: 'Pagado',
  },
  {
    id: 2,
    socio: 'María Quispe',
    accion: 'ACC-024',
    fecha: '29/08/2026',
    monto: 120,
    estado: 'Pagado',
  },
  {
    id: 3,
    socio: 'Carlos Fernández',
    accion: 'ACC-118',
    fecha: '28/08/2026',
    monto: 95,
    estado: 'Pagado',
  },
  {
    id: 4,
    socio: 'Ana Flores',
    accion: 'ACC-056',
    fecha: '28/08/2026',
    monto: 80,
    estado: 'Pagado',
  },
];

export default function DashboardOTB() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <aside className="hidden w-64 flex-col bg-emerald-950 text-white lg:flex">
          <div className="border-b border-white/10 px-6 py-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500">
                <span className="text-xl font-black">O</span>
              </div>

              <div>
                <h1 className="font-bold">Sistema OTB</h1>

                <p className="text-xs text-emerald-200">Administración</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 space-y-1 px-3 py-6">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  type="button"
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    item.active
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-950/30'
                      : 'text-emerald-100 hover:bg-white/10'
                  }`}
                >
                  <Icon className="h-5 w-5" />

                  {item.name}
                </button>
              );
            })}
          </nav>

          <div className="border-t border-white/10 p-4">
            <div className="rounded-xl bg-white/10 p-4">
              <p className="text-xs text-emerald-200">Gestión activa</p>

              <p className="mt-1 font-bold">Gestión 2026</p>

              <span className="mt-3 inline-flex rounded-full bg-emerald-400/20 px-2.5 py-1 text-xs font-semibold text-emerald-200">
                Activa
              </span>
            </div>
          </div>
        </aside>

        {/* CONTENIDO */}
        <main className="flex-1">
          {/* HEADER */}
          <header className="border-b border-slate-200 bg-white">
            <div className="flex items-center justify-between px-5 py-4 lg:px-8">
              <div>
                <p className="text-sm text-slate-500">Panel administrativo</p>

                <h2 className="text-xl font-bold text-slate-900">
                  Buenos días, Administrador
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-semibold text-slate-800">
                    Administrador
                  </p>

                  <p className="text-xs text-slate-500">admin@otb.com</p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
                  AD
                </div>
              </div>
            </div>
          </header>

          <div className="space-y-8 p-5 lg:p-8">
            {/* TÍTULO */}
            <section className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h2 className="text-2xl font-black tracking-tight text-slate-900">
                  Resumen general
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Información general de la administración de la OTB.
                </p>
              </div>

              <button
                type="button"
                className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
              >
                + Registrar cobro
              </button>
            </section>

            {/* CARDS */}
            <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <article
                    key={stat.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-500">
                          {stat.title}
                        </p>

                        <p className="mt-2 text-2xl font-black text-slate-900">
                          {stat.value}
                        </p>
                      </div>

                      <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                        <Icon className="h-6 w-6" />
                      </div>
                    </div>

                    <p className="mt-4 text-xs text-slate-500">
                      {stat.description}
                    </p>
                  </article>
                );
              })}
            </section>

            {/* CONTENIDO CENTRAL */}
            <section className="grid gap-6 xl:grid-cols-3">
              {/* INGRESOS */}
              <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Ingresos mensuales
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Cobros registrados durante la gestión.
                    </p>
                  </div>

                  <ChartBarIcon className="h-6 w-6 text-slate-400" />
                </div>

                <div className="mt-8 flex h-56 items-end gap-3">
                  {[45, 62, 40, 75, 53, 88, 68, 92, 77, 84, 70, 95].map(
                    (height, index) => (
                      <div
                        key={index}
                        className="flex flex-1 flex-col items-center justify-end gap-2"
                      >
                        <div className="flex h-44 w-full items-end">
                          <div
                            className="w-full rounded-t-lg bg-emerald-500 transition hover:bg-emerald-600"
                            style={{
                              height: `${height}%`,
                            }}
                          />
                        </div>

                        <span className="text-[10px] text-slate-400">
                          {
                            [
                              'Ene',
                              'Feb',
                              'Mar',
                              'Abr',
                              'May',
                              'Jun',
                              'Jul',
                              'Ago',
                              'Sep',
                              'Oct',
                              'Nov',
                              'Dic',
                            ][index]
                          }
                        </span>
                      </div>
                    ),
                  )}
                </div>
              </article>

              {/* RESUMEN COBROS */}
              <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-bold text-slate-900">Estado de cobros</h3>

                <p className="mt-1 text-sm text-slate-500">Periodo actual</p>

                <div className="mt-7 flex justify-center">
                  <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-emerald-100">
                    <div className="absolute inset-3 rounded-full border-[15px] border-emerald-500 border-r-amber-400" />

                    <div className="z-10 text-center">
                      <p className="text-3xl font-black text-slate-900">82%</p>

                      <p className="text-xs text-slate-500">Cobrado</p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 space-y-4">
                  <div className="flex justify-between">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />

                      <span className="text-sm text-slate-600">Pagados</span>
                    </div>

                    <span className="font-bold text-slate-800">156</span>
                  </div>

                  <div className="flex justify-between">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />

                      <span className="text-sm text-slate-600">Pendientes</span>
                    </div>

                    <span className="font-bold text-slate-800">34</span>
                  </div>
                </div>
              </article>
            </section>

            {/* TABLA */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 p-6">
                <div>
                  <h3 className="font-bold text-slate-900">Últimos cobros</h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Movimientos registrados recientemente.
                  </p>
                </div>

                <button
                  type="button"
                  className="flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                >
                  Ver todos
                  <ChevronRightIcon className="h-4 w-4" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-6 py-4">Socio</th>

                      <th className="px-6 py-4">Acción</th>

                      <th className="px-6 py-4">Fecha</th>

                      <th className="px-6 py-4">Monto</th>

                      <th className="px-6 py-4">Estado</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {pagos.map((pago) => (
                      <tr
                        key={pago.id}
                        className="transition hover:bg-slate-50"
                      >
                        <td className="px-6 py-4">
                          <p className="font-semibold text-slate-800">
                            {pago.socio}
                          </p>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-500">
                          {pago.accion}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-500">
                          {pago.fecha}
                        </td>

                        <td className="px-6 py-4 font-bold text-slate-800">
                          Bs {pago.monto}
                        </td>

                        <td className="px-6 py-4">
                          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                            {pago.estado}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
