
"use client";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Linkedin } from "lucide-react";

export default function Page() {
  const achievements = [
    {
      kpi: "Market share récord en La Rioja",
      detail:
        "Liderazgo de la Región Cuyo con 20 distribuidores y 27.000 clientes; récord de participación. [VALIDAR % exacto y periodo]",
    },
    {
      kpi: "Modelo de rentabilidad por SKU",
      detail:
        "Diseño e implementación de herramienta nacional de contribución marginal por SKU para decisiones de portafolio y pricing. [VALIDAR % impacto]",
    },
    {
      kpi: "Integraciones post‑M&A",
      detail:
        "Liderazgo de procesos de integración tras fusiones y adquisiciones, alineando estrategia, operaciones y P&L. [VALIDAR # de integraciones]",
    },
    {
      kpi: "Lanzamientos exitosos (Andes Origen)",
      detail:
        "Conducción del lanzamiento comercial con adopción nacional. [VALIDAR % distribución / sell‑in]",
    },
    {
      kpi: "Escalamiento de equipos",
      detail:
        "Desarrollo de área en Argentina, alcanzando ~30 personas para proyectos regionales. [VALIDAR # exacto]",
    },
    {
      kpi: "Gestión de portafolio y mix de canales",
      detail:
        "Incremento de rentabilidad a partir de mix HE / optimización de portafolio y ejecución omnicanal. [VALIDAR métricas]",
    },
  ];

  const cases = [
    {
      title: "Turnaround rentable Cuyo",
      impact:
        "+Share y +margen mediante rediseño de RTM, pricing táctico y desarrollo de distribuidores.",
      what:
        "Diagnóstico por territorio, tableros de KPIs, rituales comerciales y plan de ejecución por canal.",
    },
    {
      title: "Modelo SKU Profit & S&OP",
      impact: "Visibilidad end‑to‑end para decisiones de portafolio y promociones.",
      what:
        "Modelo de contribución marginal por SKU, integración con presupuesto y S&OP. [VALIDAR stack]",
    },
    {
      title: "Integración post‑adquisición",
      impact: "Sinergias rápidas y continuidad comercial sin pérdida de servicio.",
      what: "Mapa de procesos, gobierno y playbooks de 90 días para ventas y TMKT.",
    },
  ];

  const methodology = [
    "Diagnóstico 360°: cliente, canal, portafolio, operaciones y P&L",
    "Estrategia comercial y RTM por territorio/canal",
    "Gobierno de KPI: cadencia de tableros y rituales de performance",
    "Capacitación de líderes y equipos (ventas, KAM, distribuidores)",
    "Ejecución ágil: pilotos de 90 días y escalado",
    "Cierre y aprendizaje: playbooks y transferencia",
  ];

  const testimonials = [
    {
      quote:
        "Celeste nos ayudó a ordenar la ejecución comercial y a enfocarnos en lo que movía el P&L. El equipo ganó velocidad y claridad.",
      author: "Director Comercial, CPG [Placeholder]",
    },
    {
      quote:
        "Su combinación de liderazgo humano y disciplina de procesos elevó los estándares del equipo de ventas.",
      author: "Gerente General, Bebidas [Placeholder]",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100" />
        <div className="relative mx-auto max-w-6xl px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid items-center gap-8 md:grid-cols-2"
          >
            <div>
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                Celeste Montoya
              </h1>
              <p className="mt-2 text-xl text-slate-700">
                Directora de Ventas | Estrategia Comercial | Liderazgo de Alto
                Rendimiento
              </p>
              <p className="mt-6 text-slate-700">
                MBA (IAE) · +15 años en AB InBev y consultoría. Transformo
                equipos y P&L mediante estrategia comercial, RTM, pricing y
                ejecución con foco en rentabilidad sostenible.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="mailto:celemontoya@hotmail.com"
                  className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-white shadow hover:opacity-90"
                >
                  <Mail className="h-5 w-5" /> Contactar
                </a>
                <a
                  href="https://www.linkedin.com/in/celeste-montoya"
                  className="inline-flex items-center gap-2 rounded-2xl border px-5 py-3 hover:bg-slate-50"
                >
                  <Linkedin className="h-5 w-5" /> LinkedIn
                </a>
                <a
                  href="#casos"
                  className="inline-flex items-center gap-2 rounded-2xl border px-5 py-3 hover:bg-slate-50"
                >
                  Ver casos <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>
            <div className="rounded-3xl border bg-white/70 p-6 shadow-sm">
              <h2 className="text-lg font-semibold">Propuesta de valor</h2>
              <p className="mt-3 text-slate-700">
                Liderazgo comercial que combina visión estratégica y rigor
                operativo para convertir desafíos de crecimiento en resultados
                medibles: share, margen y eficiencia por canal.
              </p>
              <ul className="mt-4 list-disc space-y-1 pl-6 text-sm text-slate-700">
                <li>RTM y expansión territorial</li>
                <li>Gestión de distribuidores y KAM</li>
                <li>Pricing & portafolio por contribución</li>
                <li>Transformación y reingeniería comercial</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Logros */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-semibold">Logros seleccionados</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {achievements.map((a, i) => (
            <div key={i} className="rounded-2xl border p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-900">{a.kpi}</p>
              <p className="mt-2 text-sm text-slate-700">{a.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Casos */}
      <section id="casos" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-semibold">Casos prácticos</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {cases.map((c, i) => (
            <div key={i} className="rounded-2xl border p-5 shadow-sm">
              <p className="font-medium">{c.title}</p>
              <p className="mt-2 text-sm text-slate-700">Impacto: {c.impact}</p>
              <p className="mt-2 text-sm text-slate-700">Qué hice: {c.what}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Metodología */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-semibold">Metodología comercial</h2>
        <ol className="mt-4 grid list-decimal gap-3 pl-6 md:grid-cols-2">
          {methodology.map((step, i) => (
            <li key={i} className="text-sm text-slate-700">
              {step}
            </li>
          ))}
        </ol>
      </section>

      {/* Testimonios */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-semibold">Testimonios</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <figure key={i} className="rounded-2xl border p-5 shadow-sm">
              <blockquote className="text-sm text-slate-700">“{t.quote}”</blockquote>
              <figcaption className="mt-2 text-xs font-medium text-slate-600">
                — {t.author}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl border bg-slate-50 p-8">
          <h2 className="text-2xl font-semibold">¿Hablamos?</h2>
          <p className="mt-2 text-slate-700">
            Busco desafíos en Dirección / Head of Sales para compañías con
            ambición de crecimiento rentable en LatAm.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href="mailto:celemontoya@hotmail.com"
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-white shadow hover:opacity-90"
            >
              <Mail className="h-5 w-5" /> Contactar
            </a>
            <a
              href="https://www.linkedin.com/in/celeste-montoya"
              className="inline-flex items-center gap-2 rounded-2xl border px-5 py-3 hover:bg-slate-100"
            >
              <Linkedin className="h-5 w-5" /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-10 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Celeste Montoya · MBA IAE · Español / Inglés
      </footer>
    </div>
  );
}
