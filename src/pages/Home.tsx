import { Link } from 'react-router-dom'

const beneficios = [
  //{
    //title: 'Descuento Flixbus',
    //description: 'Descuentos especiales para estudiantes UC en viajes en bus.',
    //link: 'https://www.hiphiphour.com/77ae13c817cbc332e855',
    //icon: '🚌',
  },
  //{
    //title: 'Becas FEUC',
    //description: 'Becas de alimentación, materiales y apoyo económico.',
    //link: '/becas-feuc-cs',
    //icon: '💰',
  },
  //{
    //title: 'Descuentos culturales',
    //description: 'Acceso preferencial a eventos culturales y deportivos.',
    //link: '#',
    //icon: '🎭',
  },
  {
    title: 'Apoyo académico',
    description: 'Recursos y acompañamiento para tu vida universitaria.',
    link: '#',
    icon: '📚',
  },
]

export default function Home() {
  return (
    <>
      <section
        className="relative isolate min-h-[50vh] overflow-hidden rounded-3xl bg-cover bg-center shadow-card"
        style={{ backgroundImage: 'url(/casa-central-universidad.jpg)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/70 via-primary/45 to-coral/40" />
        <div className="absolute inset-0 bg-black/12 mix-blend-multiply" />
        <div className="relative flex min-h-[50vh] flex-col items-center justify-center px-6 py-12 text-center">
          <div className="mb-6 rounded-2xl bg-white/95 p-3 shadow-xl">
            <img
              src="/assets/logo feuc 2027.png"
              alt="Logo FEUC"
              className="h-14 w-auto md:h-20"
            />
          </div>
          <h1 className="text-2xl font-semibold text-white drop-shadow-lg md:text-3xl">
            Federación de Estudiantes de la<br />
            Pontificia Universidad Católica de Chile
          </h1>
        </div>
      </section>
      
    
<section className="py-12">
  <div className="grid gap-6 md:grid-cols-2">
    <div className="min-w-0">
      <div className="mb-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Equipo FEUC 2027
        </p>
        <h2 className="text-2xl font-semibold text-ink">
          Conoce a nuestro equipo
        </h2>
      </div>
      <Link
        to="/directiva"
        aria-label="Conoce al Equipo FEUC 2027. Ir a la página Directiva."
        className="group block overflow-hidden rounded-3xl shadow-card transition hover:-translate-y-1 hover:shadow-xl"
      >
        <img
          src="/assets/equipo_2027.png"
          alt="Equipo FEUC 2027"
          className="h-auto max-h-[620px] w-full object-cover"
        />
      </Link>
    </div>

    <div className="flex min-h-[320px] flex-col items-center justify-center rounded-3xl bg-white p-8 text-center shadow-card">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        Representación estudiantil
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-ink">
        Conoce más representaciones
      </h2>
      <p className="mt-4 max-w-md text-sm text-slate-600">
        Conoce a quienes representan a las distintas carreras y territorios de nuestra universidad.
      </p>
      <Link
        to="/representacion"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
      >
        Ver representaciones →
      </Link>
    </div>
  </div>
</section>

      <section className="py-12">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Beneficios FEUC</p>
          <h2 className="text-2xl font-semibold text-ink">Beneficios y descuentos para estudiantes</h2>
          <p className="mt-2 text-sm text-slate-600">
            Accede a descuentos, becas y beneficios exclusivos para estudiantes UC.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {beneficios.map((beneficio) => (
            <a
              key={beneficio.title}
              href={beneficio.link}
              target={beneficio.link.startsWith('http') ? '_blank' : undefined}
              rel={beneficio.link.startsWith('http') ? 'noreferrer' : undefined}
              className="group rounded-2xl bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-4 text-4xl">{beneficio.icon}</div>
              <h3 className="mb-2 text-lg font-semibold text-ink">{beneficio.title}</h3>
              <p className="text-sm text-slate-600">{beneficio.description}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3">
                Ver más →
              </span>
            </a>
          ))}
        </div>
      </section>
    </>
  )
}

