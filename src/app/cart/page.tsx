"use client"

import Link from "next/link"
import { useSession } from "next-auth/react"
import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useCart } from "@/lib/store"
import { Minus, Plus, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"

export default function CartPage() {
  const { data: session } = useSession()
  const { items, updateQuantity, removeItem, getTotal, clearCart } = useCart()
  const router = useRouter()

  const total = getTotal()

  const handleCheckout = () => {
    if (!session) {
      router.push("/login?redirect=/checkout")
      return
    }
    router.push("/checkout")
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex flex-col items-center justify-center h-96 px-4">
          <h1 className="text-3xl font-bold text-foreground mb-4">Your cart is empty</h1>
          <p className="text-foreground/80 mb-8 text-center">
            Add some delicious items from our menu to get started.
          </p>
          <Link
            href="/menu"
            className="bg-primary text-background px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Browse Menu
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-foreground mb-8"
        >
          Your Cart
        </motion.h1>

        <div className="space-y-6">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center space-x-4 bg-background border border-primary/20 rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              <div className="w-20 h-20 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <span className="text-2xl">🍽️</span>
                )}
              </div>

              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground">{item.name}</h3>
                <p className="text-primary font-bold">${item.price.toFixed(2)} each</p>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="p-2 rounded-lg border border-primary/20 hover:bg-primary/10 transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-semibold">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="p-2 rounded-lg border border-primary/20 hover:bg-primary/10 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <div className="text-right">
                <p className="text-lg font-bold text-foreground">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:text-red-700 transition-colors mt-2"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 bg-background border border-primary/20 rounded-lg p-6"
        >
          <div className="flex justify-between items-center mb-6">
            <span className="text-2xl font-bold text-foreground">Total:</span>
            <span className="text-3xl font-bold text-primary">${total.toFixed(2)}</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={clearCart}
              className="px-6 py-3 border border-red-500 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-colors"
            >
              Clear Cart
            </button>
            <Link
              href="/menu"
              className="px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-background transition-colors text-center"
            >
              Continue Shopping
            </Link>
            <button
              onClick={handleCheckout}
              className="px-6 py-3 bg-primary text-background rounded-lg hover:bg-primary/90 transition-colors font-semibold flex-1"
            >
              {session ? "Proceed to Checkout" : "Login to Checkout"}
            </button>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  )
}