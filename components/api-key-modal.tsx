"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Key, Info } from "lucide-react"

interface ApiKeyModalProps {
  open: boolean
  onClose: () => void
  onSave: (apiKey: string) => void
}

export function ApiKeyModal({ open, onClose, onSave }: ApiKeyModalProps) {
  const [apiKey, setApiKey] = useState("")
  const [error, setError] = useState("")

  const handleSave = () => {
    if (!apiKey.trim()) {
      setError("Por favor, ingrese una API Key válida")
      return
    }

    localStorage.setItem("publicApiKey", apiKey.trim())
    onSave(apiKey.trim())
    setApiKey("")
    setError("")
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Key className="h-5 w-5" />
            Configurar API Key
          </DialogTitle>
          <DialogDescription>
            Para acceder a los productos, necesitamos tu API Key pública. Esta se utiliza para identificar tu empresa en
            el sistema.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="apiKey">API Key Pública</Label>
            <Input
              id="apiKey"
              type="text"
              placeholder="Ingresa tu API Key"
              value={apiKey}
              onChange={(e) => {
                setApiKey(e.target.value)
                setError("")
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSave()
                }
              }}
              autoFocus
            />
            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}
          </div>

          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              La API Key se guarda localmente en tu navegador. Si no tienes una API Key, contacta con tu proveedor.
            </AlertDescription>
          </Alert>
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleSave}>Guardar</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

