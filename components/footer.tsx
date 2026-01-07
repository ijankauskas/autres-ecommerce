import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company info */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">AUTRES</h3>
            <p className="text-sm text-muted-foreground">
              Empresa industrial Argentina integrada por un grupo de personas de larga trayectoria en el rubro de cintas
              adhesivas.
            </p>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h4 className="font-semibold">Productos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/productos?categoria=impresas" className="hover:text-primary transition-colors">
                  Cintas Impresas
                </Link>
              </li>
              <li>
                <Link href="/productos?categoria=empaque" className="hover:text-primary transition-colors">
                  Cintas de Empaque
                </Link>
              </li>
              <li>
                <Link href="/productos?categoria=colores" className="hover:text-primary transition-colors">
                  Cintas de Colores
                </Link>
              </li>
              <li>
                <Link href="/productos?categoria=embalaje" className="hover:text-primary transition-colors">
                  Artículos de Embalaje
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-semibold">Empresa</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/nosotros" className="hover:text-primary transition-colors">
                  Quiénes Somos
                </Link>
              </li>
              <li>
                <Link href="/garantia" className="hover:text-primary transition-colors">
                  Garantía de Calidad
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-primary transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <p>(54 11) 4752 1684</p>
                  <p>(54 11) 4713 4168</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <p>contacto@autres.com.ar</p>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <p>Matheu 1233 Villa Maipú, San Martín, Buenos Aires</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Autres. Todos los derechos reservados. | 12 meses de garantía en todos nuestros
            productos
          </p>
        </div>
      </div>
    </footer>
  )
}
