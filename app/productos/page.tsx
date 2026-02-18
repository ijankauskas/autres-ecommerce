"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { ProductCard } from "@/components/product-card"
import { ProductSkeleton } from "@/components/product-skeleton"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { productsApi } from "@/lib/api/products"
import type { Articulo } from "@/lib/api/types"
import { Search, SlidersHorizontal } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import Link from "next/link"
import { PreprintedTapeHighlight } from "@/components/preprinted-tape-highlight"
import { PlainTapeHighlight } from "@/components/plain-tape-highlight"

export default function ProductosPage() {
  const searchParams = useSearchParams()
  const [products, setProducts] = useState<Articulo[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Articulo[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Filters
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState("default")

  useEffect(() => {
    const category = searchParams.get("categoria")
    const search = searchParams.get("search")
    if (category) {
      setSelectedCategory(category)
    }
    if (search) {
      setSearchQuery(search)
    }
  }, [searchParams])

  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true)
      let response

      if (selectedCategory) {
        response = await productsApi.getByCategory(selectedCategory, {
          limit: 50,
          sort: "descripcion",
          order: "asc",
          search: searchQuery || undefined,
        })
      } else {
        response = await productsApi.getAll({
          limit: 50,
          sort: "descripcion",
          order: "asc",
          search: searchQuery || undefined,
        })
      }

      if (response.data?.data) {
        setProducts(response.data.data)
      } else if (response.error) {
        console.error("Error loading products:", response.error)
      }
      setIsLoading(false)
    }

    loadProducts()
  }, [selectedCategory, searchQuery])

  useEffect(() => {
    let filtered = [...products]

    // Search filter (client-side filtering as backup, but API should handle it)
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (p) =>
          p.descripcion?.toLowerCase().includes(query) ||
          p.descripcionCorta?.toLowerCase().includes(query) ||
          p.codigo.toLowerCase().includes(query) ||
          p.marca?.toLowerCase().includes(query) ||
          p.categoria?.toLowerCase().includes(query),
      )
    }

    // Sort
    switch (sortBy) {
      case "price-asc":
        filtered.sort((a, b) => Number(a.precioVenta) - Number(b.precioVenta))
        break
      case "price-desc":
        filtered.sort((a, b) => Number(b.precioVenta) - Number(a.precioVenta))
        break
      case "name-asc":
        filtered.sort((a, b) => (a.descripcion || "").localeCompare(b.descripcion || ""))
        break
      case "featured":
        filtered.sort((a, b) => (b.esDestacado ? 1 : 0) - (a.esDestacado ? 1 : 0))
        break
      default:
        // Default sort by description
        filtered.sort((a, b) => (a.descripcion || "").localeCompare(b.descripcion || ""))
    }

    setFilteredProducts(filtered)
  }, [products, searchQuery, sortBy])

  const categories = [
    { value: null, label: "Todas las Categorías" },
    { value: "impresas", label: "Cintas Impresas" },
    { value: "empaque", label: "Cintas de Empaque" },
    { value: "colores", label: "Cintas de Colores" },
    { value: "embalaje", label: "Artículos de Embalaje" },
  ]

  const FilterSection = () => (
    <div className="space-y-6">
      {/* Search */}
      <div className="space-y-2">
        <Label htmlFor="search">Buscar</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="search"
            placeholder="Buscar productos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="space-y-2">
        <Label>Categoría</Label>
        <div className="space-y-2">
          {categories.map((cat) => (
            <button
              key={cat.value || "all"}
              onClick={() => setSelectedCategory(cat.value)}
              className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                selectedCategory === cat.value
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-secondary text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

    </div>
  )

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-secondary py-8">
          <div className="container">
            <Breadcrumbs
              items={[
                { label: "Productos", href: "/productos" },
                ...(selectedCategory
                  ? [{ label: categories.find((c) => c.value === selectedCategory)?.label || "Categoría" }]
                  : []),
              ]}
              className="mb-4"
            />
            <h1 className="text-4xl font-bold mb-2">Catálogo de Productos</h1>
            <p className="text-lg text-muted-foreground">
              {selectedCategory
                ? `Mostrando productos de: ${categories.find((c) => c.value === selectedCategory)?.label}`
                : "Todos nuestros productos de cintas adhesivas"}
            </p>
          </div>
        </section>

        {selectedCategory === "impresas" && <PreprintedTapeHighlight className="py-10 bg-background" />}
        {(selectedCategory === "empaque" || selectedCategory === "colores") && (
          <PlainTapeHighlight className="py-10 bg-background" />
        )}

        <div className="container py-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Desktop Filters */}
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <h2 className="text-lg font-semibold mb-4">Filtros</h2>
                <FilterSection />
              </div>
            </aside>

            {/* Products Grid */}
            <div className="lg:col-span-3 space-y-6">
              {/* Toolbar */}
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <p className="text-sm text-muted-foreground">
                  {isLoading ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="h-4 w-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      Cargando...
                    </span>
                  ) : (
                    `${filteredProducts.length} ${filteredProducts.length === 1 ? "producto encontrado" : "productos encontrados"}`
                  )}
                </p>

                <div className="flex items-center gap-4">
                  {/* Mobile Filter */}
                  <Sheet>
                    <SheetTrigger asChild className="lg:hidden">
                      <Button variant="outline" size="sm">
                        <SlidersHorizontal className="h-4 w-4 mr-2" />
                        Filtros
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left">
                      <SheetHeader>
                        <SheetTitle>Filtros</SheetTitle>
                      </SheetHeader>
                      <div className="mt-6">
                        <FilterSection />
                      </div>
                    </SheetContent>
                  </Sheet>

                  {/* Sort */}
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Ordenar por" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Por Defecto</SelectItem>
                      <SelectItem value="featured">Destacados</SelectItem>
                      <SelectItem value="price-asc">Precio: Menor a Mayor</SelectItem>
                      <SelectItem value="price-desc">Precio: Mayor a Menor</SelectItem>
                      <SelectItem value="name-asc">Nombre: A-Z</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Products */}
              {isLoading ? (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <ProductSkeleton key={i} />
                  ))}
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 space-y-4">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-semibold">No se encontraron productos</h3>
                  <p className="text-muted-foreground mb-6">
                    {searchQuery
                      ? `No hay productos que coincidan con "${searchQuery}"`
                      : "Intenta ajustar los filtros de búsqueda"}
                  </p>
                  <div className="flex gap-2 justify-center">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSearchQuery("")
                        setSelectedCategory(null)
                      }}
                    >
                      Limpiar Filtros
                    </Button>
                    <Button asChild variant="default">
                      <Link href="/productos">Ver Todos los Productos</Link>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
