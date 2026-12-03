import { ArrowRight, ExternalLink } from 'lucide-react'
import type { EvidenciaEnlace } from '../../../content/tipos'

/** Tarjetas con enlace a una evidencia que vive en otra semana o fuera de la landing. */
export function EnlacesEvidencia({ evidencia }: { evidencia: EvidenciaEnlace }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {evidencia.enlaces.map((e) => (
        <li key={e.href}>
          <a
            href={e.href}
            {...(e.externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            // Si el enlace interno ya es la dirección actual, se fuerza el aviso para abrir la pestaña de destino.
            onClick={() => !e.externo && location.hash === e.href && window.dispatchEvent(new HashChangeEvent('hashchange'))}
            className="group tarjeta flex h-full flex-col justify-between gap-4 p-5 transition hover:-translate-y-0.5 hover:border-petroleo-300 hover:shadow-md"
          >
            <span>
              <span className="block font-semibold text-petroleo-900">{e.titulo}</span>
              <span className="mt-1 block text-sm leading-relaxed text-gris">{e.texto}</span>
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-petroleo-700 group-hover:text-coral-700">
              {e.boton}
              {e.externo ? <ExternalLink className="size-4" aria-hidden /> : <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />}
              {e.externo && <span className="sr-only">(se abre en una pestaña nueva)</span>}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
