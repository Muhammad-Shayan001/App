import Link from 'next/link';
import { Shield, MapPin, Calendar, Star } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center sticky top-0 bg-background/95 backdrop-blur z-50 border-b">
        <Link className="flex items-center justify-center font-bold text-xl" href="/">
          CricketBook
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/grounds">
            Explore Grounds
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/login">
            Login
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/register">
            Register
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 flex justify-center">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Book Your Cricket Ground Instantly
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                  Secure your slot at the best cricket grounds near you. Real-time availability, hassle-free booking.
                </p>
              </div>
              <div className="space-x-4">
                <Link
                  className="inline-flex h-9 items-center justify-center rounded-md bg-black text-white px-4 py-2 text-sm font-medium shadow transition-colors hover:bg-gray-900 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                  href="/grounds"
                >
                  Find a Ground
                </Link>
                <Link
                  className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                  href="/register"
                >
                  List Your Ground
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800 flex justify-center">
            <div className="container px-4 md:px-6">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="flex flex-col items-center space-y-2 border p-4 rounded-lg bg-background">
                        <MapPin className="h-8 w-8 mb-2" />
                        <h3 className="text-xl font-bold">Prime Locations</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 text-center">Find accessible grounds in your city.</p>
                    </div>
                    <div className="flex flex-col items-center space-y-2 border p-4 rounded-lg bg-background">
                        <Calendar className="h-8 w-8 mb-2" />
                        <h3 className="text-xl font-bold">Real-time Availability</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 text-center">Check slots and book instantly without calls.</p>
                    </div>
                    <div className="flex flex-col items-center space-y-2 border p-4 rounded-lg bg-background">
                        <Shield className="h-8 w-8 mb-2" />
                        <h3 className="text-xl font-bold">Secure Booking</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 text-center">Verified grounds and safe transactions.</p>
                    </div>
                </div>
            </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-gray-500 dark:text-gray-400">© 2026 CricketBook. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
