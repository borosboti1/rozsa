"use client"

import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { useTheme } from "next-themes"
import { ShoppingCart, Moon, Sun, User, LogOut } from "lucide-react"
import { useCart } from "@/lib/store"

export function Header() {
  const { data: session } = useSession()
  const { theme, setTheme } = useTheme()
  const { items } = useCart()
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-primary">
            Rozsa
          </Link>

          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/menu" className="text-foreground hover:text-primary transition-colors">
              Menu
            </Link>
            <Link href="/cart" className="text-foreground hover:text-primary transition-colors relative">
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-background text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-lg hover:bg-primary/10 transition-colors"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {session ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-foreground">{session.user.name || session.user.email}</span>
                {session.user.role === "admin" && (
                  <Link href="/admin" className="text-primary hover:text-primary/80 transition-colors">
                    Admin
                  </Link>
                )}
                <button
                  onClick={() => signOut()}
                  className="p-2 rounded-lg hover:bg-primary/10 transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <Link href="/login" className="p-2 rounded-lg hover:bg-primary/10 transition-colors">
                <User className="h-5 w-5" />
              </Link>
            )}

            <Link href="/cart" className="md:hidden relative">
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-background text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}