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
import { Plus, Phone } from "lucide-react"

interface Driver {
  id: string
  full_name: string
  phone: string
  license_number: string
  status: string
  created_at: string
}

export function DriversManagement() {
  const [drivers, setDrivers] = useState<Driver[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newDriver, setNewDriver] = useState({
    full_name: "",
    phone: "",
    license_number: "",
  })

  useEffect(() => {
    fetchDrivers()
  }, [])

  const fetchDrivers = async () => {
    const supabase = createClient()
    const { data, error } = await supabase.from("drivers").select("*").order("created_at", { ascending: false })

    if (!error && data) {
      setDrivers(data)
    }
    setIsLoading(false)
  }

  const addDriver = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    await supabase.from("drivers").insert({ ...newDriver, status: "available" })
    setNewDriver({ full_name: "", phone: "", license_number: "" })
    setShowAddForm(false)
    fetchDrivers()
  }

  const updateStatus = async (driverId: string, newStatus: string) => {
    const supabase = createClient()
    await supabase.from("drivers").update({ status: newStatus }).eq("id", driverId)
    fetchDrivers()
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      available: "bg-green-500",
      on_trip: "bg-blue-500",
      off_duty: "bg-gray-500",
    }
    return colors[status] || "bg-gray-500"
  }

  if (isLoading) {
    return <div className="text-center py-8">Loading drivers...</div>
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Drivers</CardTitle>
          <Button onClick={() => setShowAddForm(!showAddForm)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Driver
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {showAddForm && (
            <Card>
              <CardContent className="pt-6">
                <form onSubmit={addDriver} className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={newDriver.full_name}
                        onChange={(e) => setNewDriver({ ...newDriver, full_name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={newDriver.phone}
                        onChange={(e) => setNewDriver({ ...newDriver, phone: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="license">License Number</Label>
                    <Input
                      id="license"
                      value={newDriver.license_number}
                      onChange={(e) => setNewDriver({ ...newDriver, license_number: e.target.value })}
                      required
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button type="button" variant="outline" onClick={() => setShowAddForm(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Add Driver</Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            {drivers.map((driver) => (
              <Card key={driver.id}>
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold">{driver.full_name}</h3>
                        <p className="text-sm text-muted-foreground">{driver.license_number}</p>
                      </div>
                      <Badge className={getStatusColor(driver.status)}>{driver.status}</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <p className="text-sm">{driver.phone}</p>
                    </div>
                    <Select value={driver.status} onValueChange={(value) => updateStatus(driver.id, value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="available">Available</SelectItem>
                        <SelectItem value="on_trip">On Trip</SelectItem>
                        <SelectItem value="off_duty">Off Duty</SelectItem>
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
