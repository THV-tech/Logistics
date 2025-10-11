"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Package, Truck, MapPin, Shield } from "lucide-react"

const services = [
  {
    icon: Package,
    title: "Local Delivery",
    description:
      "Fast and efficient delivery within the city. Perfect for urgent shipments and same-day delivery needs.",
    features: ["Same-day delivery", "Real-time tracking", "Flexible scheduling"],
  },
  {
    icon: Truck,
    title: "Long-Distance Hauling",
    description: "Reliable transportation across regions. We handle interstate and cross-country shipments with care.",
    features: ["Interstate shipping", "Temperature control", "Cargo insurance"],
  },
  {
    icon: MapPin,
    title: "Route Optimization",
    description: "Smart routing for cost-effective delivery. Our system finds the most efficient paths for your cargo.",
    features: ["Fuel-efficient routes", "Time optimization", "Multi-stop planning"],
  },
  {
    icon: Shield,
    title: "Secure Transport",
    description: "High-security shipping for valuable goods. Enhanced protection and monitoring for sensitive cargo.",
    features: ["24/7 monitoring", "Secure facilities", "Insurance coverage"],
  },
  {
    icon: Package,
    title: "Warehousing",
    description: "Temporary storage solutions for your inventory. Climate-controlled facilities with 24/7 security.",
    features: ["Climate control", "Inventory management", "Flexible terms"],
  },
  {
    icon: Truck,
    title: "Express Shipping",
    description: "Priority delivery for time-sensitive cargo. Guaranteed delivery within specified timeframes.",
    features: ["Priority handling", "Expedited routes", "Time guarantees"],
  },
]

const ITEMS_PER_PAGE = 3

export function Services() {
  const [currentPage, setCurrentPage] = useState(0)
  const totalPages = Math.ceil(services.length / ITEMS_PER_PAGE)

  const currentServices = services.slice(currentPage * ITEMS_PER_PAGE, (currentPage + 1) * ITEMS_PER_PAGE)

  const handlePrevious = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1))
  }

  const handleNext = () => {
    setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0))
  }

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive logistics solutions tailored to your business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {currentServices.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="bg-blue-100 dark:bg-blue-900 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Pagination controls */}
        <div className="flex items-center justify-center gap-4">
          <Button variant="outline" size="icon" onClick={handlePrevious} aria-label="Previous page">
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <div className="flex gap-2">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentPage ? "bg-blue-600" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Go to page ${index + 1}`}
              />
            ))}
          </div>

          <Button variant="outline" size="icon" onClick={handleNext} aria-label="Next page">
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
