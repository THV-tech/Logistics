import { Button } from "@/components/ui/button"
import { Truck, Package, Clock } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white">
      <div className="container mx-auto px-4 py-24 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Fast, Reliable Logistics Solutions</h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 text-pretty">
            HTV Logistics delivers your cargo safely and on time, every time. Experience seamless shipping with our
            professional fleet and drivers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              <Link href="/auth/sign-up">Get Started</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 bg-transparent"
            >
              <Link href="#services">View Services</Link>
            </Button>
          </div>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-5xl mx-auto">
          <div className="flex flex-col items-center text-center">
            <div className="bg-white/10 p-4 rounded-full mb-4">
              <Truck className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Modern Fleet</h3>
            <p className="text-blue-100 text-sm">Well-maintained trucks ready for any cargo size</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="bg-white/10 p-4 rounded-full mb-4">
              <Package className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Safe Handling</h3>
            <p className="text-blue-100 text-sm">Professional drivers ensure your cargo arrives intact</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="bg-white/10 p-4 rounded-full mb-4">
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold mb-2">On-Time Delivery</h3>
            <p className="text-blue-100 text-sm">Track your shipments in real-time with guaranteed delivery</p>
          </div>
        </div>
      </div>
    </section>
  )
}
