import { CheckCircle2, Palette } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

export function PlainTapeHighlight({ className }: { className?: string }) {
  return (
    <section className={className}>
      <div className="container">
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="grid lg:grid-cols-2">
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <Badge className="bg-primary text-primary-foreground">CINTAS ADHESIVAS SIN IMPRESIÓN</Badge>
                  <Badge variant="secondary" className="gap-1">
                    <Palette className="h-3.5 w-3.5" />
                    Variedad de colores
                  </Badge>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold leading-tight mb-2">Cintas adhesivas estándar y especiales</h2>
                <p className="text-muted-foreground mb-6 text-pretty">
                  Disponibles en múltiples colores, anchos y largos. Ideales para empaque, identificación y uso general.
                  Colores especiales disponibles sobre pedido.
                </p>

                <div className="grid gap-3">
                  {[
                    "Transparentes / Marrones / Colores",
                    "Ancho y largo estándar y especiales",
                    "Colores sobre pedido",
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
                      <p className="font-semibold">Variedad disponible</p>
                      <p className="text-xs text-muted-foreground">Estándar y personalizado</p>
                    </div>

                    <svg
                      viewBox="0 0 640 360"
                      className="w-full h-auto"
                      role="img"
                      aria-label="Cintas adhesivas sin impresión en diferentes colores y tamaños"
                    >
                      <defs>
                        <linearGradient id="transparent" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0" stopColor="rgba(255,255,255,0.9)" stopOpacity="0.95" />
                          <stop offset="1" stopColor="rgba(240,240,240,0.9)" stopOpacity="0.95" />
                        </linearGradient>
                        <linearGradient id="brown" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0" stopColor="rgb(139,90,43)" stopOpacity="0.95" />
                          <stop offset="1" stopColor="rgb(101,67,33)" stopOpacity="0.95" />
                        </linearGradient>
                        <linearGradient id="colorful" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0" stopColor="rgb(70,130,180)" stopOpacity="0.95" />
                          <stop offset="1" stopColor="rgb(30,144,255)" stopOpacity="0.95" />
                        </linearGradient>
                        <linearGradient id="adhesive2" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0" stopColor="rgb(255,239,214)" stopOpacity="1" />
                          <stop offset="1" stopColor="rgb(255,214,153)" stopOpacity="1" />
                        </linearGradient>
                        <filter id="shadow2" x="-20%" y="-20%" width="140%" height="140%">
                          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="rgba(0,0,0,0.18)" />
                        </filter>
                      </defs>

                      {/* Tape rolls */}
                      <g filter="url(#shadow2)">
                        {/* Transparent tape */}
                        <g>
                          <rect x="80" y="140" width="140" height="80" rx="12" fill="url(#transparent)" stroke="rgba(0,0,0,0.15)" strokeWidth="2" />
                          <rect x="100" y="200" width="100" height="8" rx="4" fill="url(#adhesive2)" />
                          <text x="90" y="250" fontSize="14" fill="rgba(0,0,0,0.7)" fontWeight="500">
                            Transparente
                          </text>
                        </g>

                        {/* Brown tape */}
                        <g>
                          <rect x="250" y="140" width="140" height="80" rx="12" fill="url(#brown)" stroke="rgba(0,0,0,0.15)" strokeWidth="2" />
                          <rect x="270" y="200" width="100" height="8" rx="4" fill="url(#adhesive2)" />
                          <text x="280" y="250" fontSize="14" fill="rgba(255,255,255,0.9)" fontWeight="500">
                            Marrón
                          </text>
                        </g>

                        {/* Colorful tape */}
                        <g>
                          <rect x="420" y="140" width="140" height="80" rx="12" fill="url(#colorful)" stroke="rgba(0,0,0,0.15)" strokeWidth="2" />
                          <rect x="440" y="200" width="100" height="8" rx="4" fill="url(#adhesive2)" />
                          <text x="450" y="250" fontSize="14" fill="rgba(255,255,255,0.9)" fontWeight="500">
                            Colores
                          </text>
                        </g>
                      </g>

                      {/* Width indicators */}
                      <g>
                        <line x1="150" y1="280" x2="150" y2="300" stroke="rgba(0,0,0,0.3)" strokeWidth="2" />
                        <line x2="150" y1="300" x2="490" y2="300" stroke="rgba(0,0,0,0.3)" strokeWidth="2" />
                        <line x1="490" y1="280" x2="490" y2="300" stroke="rgba(0,0,0,0.3)" strokeWidth="2" />
                        <text x="300" y="320" fontSize="13" fill="rgba(0,0,0,0.6)" textAnchor="middle">
                          Anchos estándar y especiales
                        </text>
                      </g>

                      {/* Length indicator */}
                      <g>
                        <rect x="60" y="60" width="520" height="40" rx="8" fill="rgba(255,255,255,0.75)" stroke="rgba(0,0,0,0.08)" />
                        {/* Ruler icon */}
                        <g transform="translate(80, 75)">
                          <rect x="0" y="0" width="20" height="3" fill="rgb(241,71,0)" />
                          <rect x="0" y="6" width="20" height="3" fill="rgb(241,71,0)" />
                          <rect x="0" y="12" width="20" height="3" fill="rgb(241,71,0)" />
                          <rect x="0" y="18" width="20" height="3" fill="rgb(241,71,0)" />
                        </g>
                        <text x="110" y="88" fontSize="14" fill="rgba(0,0,0,0.7)">
                          Largos estándar y especiales disponibles
                        </text>
                      </g>

                      {/* Custom colors note */}
                      <g>
                        <rect x="60" y="320" width="520" height="30" rx="8" fill="rgba(241,71,0,0.1)" stroke="rgba(241,71,0,0.3)" />
                        <text x="80" y="340" fontSize="13" fill="rgba(241,71,0,0.9)" fontWeight="500">
                          ✓ Colores especiales disponibles sobre pedido
                        </text>
                      </g>
                    </svg>

                    <p className="text-xs text-muted-foreground mt-3">
                      Amplia variedad de opciones para adaptarse a sus necesidades específicas.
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
