"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface BookingFormProps {
  userId: string
}

export function BookingForm({ userId }: BookingFormProps) {
  const [pickupLocation, setPickupLocation] = useState("")
  const [deliveryLocation, setDeliveryLocation] = useState("")
  const [cargoDescription, setCargoDescription] = useState("")
  const [cargoWeight, setCargoWeight] = useState("")
  const [scheduledDate, setScheduledDate] = useState("")
  const [amount, setAmount] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    setSuccess(false)

    const supabase = createClient()

    try {
      const { error: insertError } = await supabase.from("shipments").insert({
        client_id: userId,
        pickup_location: pickupLocation,
        delivery_location: deliveryLocation,
        cargo_description: cargoDescription,
        cargo_weight: Number.parseFloat(cargoWeight),
        amount: Number.parseFloat(amount),
        scheduled_date: scheduledDate,
        status: "pending",
        payment_status: "pending",
      })

      if (insertError) throw insertError

      setSuccess(true)
      // Reset form
      setPickupLocation("")
      setDeliveryLocation("")
      setCargoDescription("")
      setCargoWeight("")
      setScheduledDate("")
      setAmount("")

      // Refresh to show new shipment
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create shipment")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Book a Shipment</CardTitle>
        <CardDescription>Fill in the details to schedule your cargo delivery</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="pickup">Pickup Location</Label>
              <Input
                id="pickup"
                placeholder="123 Main St, City"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="delivery">Delivery Location</Label>
              <Input
                id="delivery"
                placeholder="456 Oak Ave, City"
                value={deliveryLocation}
                onChange={(e) => setDeliveryLocation(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Cargo Description</Label>
            <Textarea
              id="description"
              placeholder="Describe your cargo..."
              value={cargoDescription}
              onChange={(e) => setCargoDescription(e.target.value)}
              required
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                step="0.01"
                placeholder="1000"
                value={cargoWeight}
                onChange={(e) => setCargoWeight(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Scheduled Date</Label>
              <Input
                id="date"
                type="date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Amount ($)</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                placeholder="500"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}
          {success && <p className="text-sm text-green-600">Shipment booked successfully!</p>}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Booking..." : "Book Shipment"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
