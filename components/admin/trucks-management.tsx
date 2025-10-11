"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createClient } from "@/lib/supabase/client"
import { Plus, Truck } from "lucide-react"

interface TruckType {
  id: string
  plate_number: string
  model: string
  capacity: number
  status: string
  created_at: string
}

export function TrucksManagement() {
  const [trucks, setTrucks] = useState<TruckType[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newTruck, setNewTruck] = useState({
    plate_number: "",
    model: "",
    capacity: "",
  })

  useEffect(() => {
    fetchTrucks()
  }, [])

  const fetchTrucks = async () => {
    const supabase = createClient()
    const { data, error } = await supabase.from("trucks").select("*").order("created_at", { ascending: false })

    if (!error && data) {
      setTrucks(data)
    }
    setIsLoading(false)
  }

  const addTruck = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    await supabase.from("trucks").insert({
      ...newTruck,
      capacity: Number.parseFloat(newTruck.capacity),
      status: "available",
    })
    setNewTruck({ plate_number: "", model: "", capacity: "" })
    setShowAddForm(false)
    fetchTrucks()
  }

  const updateStatus = async (truckId: string, newStatus: string) => {
    const supabase = createClient()
    await supabase.from("trucks").update({ status: newStatus }).eq("id", truckId)
    fetchTrucks()
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      available: "bg-green-500",
      in_use: "bg-blue-500",
      maintenance: "bg-orange-500",
    }
    return colors[status] || "bg-gray-500"
  }

  if (isLoading) {
    return <div className="text-center py-8">Loading trucks...</div>
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Trucks</CardTitle>
          <Button onClick={() => setShowAddForm(!showAddForm)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Truck
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {showAddForm && (
            <Card>
              <CardContent className="pt-6">
                <form onSubmit={addTruck} className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="plate">Plate Number</Label>
                      <Input
                        id="plate"
                        value={newTruck.plate_number}
                        onChange={(e) => setNewTruck({ ...newTruck, plate_number: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="model">Model</Label>
                      <Input
                        id="model"
                        value={newTruck.model}
                        onChange={(e) => setNewTruck({ ...newTruck, model: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="capacity">Capacity (kg)</Label>
                      <Input
                        id="capacity"
                        type="number"
                        value={newTruck.capacity}
                        onChange={(e) => setNewTruck({ ...newTruck, capacity: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button type="button" variant="outline" onClick={() => setShowAddForm(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Add Truck</Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            {trucks.map((truck) => (
              <Card key={truck.id}>
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <Truck className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <h3 className="font-semibold">{truck.plate_number}</h3>
                          <p className="text-sm text-muted-foreground">{truck.model}</p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(truck.status)}>{truck.status}</Badge>
                    </div>
                    <p className="text-sm">Capacity: {truck.capacity} kg</p>
                    <Select value={truck.status} onValueChange={(value) => updateStatus(truck.id, value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="available">Available</SelectItem>
                        <SelectItem value="in_use">In Use</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
