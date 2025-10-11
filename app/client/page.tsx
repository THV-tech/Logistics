import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { ClientDashboard } from "@/components/client/dashboard"

export default async function ClientPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  // Verify user is a client
  const { data: userData } = await supabase.from("users").select("role, full_name").eq("id", user.id).single()

  if (userData?.role !== "client") {
    redirect("/admin")
  }

  return <ClientDashboard user={user} userName={userData.full_name || "Client"} />
}
