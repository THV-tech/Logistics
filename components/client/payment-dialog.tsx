"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase/client"

interface Shipment {
  id: string
  amount: number
  pickup_location: string
  delivery_location: string
}

interface PaymentDialogProps {
  shipment: Shipment
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

export function PaymentDialog({ shipment, open, onClose, onSuccess }: PaymentDialogProps) {
  const [phoneNumber, setPhoneNumber] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const supabase = createClient()

    try {
      // Update payment status to paid
      const { error: updateError } = await supabase
        .from("shipments")
        .update({ payment_status: "paid" })
        .eq("id", shipment.id)

      if (updateError) throw updateError

      onSuccess()
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Payment failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Pay with PayNow</DialogTitle>
          <DialogDescription>Complete your payment for this shipment</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="bg-muted p-4 rounded-lg space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Shipment ID</span>
              <span className="text-sm font-medium">#{shipment.id.slice(0, 8)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Route</span>
              <span className="text-sm font-medium">
                {shipment.pickup_location} → {shipment.delivery_location}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t">
              <span className="font-semibold">Total Amount</span>
              <span className="font-semibold text-lg">${shipment.amount}</span>
            </div>
          </div>

          <form onSubmit={handlePayment} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">PayNow Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+65 1234 5678"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                required
              />
              <p className="text-xs text-muted-foreground">Enter your PayNow registered phone number</p>
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading} className="flex-1">
                {isLoading ? "Processing..." : "Confirm Payment"}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
