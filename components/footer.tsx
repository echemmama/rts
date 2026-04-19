import Link from "next/link"
import { MapPin, Mail, Phone } from "lucide-react"

const services = [
  "Pompes à chaleur",
  "Climatisation",
  "Isolation ITE / ITI",
  "Plomberie",
  "Chauffe-eau",
  "Salle de bains",
  "Électricité"
]

const links = [
  { label: "Accueil", href: "#" },
  { label: "Qui sommes-nous", href: "#about" },
  { label: "Nos services", href: "#services" },
  { label: "Avis clients", href: "#reviews" },
  { label: "Contact", href: "#contact" }
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                <span className="text-primary-foreground font-bold text-lg">R</span>
              </div>
              <span className="font-serif text-2xl font-bold">RTS</span>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed mb-4">
              Entreprise familiale de rénovation certifiée RGE. 
              Plus de 30 ans d{"'"}expérience au service de votre confort.
            </p>
            <div className="inline-flex items-center gap-2 bg-primary/20 text-primary-foreground px-3 py-1.5 rounded-full text-sm">
              <span className="h-2 w-2 bg-primary rounded-full" />
              Certifié RGE
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Nos services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <Link 
                    href="#services" 
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href} 
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-background/70">
                  <div>4 rue Botzaris, 75019 Paris</div>
                  <div>189 rue de Paris, 93260 Les Lilas</div>
                </div>
              </li>
              <li>
                <a 
                  href="mailto:contacter.rts@gmail.com" 
                  className="flex items-center gap-3 text-sm text-background/70 hover:text-background transition-colors"
                >
                  <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                  contacter.rts@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/50">
            © {new Date().getFullYear()} RTS - Rénovation & Travaux Spécialisés. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6 text-sm text-background/50">
            <Link href="#" className="hover:text-background transition-colors">
              Mentions légales
            </Link>
            <Link href="#" className="hover:text-background transition-colors">
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
