"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookingForm } from "@/components/client/booking-form"
import { ShipmentsList } from "@/components/client/shipments-list"
import { NotificationsList } from "@/components/client/notifications-list"
import { ClientHeader } from "@/components/client/header"
import type { User } from "@supabase/supabase-js"

interface ClientDashboardProps {
  user: User
  userName: string
}

export function ClientDashboard({ user, userName }: ClientDashboardProps) {
  const [activeTab, setActiveTab] = useState("book")

  return (
    <div className="min-h-screen bg-muted/30">
      <ClientHeader userName={userName} />
      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
            <TabsTrigger value="book">Book Shipment</TabsTrigger>
            <TabsTrigger value="shipments">My Shipments</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>
          <TabsContent value="book" className="mt-6">
            <BookingForm userId={user.id} />
          </TabsContent>
          <TabsContent value="shipments" className="mt-6">
            <ShipmentsList userId={user.id} />
          </TabsContent>
          <TabsContent value="notifications" className="mt-6">
            <NotificationsList userId={user.id} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
