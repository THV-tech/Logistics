"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createClient } from "@/lib/supabase/client"

interface Shipment {
  id: string
  driver_id: string | null
  truck_id: string | null
}

interface Driver {
  id: string
  full_name: string
  status: string
}

interface Truck {
  id: string
  plate_number: string
  model: string
  status: string
}

interface AssignShipmentDialogProps {
  shipment: Shipment
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

export function AssignShipmentDialog({ shipment, open, onClose, onSuccess }: AssignShipmentDialogProps) {
  const [drivers, setDrivers] = useState<Driver[]>([])
  const [trucks, setTrucks] = useState<Truck[]>([])
  const [selectedDriver, setSelectedDriver] = useState<string>(shipment.driver_id || "")
  const [selectedTruck, setSelectedTruck] = useState<string>(shipment.truck_id || "")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    fetchDriversAndTrucks()
  }, [])

  const fetchDriversAndTrucks = async () => {
    const supabase = createClient()
    const [driversRes, trucksRes] = await Promise.all([
      supabase.from("drivers").select("*").eq("status", "available"),
      supabase.from("trucks").select("*").eq("status", "available"),
    ])

    if (driversRes.data) setDrivers(driversRes.data)
    if (trucksRes.data) setTrucks(trucksRes.data)
  }

  const handleAssign = async () => {
    setIsLoading(true)
    const supabase = createClient()

    await supabase
      .from("shipments")
      .update({
        driver_id: selectedDriver || null,
        truck_id: selectedTruck || null,
        status: selectedDriver && selectedTruck ? "assigned" : "pending",
      })
      .eq("id", shipment.id)

    onSuccess()
    onClose()
    setIsLoading(false)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Assign Driver and Truck</DialogTitle>
          <DialogDescription>Select a driver and truck for this shipment</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Driver</Label>
            <Select value={selectedDriver} onValueChange={setSelectedDriver}>
              <SelectTrigger>
                <SelectValue placeholder="Select a driver" />
              </SelectTrigger>
              <SelectContent>
                {drivers.map((driver) => (
                  <SelectItem key={driver.id} value={driver.id}>
                    {driver.full_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Truck</Label>
            <Select value={selectedTruck} onValueChange={setSelectedTruck}>
              <SelectTrigger>
                <SelectValue placeholder="Select a truck" />
              </SelectTrigger>
              <SelectContent>
                {trucks.map((truck) => (
                  <SelectItem key={truck.id} value={truck.id}>
                    {truck.plate_number} - {truck.model}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleAssign} disabled={isLoading} className="flex-1">
              {isLoading ? "Assigning..." : "Assign"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
