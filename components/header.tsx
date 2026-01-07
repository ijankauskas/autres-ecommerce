"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ShoppingCart, User, Menu, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/context/auth-context"
import { useCart } from "@/lib/context/cart-context"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function Header() {
  const router = useRouter()
  const { cliente, isAuthenticated, logout } = useAuth()
  const { getItemsCount } = useCart()
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/productos?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery("")
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80">
              <nav className="flex flex-col gap-2 mt-6">
                <Link
                  href="/"
                  className="px-4 py-3 rounded-lg hover:bg-secondary transition-colors font-semibold"
                  onClick={() => document.dispatchEvent(new Event("sheet-close"))}
                >
                  Inicio
                </Link>
                <Link
                  href="/productos"
                  className="px-4 py-3 rounded-lg hover:bg-secondary transition-colors"
                  onClick={() => document.dispatchEvent(new Event("sheet-close"))}
                >
                  Productos
                </Link>
                <div className="px-4 py-2 text-sm font-semibold text-muted-foreground uppercase">Categorías</div>
                <Link
                  href="/productos?categoria=impresas"
                  className="px-4 py-2 rounded-lg hover:bg-secondary transition-colors ml-4"
                  onClick={() => document.dispatchEvent(new Event("sheet-close"))}
                >
                  Cintas Impresas
                </Link>
                <Link
                  href="/productos?categoria=empaque"
                  className="px-4 py-2 rounded-lg hover:bg-secondary transition-colors ml-4"
                  onClick={() => document.dispatchEvent(new Event("sheet-close"))}
                >
                  Cintas de Empaque
                </Link>
                <Link
                  href="/productos?categoria=colores"
                  className="px-4 py-2 rounded-lg hover:bg-secondary transition-colors ml-4"
                  onClick={() => document.dispatchEvent(new Event("sheet-close"))}
                >
                  Cintas de Colores
                </Link>
                {isAuthenticated && (
                  <>
                    <div className="border-t my-2" />
                    <Link
                      href="/mis-pedidos"
                      className="px-4 py-3 rounded-lg hover:bg-secondary transition-colors"
                      onClick={() => document.dispatchEvent(new Event("sheet-close"))}
                    >
                      Mis Pedidos
                    </Link>
                  </>
                )}
              </nav>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-foreground">AUTRES</span>
              <span className="text-xs text-muted-foreground">Cintas Adhesivas</span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link href="/productos" className="text-sm font-medium hover:text-primary transition-colors">
              Productos
            </Link>
            <Link
              href="/productos?categoria=impresas"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Cintas Impresas
            </Link>
            <Link
              href="/productos?categoria=empaque"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Empaque
            </Link>
            <Link
              href="/productos?categoria=colores"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Colores
            </Link>
          </nav>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-4">
          {/* Search - hidden on mobile */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center gap-2">
            <Input
              type="search"
              placeholder="Buscar productos..."
              className="w-48"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button type="submit" size="icon" variant="ghost">
              <Search className="h-5 w-5" />
            </Button>
          </form>

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {isAuthenticated ? (
                <>
                  <DropdownMenuItem className="font-medium">{cliente?.razonSocial}</DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/mis-pedidos">Mis Pedidos</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={logout}>Cerrar Sesión</DropdownMenuItem>
                </>
              ) : (
                <>
                  <DropdownMenuItem asChild>
                    <Link href="/login">Iniciar Sesión</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/registro">Registrarse</Link>
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Cart */}
          <Link href="/carrito">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {getItemsCount() > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                  {getItemsCount()}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
