"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ShipmentsManagement } from "@/components/admin/shipments-management"
import { DriversManagement } from "@/components/admin/drivers-management"
import { TrucksManagement } from "@/components/admin/trucks-management"
import { UsersManagement } from "@/components/admin/users-management"
import { AdminHeader } from "@/components/admin/header"
import type { User } from "@supabase/supabase-js"

interface AdminDashboardProps {
  user: User
  userName: string
}

export function AdminDashboard({ user, userName }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("shipments")

  return (
    <div className="min-h-screen bg-muted/30">
      <AdminHeader userName={userName} />
      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4">
            <TabsTrigger value="shipments">Shipments</TabsTrigger>
            <TabsTrigger value="drivers">Drivers</TabsTrigger>
            <TabsTrigger value="trucks">Trucks</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
          </TabsList>
          <TabsContent value="shipments" className="mt-6">
            <ShipmentsManagement />
          </TabsContent>
          <TabsContent value="drivers" className="mt-6">
            <DriversManagement />
          </TabsContent>
          <TabsContent value="trucks" className="mt-6">
            <TrucksManagement />
          </TabsContent>
          <TabsContent value="users" className="mt-6">
            <UsersManagement />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
