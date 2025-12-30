"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Package, Users, ShoppingCart, BarChart3 } from "lucide-react"

export default function AdminPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "loading") return

    if (!session || !session.user || session.user.role !== "admin") {
      router.push("/")
      return
    }
  }, [session, status, router])

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
        <Footer />
      </div>
    )
  }

  if (!session || !session.user || session.user.role !== "admin") {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-foreground mb-8">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Link
            href="/admin/products"
            className="bg-background border border-primary/20 rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <Package className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Products</h3>
            <p className="text-foreground/80">Manage menu items</p>
          </Link>

          <Link
            href="/admin/categories"
            className="bg-background border border-primary/20 rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <BarChart3 className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Categories</h3>
            <p className="text-foreground/80">Organize menu categories</p>
          </Link>

          <Link
            href="/admin/orders"
            className="bg-background border border-primary/20 rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <ShoppingCart className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Orders</h3>
            <p className="text-foreground/80">View and manage orders</p>
          </Link>

          <Link
            href="/admin/users"
            className="bg-background border border-primary/20 rounded-lg p-6 hover:shadow-lg transition-shadow"
          >
            <Users className="h-8 w-8 text-primary mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Users</h3>
            <p className="text-foreground/80">Manage user accounts</p>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  )
}