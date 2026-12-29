import { useState } from 'react'
import { historyHighlights } from '../data/constants'
import { feucHistory } from '../data/FEUChistory'

export default function Archivo() {
  const [selectedDecade, setSelectedDecade] = useState(2020)
  const [selectedBoardIndex, setSelectedBoardIndex] = useState(
    feucHistory.length - 1,
  )

  const decades = Array.from(
    new Set(feucHistory.map((board) => Math.floor(board.year / 10) * 10)),
  )

  const decadeBoards = feucHistory
    .map((board, index) => ({ board, index }))
    .filter(({ board }) => Math.floor(board.year / 10) * 10 === selectedDecade)

  const selectedBoard = feucHistory[selectedBoardIndex]

  const movementColors: Record<string, string> = {
  'Movimiento Gremialista Independiente': 'bg-[#A68A72]',
  'Democracia Cristiana Universitaria': 'bg-[#2563EB]',
  'DCU': 'bg-[#2563EB]',
  'Movimiento Gremial': 'bg-[#F97316]',
  'MG': 'bg-[#F97316]',
  'NAU': 'bg-[#16A34A]',
  'Crecer': 'bg-[#DB6B9A]',
  'SDD': 'bg-[#DC2626]',
}
  
  return (
    <section className="py-12">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Archivo FEUC
          </p>
          <h2 className="text-2xl font-semibold text-ink">
            Historia y documentos históricos
          </h2>
          <p className="text-sm text-slate-600">
            Documentación histórica, actas y archivos de la Federación.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 shadow-card">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <svg
              className="h-6 w-6 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-ink">
            Documentos históricos
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Actas, resoluciones y documentos históricos de la FEUC.
          </p>
          <a
            href="#"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3"
          >
            Explorar archivo →
          </a>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-card">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <svg
              className="h-6 w-6 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-ink">
            Presidencias históricas
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Registro de presidentes, presidentas y directivas desde 1939.
          </p>
          <a
            href="#feuc-historica"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3"
          >
            Ver directivas →
          </a>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-card">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <svg
              className="h-6 w-6 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-ink">
            Fotografías y memorias
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Galería de imágenes y material gráfico histórico de la FEUC.
          </p>
          <a
            href="#"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3"
          >
            Ver galería →
          </a>
        </div>
      </div>

      {/* FEUC Histórica */}
      <div id="feuc-historica" className="mt-16 scroll-mt-24">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Archivo histórico
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-ink">
            FEUC Histórica
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Un recorrido por las directivas que han formado parte de la
            Federación de Estudiantes de la Universidad Católica. Explora los
            distintos períodos y conoce a quienes integraron sus directivas.
          </p>
        </div>

        {/* Selector de décadas */}
        <div className="mb-6">
          <p className="mb-3 text-sm font-semibold text-ink">
            Selecciona una década
          </p>
          <div className="flex flex-wrap gap-2">
            {decades.map((decade) => (
              <button
                key={decade}
                type="button"
                onClick={() => {
                  setSelectedDecade(decade)
                  const firstBoard = feucHistory.findIndex(
                    (board) => Math.floor(board.year / 10) * 10 === decade,
                  )
                  setSelectedBoardIndex(firstBoard)
                }}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  selectedDecade === decade
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {decade}s
              </button>
            ))}
          </div>
        </div>

        {/* Selector de años */}
        <div className="mb-8 rounded-2xl bg-white p-5 shadow-card">
          <p className="mb-3 text-sm font-semibold text-ink">
            Directivas de los años {selectedDecade}
          </p>
          <div className="flex flex-wrap gap-2">
            {decadeBoards.map(({ board, index }) => (
              <button
                key={`${board.year}-${board.note ?? index}`}
                type="button"
                onClick={() => setSelectedBoardIndex(index)}
                className={`rounded-lg border px-4 py-2 text-sm font-semibold transition ${
                  selectedBoardIndex === index
                    ? 'border-primary bg-primary text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-primary hover:text-primary'
                }`}
              >
                {board.year}
                {board.note && (
                  <span className="ml-1 text-xs">
                    ({board.note})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Ficha de la directiva seleccionada */}
        {selectedBoard && (
          <div className="overflow-hidden rounded-2xl bg-white shadow-card">
            <div className="bg-primary p-6 text-white sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                Directiva FEUC
              </p>
              <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h3 className="text-4xl font-bold">
                    {selectedBoard.year}
                  </h3>
                  {selectedBoard.note && (
                    <p className="mt-1 text-sm text-white/80">
                      Directiva {selectedBoard.note.toLowerCase()}
                    </p>
                  )}
                </div>
                {selectedBoard.movement && (
                  <span className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium">
                    {selectedBoard.movement}
                  </span>
                )}
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {selectedBoard.members.map((member, index) => (
                  <div
                    key={`${member.role}-${member.name}-${index}`}
                    className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                      {member.role}
                    </p>
                    <p className="mt-2 font-semibold text-ink">
                      {member.name}
                    </p>
                    {member.movement && (
                      <p className="mt-1 text-xs text-slate-500">
                        {member.movement}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          La información presentada corresponde a los registros históricos
          reunidos para este archivo. Los cargos o integrantes no disponibles
          en los antecedentes consultados no se han completado.
        </p>
      </div>

      {/* Hitos históricos */}
      <div className="mt-16">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Historia
            </p>
            <h2 className="text-2xl font-semibold text-ink">
              Hitos de la FEUC
            </h2>
            <p className="text-sm text-slate-600">
              Resumen basado en antecedentes históricos y estatutos.
            </p>
          </div>
          <a
            className="text-sm font-semibold text-primary hover:underline"
            href="https://es.wikipedia.org/wiki/Federaci%C3%B3n_de_Estudiantes_de_la_Universidad_Cat%C3%B3lica_de_Chile"
            target="_blank"
            rel="noreferrer"
          >
            Fuente Wikipedia
          </a>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {historyHighlights.map((item) => (
            <div
              key={item.year}
              className="flex gap-4 rounded-2xl bg-white p-5 shadow-card"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                {item.year}
              </div>
              <p className="text-sm text-ink">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
