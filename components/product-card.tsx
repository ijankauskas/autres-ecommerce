"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/context/cart-context"
import { useToast } from "@/hooks/use-toast"
import { ShoppingCart } from "lucide-react"
import type { Articulo } from "@/lib/api/types"

interface ProductCardProps {
  product: Articulo
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const { toast } = useToast()

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    addItem({
      articuloId: product.id,
      codigo: product.codigo,
      descripcion: product.descripcion,
      cantidad: 1,
      precio: Number(product.precioVenta),
      subtotal: Number(product.precioVenta),
      imagenPrincipal: product.imagenPrincipal,
    })

    toast({
      title: "Producto agregado",
      description: `${product.descripcion} agregado al carrito`,
    })
  }
  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/producto/${product.id}`}>
        <div className="aspect-square relative overflow-hidden bg-muted">
          {product.imagenPrincipal ? (
            <Image
              src={product.imagenPrincipal || "/placeholder.svg"}
              alt={product.descripcion}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Image
                src={`/placeholder.svg?height=300&width=300&query=adhesive+tape`}
                alt={product.descripcion}
                fill
                className="object-cover"
              />
            </div>
          )}
          {product.esDestacado && (
            <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">Destacado</Badge>
          )}
          <Badge className="absolute top-2 left-2 bg-secondary text-secondary-foreground">Personalizable</Badge>
        </div>
      </Link>
      <CardContent className="p-4">
        <Link href={`/producto/${product.id}`}>
          <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{product.descripcion}</h3>
        </Link>
        {product.descripcionCorta && (
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{product.descripcionCorta}</p>
        )}
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-primary">
            ${Number(product.precioVenta).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          {product.unidadMedida && (
            <span className="text-xs text-muted-foreground">/ {product.unidadMedida}</span>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button asChild variant="outline" className="flex-1">
          <Link href={`/producto/${product.id}`}>Ver Detalles</Link>
        </Button>
        <Button
          size="icon"
          onClick={handleQuickAdd}
          className="flex-shrink-0"
          aria-label="Agregar al carrito"
        >
          <ShoppingCart className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  )
}
