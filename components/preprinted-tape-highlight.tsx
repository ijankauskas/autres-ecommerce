import { CheckCircle2, Layers } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

export function PreprintedTapeHighlight({ className }: { className?: string }) {
  return (
    <section className={className}>
      <div className="container">
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="grid lg:grid-cols-2">
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <Badge className="bg-primary text-primary-foreground">CINTAS ADHESIVAS PREIMPRESAS</Badge>
                  <Badge variant="secondary" className="gap-1">
                    <Layers className="h-3.5 w-3.5" />
                    Impresión interna
                  </Badge>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold leading-tight mb-2">¿Por qué preimpresas?</h2>
                <p className="text-muted-foreground mb-6 text-pretty">
                  La impresión queda “atrapada” entre el soporte (film) y el adhesivo: no se borra por el roce y permite
                  una cinta de muy alta adherencia sin riesgo de que se levante la impresión.
                </p>

                <div className="grid gap-3">
                  {[
                    "La impresión está “atrapada” entre el soporte (film) y el adhesivo",
                    "Imposible borrar la impresión por el roce",
                    "Permite tener una cinta con muy alta adherencia sin riesgo de que se levante la impresión",
                    "Prolongada vida útil del rollo",
                    "Hasta 4 colores más un color de fondo o fondo transparente",
                    "Auto brillo",
                    "Total variedad de anchos y largos del rollo",
                  ].map((text) => (
                    <div key={text} className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-sm sm:text-base leading-relaxed">{text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-secondary/40 p-6 sm:p-8 flex items-center">
                <div className="w-full max-w-xl mx-auto">
                  <div className="rounded-xl border bg-background/60 p-4 sm:p-6">
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <p className="font-semibold">Esquema por capas</p>
                      <p className="text-xs text-muted-foreground">La tinta no está expuesta</p>
                    </div>

                    <svg
                      viewBox="0 0 640 360"
                      className="w-full h-auto"
                      role="img"
                      aria-label="Esquema de cinta preimpresa con film, impresión y adhesivo"
                    >
                      <defs>
                        <linearGradient id="film" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0" stopColor="rgb(255,255,255)" stopOpacity="0.95" />
                          <stop offset="1" stopColor="rgb(220,220,220)" stopOpacity="0.95" />
                        </linearGradient>
                        <linearGradient id="adhesive" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0" stopColor="rgb(255,239,214)" stopOpacity="1" />
                          <stop offset="1" stopColor="rgb(255,214,153)" stopOpacity="1" />
                        </linearGradient>
                        <linearGradient id="surface" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0" stopColor="rgb(220,220,220)" stopOpacity="1" />
                          <stop offset="1" stopColor="rgb(190,190,190)" stopOpacity="1" />
                        </linearGradient>
                        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="rgba(0,0,0,0.18)" />
                        </filter>
                      </defs>

                      {/* Surface */}
                      <rect x="60" y="278" width="520" height="34" rx="12" fill="url(#surface)" />
                      <text x="72" y="302" fontSize="14" fill="rgba(0,0,0,0.6)">
                        Superficie / caja
                      </text>

                      {/* Tape stack */}
                      <g filter="url(#shadow)">
                        {/* Adhesive */}
                        <rect x="110" y="220" width="420" height="46" rx="14" fill="url(#adhesive)" />
                        <text x="130" y="248" fontSize="16" fill="rgba(0,0,0,0.75)">
                          Adhesivo (alta adherencia)
                        </text>

                        {/* Ink trapped */}
                        <rect x="110" y="195" width="420" height="18" rx="9" fill="rgb(241,71,0)" opacity="0.92" />
                        <text x="130" y="209" fontSize="14" fill="white">
                          Impresión (atrapada)
                        </text>

                        {/* Film */}
                        <rect x="110" y="120" width="420" height="70" rx="16" fill="url(#film)" />
                        <text x="130" y="160" fontSize="16" fill="rgba(0,0,0,0.75)">
                          Soporte (film)
                        </text>
                      </g>

                      {/* Rubbing arrow */}
                      <g>
                        <text x="430" y="92" fontSize="14" fill="rgba(0,0,0,0.7)">
                          Roce
                        </text>
                        <g>
                          <path
                            d="M520 96 C560 84, 580 112, 540 124"
                            fill="none"
                            stroke="rgb(241,71,0)"
                            strokeWidth="5"
                            strokeLinecap="round"
                          />
                          <path
                            d="M540 124 L556 118 L548 134 Z"
                            fill="rgb(241,71,0)"
                            opacity="0.95"
                          />
                          <animateTransform
                            attributeName="transform"
                            type="translate"
                            values="0 0; -10 0; 0 0"
                            dur="1.6s"
                            repeatCount="indefinite"
                          />
                        </g>
                        <path
                          d="M520 140 L460 170"
                          stroke="rgba(0,0,0,0.35)"
                          strokeWidth="2"
                          strokeDasharray="6 6"
                        />
                        <text x="350" y="192" fontSize="13" fill="rgba(0,0,0,0.6)">
                          No llega a la impresión
                        </text>
                      </g>

                      {/* Legend */}
                      <g>
                        <rect x="60" y="40" width="260" height="62" rx="12" fill="rgba(255,255,255,0.75)" stroke="rgba(0,0,0,0.08)" />
                        <text x="80" y="66" fontSize="13" fill="rgba(0,0,0,0.7)">
                          Resultado:
                        </text>
                        <text x="80" y="88" fontSize="13" fill="rgba(0,0,0,0.7)">
                          impresión durable + rollo de larga vida útil
                        </text>
                      </g>
                    </svg>

                    <p className="text-xs text-muted-foreground mt-3">
                      Esta construcción protege la impresión y evita que se “levante” con el uso.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

