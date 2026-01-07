"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { PedidoItem } from "@/lib/api/types"

interface CartContextType {
  items: PedidoItem[]
  addItem: (item: PedidoItem) => void
  removeItem: (articuloId: number) => void
  updateQuantity: (articuloId: number, cantidad: number) => void
  clearCart: () => void
  getTotal: () => number
  getItemsCount: () => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<PedidoItem[]>([])

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("cart")
    if (savedCart) {
      setItems(JSON.parse(savedCart))
    }
  }, [])

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items))
  }, [items])

  const addItem = (item: PedidoItem) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.articuloId === item.articuloId)
      if (existingIndex >= 0) {
        const updated = [...prev]
        updated[existingIndex].cantidad += item.cantidad
        updated[existingIndex].subtotal = updated[existingIndex].cantidad * updated[existingIndex].precio
        return updated
      }
      return [...prev, item]
    })
  }

  const removeItem = (articuloId: number) => {
    setItems((prev) => prev.filter((item) => item.articuloId !== articuloId))
  }

  const updateQuantity = (articuloId: number, cantidad: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.articuloId === articuloId ? { ...item, cantidad, subtotal: cantidad * item.precio } : item,
      ),
    )
  }

  const clearCart = () => {
    setItems([])
  }

  const getTotal = () => {
    return items.reduce((total, item) => total + item.subtotal, 0)
  }

  const getItemsCount = () => {
    return items.reduce((count, item) => count + item.cantidad, 0)
  }

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getTotal,
        getItemsCount,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
