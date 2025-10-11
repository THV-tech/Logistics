"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createClient } from "@/lib/supabase/client"
import { Package, MapPin, Calendar, User } from "lucide-react"
import { AssignShipmentDialog } from "@/components/admin/assign-shipment-dialog"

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
  client_id: string
  driver_id: string | null
  truck_id: string | null
  users: { full_name: string; email: string }
}

export function ShipmentsManagement() {
  const [shipments, setShipments] = useState<Shipment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null)

  useEffect(() => {
    fetchShipments()
  }, [])

  const fetchShipments = async () => {
    const supabase = createClient()
    const { data, error } = await supabase
      .from("shipments")
      .select("*, users!shipments_client_id_fkey(full_name, email)")
      .order("created_at", { ascending: false })

    if (!error && data) {
      setShipments(data as any)
    }
    setIsLoading(false)
  }

  const updateStatus = async (shipmentId: string, newStatus: string) => {
    const supabase = createClient()
    await supabase.from("shipments").update({ status: newStatus }).eq("id", shipmentId)
    fetchShipments()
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

  if (isLoading) {
    return <div className="text-center py-8">Loading shipments...</div>
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>All Shipments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {shipments.map((shipment) => (
              <Card key={shipment.id}>
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold">Shipment #{shipment.id.slice(0, 8)}</h3>
                        <p className="text-sm text-muted-foreground">
                          {new Date(shipment.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge className={getStatusColor(shipment.status)}>{shipment.status}</Badge>
                    </div>

                    <div className="grid gap-2 md:grid-cols-2">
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
                      <User className="w-4 h-4 text-muted-foreground" />
                      <p className="text-sm">
                        Client: {shipment.users.full_name} ({shipment.users.email})
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-muted-foreground" />
                      <p className="text-sm">
                        {shipment.cargo_description} ({shipment.cargo_weight} kg)
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <p className="text-sm">{new Date(shipment.scheduled_date).toLocaleDateString()}</p>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t">
                      <Select value={shipment.status} onValueChange={(value) => updateStatus(shipment.id, value)}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="assigned">Assigned</SelectItem>
                          <SelectItem value="in_transit">In Transit</SelectItem>
                          <SelectItem value="delivered">Delivered</SelectItem>
                          <SelectItem value="cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button size="sm" onClick={() => setSelectedShipment(shipment)}>
                        Assign Driver/Truck
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {selectedShipment && (
        <AssignShipmentDialog
          shipment={selectedShipment}
          open={!!selectedShipment}
          onClose={() => setSelectedShipment(null)}
          onSuccess={fetchShipments}
        />
      )}
    </div>
  )
}
