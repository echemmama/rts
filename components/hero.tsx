import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Shield } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-renovation.jpg"
          alt="Travaux de rénovation RTS"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/70" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl">
          <Badge variant="secondary" className="mb-6 bg-primary/10 text-primary border-primary/20 backdrop-blur-sm">
            <Shield className="h-3 w-3 mr-1" />
            Certifié RGE
          </Badge>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight text-balance">
            Votre confort,{" "}
            <span className="text-accent">notre expertise</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-white/90 leading-relaxed max-w-2xl">
            Depuis plus de 30 ans, RTS accompagne les particuliers et professionnels 
            dans leurs projets de rénovation énergétique. Pompes à chaleur, climatisation, 
            isolation, plomberie et électricité.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild className="text-base">
              <Link href="#services">
                Nos services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-base bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white">
              <Link href="#contact">
                Demander un devis
              </Link>
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-8 text-white/80">
            <div className="flex items-center gap-2">
              <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                <span className="font-bold text-lg text-white">30+</span>
              </div>
              <span className="text-sm">Années<br />d{"'"}expérience</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                <span className="font-bold text-lg text-white">2</span>
              </div>
              <span className="text-sm">Agences<br />Paris & Les Lilas</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-12 w-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <span className="text-sm">Certifié<br />RGE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
