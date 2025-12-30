import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { motion } from "framer-motion"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-background to-primary/5">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-bold text-foreground mb-6"
            >
              Welcome to <span className="text-primary">Rozsa</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-foreground/80 mb-8 max-w-2xl mx-auto"
            >
              Authentic cuisine crafted with passion. Order online and enjoy fresh, delicious meals delivered to your door.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href="/menu"
                className="bg-primary text-background px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors transform hover:scale-105"
              >
                View Menu
              </Link>
              <Link
                href="/register"
                className="border border-primary text-primary px-8 py-4 rounded-lg font-semibold hover:bg-primary hover:text-background transition-colors"
              >
                Sign Up
              </Link>
            </motion.div>
          </div>
        </section>

        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Categories
            </h2>
            <p className="text-foreground/80 max-w-2xl mx-auto">
              Discover our carefully curated selection of dishes, from classic burgers to refreshing drinks.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Burgers", description: "Juicy, handcrafted burgers with premium ingredients", image: "/placeholder-burger.jpg" },
              { name: "Drinks", description: "Refreshing beverages to complement your meal", image: "/placeholder-drink.jpg" },
              { name: "Sides", description: "Perfect accompaniments for your main course", image: "/placeholder-side.jpg" }
            ].map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-background border border-primary/20 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="h-48 bg-primary/10 flex items-center justify-center">
                  <span className="text-6xl">🍔</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{category.name}</h3>
                  <p className="text-foreground/80 mb-4">{category.description}</p>
                  <Link
                    href="/menu"
                    className="text-primary hover:text-primary/80 transition-colors font-medium"
                  >
                    View Items →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
