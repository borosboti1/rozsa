export function Footer() {
  return (
    <footer className="bg-background border-t border-primary/20 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-primary mb-4">Rozsa Restaurant</h3>
            <p className="text-foreground/80">
              Authentic cuisine delivered fresh to your door.
            </p>
          </div>
          <div>
            <h4 className="text-md font-semibold text-foreground mb-4">Contact</h4>
            <p className="text-foreground/80">Phone: +36 1 234 5678</p>
            <p className="text-foreground/80">Email: info@rozsa.hu</p>
          </div>
          <div>
            <h4 className="text-md font-semibold text-foreground mb-4">Hours</h4>
            <p className="text-foreground/80">Mon-Fri: 9:00 - 20:00</p>
            <p className="text-foreground/80">Sat-Sun: 10:00 - 22:00</p>
          </div>
        </div>
        <div className="border-t border-primary/20 mt-8 pt-8 text-center text-foreground/60">
          <p>&copy; 2025 Rozsa Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}