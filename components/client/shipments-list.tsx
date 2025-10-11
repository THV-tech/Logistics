"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import { Package, MapPin, Calendar, DollarSign } from "lucide-react"
import { PaymentDialog } from "@/components/client/payment-dialog"

interface Shipment {
  id: string
  pickup_location: string
  delivery_location: string
  cargo_description: string
  cargo_weight: number
  status: string
  payment_status: string
  amount: number
  scheduled_date: string
  created_at: string
}

interface ShipmentsListProps {
  userId: string
}

export function ShipmentsList({ userId }: ShipmentsListProps) {
  const [shipments, setShipments] = useState<Shipment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null)

  useEffect(() => {
    fetchShipments()
  }, [userId])

  const fetchShipments = async () => {
    const supabase = createClient()
    const { data, error } = await supabase
      .from("shipments")
      .select("*")
      .eq("client_id", userId)
      .order("created_at", { ascending: false })

    if (!error && data) {
      setShipments(data)
    }
    setIsLoading(false)
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      pending: "bg-yellow-500",
      assigned: "bg-blue-500",
      in_transit: "bg-purple-500",
      delivered: "bg-green-500",
      cancelled: "bg-red-500",
    }
    return colors[status] || "bg-gray-500"
  }

  const getPaymentStatusColor = (status: string) => {
    return status === "paid" ? "bg-green-500" : "bg-orange-500"
  }

  if (isLoading) {
    return <div className="text-center py-8">Loading shipments...</div>
  }

  if (shipments.length === 0) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="py-8 text-center">
          <Package className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground">No shipments yet. Book your first shipment to get started!</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {shipments.map((shipment) => (
        <Card key={shipment.id}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg">Shipment #{shipment.id.slice(0, 8)}</CardTitle>
                <CardDescription>Booked on {new Date(shipment.created_at).toLocaleDateString()}</CardDescription>
              </div>
              <div className="flex gap-2">
                <Badge className={getStatusColor(shipment.status)}>{shipment.status}</Badge>
                <Badge className={getPaymentStatusColor(shipment.payment_status)}>{shipment.payment_status}</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Pickup</p>
                  <p className="text-sm text-muted-foreground">{shipment.pickup_location}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Delivery</p>
                  <p className="text-sm text-muted-foreground">{shipment.delivery_location}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-muted-foreground" />
              <p className="text-sm">
                {shipment.cargo_description} ({shipment.cargo_weight} kg)
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <p className="text-sm">{new Date(shipment.scheduled_date).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                  <p className="text-sm font-semibold">${shipment.amount}</p>
                </div>
              </div>
              {shipment.payment_status === "pending" && (
                <Button size="sm" onClick={() => setSelectedShipment(shipment)}>
                  Pay Now
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      ))}

      {selectedShipment && (
        <PaymentDialog
          shipment={selectedShipment}
          open={!!selectedShipment}
          onClose={() => setSelectedShipment(null)}
          onSuccess={fetchShipments}
        />
      )}
    </div>
  )
}
