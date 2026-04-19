import { Badge } from "@/components/ui/badge"
import { 
  Thermometer, 
  Wind, 
  Home, 
  Droplets, 
  Flame, 
  Bath, 
  Zap,
  ArrowRight
} from "lucide-react"

const services = [
  {
    icon: Thermometer,
    title: "Pompes à chaleur air-eau",
    description: "Installation et maintenance de systèmes de pompes à chaleur air-eau pour un chauffage économique et écologique.",
    features: ["Installation complète", "Mise en service", "Contrats d'entretien"]
  },
  {
    icon: Wind,
    title: "Climatisation",
    description: "Solutions de climatisation réversible pour un confort optimal été comme hiver dans votre habitation.",
    features: ["Mono et multi-split", "Gainable", "Maintenance"]
  },
  {
    icon: Home,
    title: "Isolation ITE / ITI",
    description: "Isolation thermique par l'extérieur (ITE) ou par l'intérieur (ITI) pour réduire vos factures énergétiques.",
    features: ["Diagnostic thermique", "Isolation des murs", "Isolation des combles"]
  },
  {
    icon: Droplets,
    title: "Plomberie",
    description: "Travaux de plomberie générale : installation, réparation et rénovation de vos installations sanitaires.",
    features: ["Installation sanitaire", "Dépannage", "Rénovation complète"]
  },
  {
    icon: Flame,
    title: "Chauffe-eau",
    description: "Installation et remplacement de chauffe-eau thermodynamiques, électriques ou solaires.",
    features: ["Chauffe-eau thermodynamique", "Ballon électrique", "Chauffe-eau solaire"]
  },
  {
    icon: Bath,
    title: "Salle de bains",
    description: "Création et rénovation complète de salles de bains, du sol au plafond.",
    features: ["Conception sur mesure", "Carrelage et faïence", "Plomberie et électricité"]
  },
  {
    icon: Zap,
    title: "Électricité",
    description: "Travaux d'électricité générale : mise aux normes, installation et rénovation électrique.",
    features: ["Mise aux normes", "Tableau électrique", "Domotique"]
  }
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4">
            Nos services
          </Badge>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
            Des solutions complètes pour votre habitat
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            De la rénovation énergétique aux travaux du bâtiment, nous intervenons 
            sur tous vos projets avec expertise et professionnalisme.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div 
              key={service.title} 
              className="group bg-card rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              
              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground text-sm mb-4">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <ArrowRight className="h-3 w-3 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-primary rounded-2xl p-8 lg:p-12 text-center">
          <h3 className="font-serif text-2xl lg:text-3xl font-bold text-primary-foreground mb-4 text-balance">
            Éligible aux aides de l{"'"}État grâce à notre certification RGE
          </h3>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-6">
            En tant qu{"'"}entreprise certifiée RGE (Reconnu Garant de l{"'"}Environnement), 
            nous vous permettons de bénéficier des aides financières pour vos travaux 
            de rénovation énergétique : MaPrimeRénov{"'"}, CEE, éco-PTZ...
          </p>
          <a 
            href="#contact" 
            className="inline-flex items-center gap-2 bg-white text-primary font-medium px-6 py-3 rounded-lg hover:bg-white/90 transition-colors"
          >
            En savoir plus
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
