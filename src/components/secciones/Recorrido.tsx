import { ArrowRight, CalendarDays } from 'lucide-react'
import type { Semana } from '../../content/tipos'
import { perfil } from '../../content/perfil'
import { EncabezadoSeccion } from '../ui/EncabezadoSeccion'
import { Revelar } from '../ui/Revelar'

/** Línea de tiempo de las semanas del curso, generada a partir del registro de semanas. */
export function Recorrido({ semanas }: { semanas: Semana[] }) {
  // Las semanas sin sesión temática (p. ej., examen parcial) solo figuran en el menú.
  const numeros = Array.from({ length: perfil.totalSemanas }, (_, i) => i + 1).filter((n) => !perfil.semanasSinSesion.some((x) => x.numero === n))
  const pasos = numeros.map((n) => ({ n, s: semanas.find((x) => x.numero === n) }))
  const pendientes = pasos.filter((p) => !p.s).map((p) => p.n)
  // Filas de hasta 7 pasos, para que la línea de tiempo se lea bien también en el celular.
  const filas = Array.from({ length: Math.ceil(pasos.length / 7) }, (_, i) => pasos.slice(i * 7, i * 7 + 7))

  return (
    <section id="recorrido" aria-labelledby="titulo-recorrido" className="bg-papel py-20 md:py-28">
      <div className="contenedor">
        <EncabezadoSeccion id="titulo-recorrido" indice="02" antetitulo="Mi recorrido de aprendizaje" titulo="Semana a semana">
          Cada semana sigue una misma secuencia: comprendo la teoría, la aplico en la práctica y reflexiono sobre lo aprendido. Las siguientes se incorporarán a medida que avance el curso.
        </EncabezadoSeccion>

        <Revelar>
          <div className="space-y-6" role="group" aria-label={`${pasos.length} semanas de clases del curso`}>
            {filas.map((fila, f) => (
              <ol key={f} className="relative grid grid-cols-7 gap-1">
                <span
                  aria-hidden
                  className="absolute top-[0.6rem] left-[7%] h-px bg-gradient-to-r from-coral-400 via-petroleo-300 to-lavanda-300"
                  style={{ width: `${((fila.length - 1) / 7) * 100}%` }}
                />
                {fila.map(({ n, s }) => (
                  <li key={n} className="relative flex flex-col items-center text-center">
                    {s ? (
                      <a href={`#${s.slug}`} className="group flex flex-col items-center gap-2">
                        <span className="relative z-10 size-5 rounded-full bg-coral-500 ring-6 ring-coral-50 transition group-hover:scale-110" />
                        <span className="text-xs font-semibold text-petroleo-900 sm:text-sm">
                          <span className="sm:hidden">S{n}</span>
                          <span className="hidden sm:inline">Semana {n}</span>
                        </span>
                      </a>
                    ) : (
                      <div className="flex flex-col items-center gap-2" aria-label={`Semana ${n}: próximamente`}>
                        <span className="relative z-10 size-5 rounded-full border-2 border-dashed border-petroleo-300 bg-papel" />
                        <span className="text-xs text-gris sm:text-sm">
                          <span className="sm:hidden">S{n}</span>
                          <span className="hidden sm:inline">Semana {n}</span>
                        </span>
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            ))}
          </div>
        </Revelar>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {semanas.map((s, i) => (
            <Revelar key={s.slug} retraso={i * 0.08}>
              <a href={`#${s.slug}`} className="group tarjeta block p-6 transition hover:-translate-y-1 hover:border-petroleo-300 hover:shadow-lg">
                <p className="eyebrow text-coral-700">Semana {s.numero}</p>
                <h3 className="mt-2 font-display text-xl leading-snug font-semibold text-petroleo-900">{s.titulo}</h3>
                <ul className="mt-4 space-y-1.5 text-sm text-gris">
                  {s.sesiones.map((ses) => (
                    <li key={ses.tipo} className="flex items-center gap-2">
                      <CalendarDays className="size-4 text-salvia-700" aria-hidden />
                      <span>
                        <span className="font-medium text-tinta">{ses.tipo}:</span> <time dateTime={ses.fechaISO}>{ses.fecha}</time>
                      </span>
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-petroleo-700">
                  Recorrer la semana <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
                </span>
              </a>
            </Revelar>
          ))}
          {pendientes.length > 0 && (
            <Revelar retraso={0.12} className={['md:col-span-3', 'md:col-span-2', 'md:col-span-1'][semanas.length % 3]}>
              <div className="flex h-full flex-col justify-center rounded-3xl border border-dashed border-petroleo-300 p-6 text-gris">
                <p className="eyebrow text-petroleo-500">
                  {pendientes.length === 1 ? `Semana ${pendientes[0]}` : `Semanas ${pendientes[0]} a ${pendientes.at(-1)}`}
                </p>
                <p className="mt-2 text-sm leading-relaxed">{pendientes.length === 1 ? 'Se incorporará cuando estén disponibles sus materiales.' : 'Se incorporarán cuando estén disponibles sus materiales.'}</p>
              </div>
            </Revelar>
          )}
        </div>
      </div>
    </section>
  )
}
