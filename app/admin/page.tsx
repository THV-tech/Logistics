import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { AdminDashboard } from "@/components/admin/dashboard"

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  // Verify user is an admin
  const { data: userData } = await supabase.from("users").select("role, full_name").eq("id", user.id).single()

  if (userData?.role !== "admin") {
    redirect("/client")
  }

  return <AdminDashboard user={user} userName={userData.full_name || "Admin"} />
}
