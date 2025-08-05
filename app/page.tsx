"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, MessageCircle, Truck, Clock, Shield, Star, MapPin, Mail, Facebook, Menu, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Company Name */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                <Truck className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Green Chiller Van</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
               <button
                onClick={() => scrollToSection("hero")}
                className="text-gray-700 hover:text-green-600 transition-colors font-medium cursor-pointer"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-gray-700 hover:text-green-600 transition-colors font-medium cursor-pointer"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-gray-700 hover:text-green-600 transition-colors font-medium cursor-pointer"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("gallery")}
                className="text-gray-700 hover:text-green-600 transition-colors font-medium cursor-pointer"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-gray-700 hover:text-green-600 transition-colors font-medium cursor-pointer"
              >
                Contact Us
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t">
              <div className="px-2 pt-2 pb-3 space-y-1">
                 <button
                  onClick={() => scrollToSection("hero")}
                  className="block px-3 py-2 text-gray-700 hover:text-green-600 transition-colors font-medium w-full text-left cursor-pointer"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="block px-3 py-2 text-gray-700 hover:text-green-600 transition-colors font-medium w-full text-left cursor-pointer"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className="block px-3 py-2 text-gray-700 hover:text-green-600 transition-colors font-medium w-full text-left cursor-pointer"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection("gallery")}
                  className="block px-3 py-2 text-gray-700 hover:text-green-600 transition-colors font-medium w-full text-left cursor-pointer"
                >
                  Gallery
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="block px-3 py-2 text-gray-700 hover:text-green-600 transition-colors font-medium w-full text-left cursor-pointer"
                >
                  Contact Us
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/van-street.png"
            alt="Green Chiller Van on street"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-shadow-lg">Green Chiller Van</h1>
          <p className="text-2xl md:text-3xl mb-4 font-light">"Freshness Delivered On Wheels"</p>
          <p className="text-xl md:text-2xl mb-8 font-bold">
             Are you looking for a Fast Reliable and cost effective Chiller Vans at Rent in UAE?
             </p>
          {/* please checkPhone Number */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg" asChild>
              <Link href="tel:+915421177716">
                <Phone className="mr-2 h-5 w-5" />
                Call Now
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 text-lg bg-transparent"
              asChild
            >
              <Link href="https://wa.me/915421177716" target="_blank">
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp Us
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">About Us</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Green Chiller Van provides reliable and affordable rental chiller/freezer van services. Perfect for
                transporting perishable goods, dairy, medicines, or ice cream.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                As a growing startup, we're committed to delivering exceptional service with modern, well-maintained
                vehicles that ensure your products stay fresh throughout their journey.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-lg shadow-lg">
              <Image
                src="/images/van-branding.png"
                alt="Green Chiller Van with branding"
                width={600}
                height={400}
                className="w-full h-80 object-cover object-center scale-110"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600">Comprehensive chiller and freezer van rental solutions</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Truck className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Event Rentals</h3>
                <p className="text-gray-600">Rental chiller vans perfect for events and special occasions</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                 <Truck className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Freezer Vans</h3>
                <p className="text-gray-600">Specialized freezer vans for perishable item delivery</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Clock className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Flexible Rentals</h3>
                <p className="text-gray-600">Available for daily, weekly, and monthly rental periods</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Emergency Service</h3>
                <p className="text-gray-600">Emergency same-day rental service available</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Gallery</h2>
            <p className="text-lg text-gray-600">Take a look at our well-maintained chiller and freezer vans</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <div className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <Image
                src="/images/van-branding.png?height=300&width=400"
                alt="Chiller van exterior view"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <Image
                src="/images/van-street.png?height=300&width=400"
                alt="Freezer van interior"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <Image
                src="/placeholder.svg?height=300&width=400"
                alt="Van loading dairy products"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <Image
                src="/placeholder.svg?height=300&width=400"
                alt="Temperature control panel"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <Image
                src="/placeholder.svg?height=300&width=400"
                alt="Van at event venue"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <Image
                src="/placeholder.svg?height=300&width=400"
                alt="Van transporting ice cream"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <Image
                src="/placeholder.svg?height=300&width=400"
                alt="Van for medicine transport"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <Image
                src="/placeholder.svg?height=300&width=400"
                alt="Van fleet parking"
                width={400}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-green-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-lg text-gray-600">Trusted by businesses across the region</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "Very prompt service, highly recommended! The van was clean and maintained the perfect temperature
                  throughout our event."
                </p>
                <p className="font-semibold text-gray-900">- Rajesh Kumar</p>
                <p className="text-sm text-gray-600">Event Organizer</p>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "Clean and efficient vans, good for dairy transport. Professional service and competitive pricing."
                </p>
                <p className="font-semibold text-gray-900">- Priya Sharma</p>
                <p className="text-sm text-gray-600">Dairy Business Owner</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-lg text-gray-600">Get in touch for your chiller van rental needs</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="space-y-6 mb-8">
                <div className="flex items-center space-x-4">
                  <Phone className="h-6 w-6 text-green-600" />
                  <div>
                    <p className="font-semibold">Call Us</p>
                    <p className="text-gray-600">+91 5421177716</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <MessageCircle className="h-6 w-6 text-green-600" />
                  <div>
                    <p className="font-semibold">WhatsApp</p>
                    <p className="text-gray-600">+91 5421177716</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <MapPin className="h-6 w-6 text-green-600" />
                  <div>
                    <p className="font-semibold">Location</p>
                    <p className="text-gray-600">UAE</p>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button className="bg-green-600 hover:bg-green-700" asChild>
                  <Link href="tel:+915421177716">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
                  asChild
                >
                  <Link href="https://wa.me/915421177716" target="_blank">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp
                  </Link>
                </Button>
              </div>
            </div>

            <div>
              <Card className="p-6">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-semibold mb-4">Send us a message</h3>
                  <form className="space-y-4">
                    <Input placeholder="Your Name" />
                    <Input placeholder="Phone Number" type="tel" />
                    <Textarea placeholder="Your Message" rows={4} />
                    <Button className="w-full bg-green-600 hover:bg-green-700">
                      <Mail className="mr-2 h-4 w-4" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Google Map Embed */}
        <div className="mt-12">
  <div className="rounded-lg overflow-hidden shadow-lg">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.206056552046!2d80.92069257502696!3d26.868295062079267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399be303cb45f7a1%3A0x203229c1935b8160!2sNarayan%20Plaza%2C%20Sector%20B%20Main%20Rd%2C%20near%20Engineering%20College%20Road%2C%20Sector%20B%2C%20Jankipuram%2C%20Lucknow%2C%20Uttar%20Pradesh%20226021!5e0!3m2!1sen!2sin!4v1691221748393!5m2!1sen!2sin"
      width="100%"
      height="300"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  </div>
</div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Green Chiller Van</h3>
            <p className="text-gray-400 mb-6">Freshness Delivered On Wheels</p>

            <div className="flex justify-center space-x-6 mb-8">
              <Link
                href="https://www.facebook.com/share/p/1NfeYYV1Fu/"
                target="_blank"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Facebook className="h-6 w-6" />
              </Link>
            </div>

            <div className="border-t border-gray-800 pt-8">
              <p className="text-gray-400">Copyright © 2025 Green Chiller Van. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button size="lg" className="bg-green-500 hover:bg-green-600 rounded-full p-4 shadow-lg" asChild>
          <Link href="https://wa.me/915421177716" target="_blank">
            <MessageCircle className="h-6 w-6" />
          </Link>
        </Button>
      </div>

      <div className="fixed bottom-6 left-6 z-50">
        <Button size="lg" className="bg-blue-500 hover:bg-blue-600 rounded-full p-4 shadow-lg" asChild>
          <Link href="tel:+915421177716">
            <Phone className="h-6 w-6" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
