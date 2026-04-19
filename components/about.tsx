import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Users, Award, Heart } from "lucide-react"

const values = [
  {
    icon: Users,
    title: "Entreprise familiale",
    description: "Une équipe soudée qui transmet son savoir-faire de génération en génération."
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Des travaux réalisés dans les règles de l'art avec des matériaux de qualité."
  },
  {
    icon: Heart,
    title: "Relation humaine",
    description: "L'écoute et la confiance sont au cœur de notre approche client."
  }
]

const certifications = [
  "Certification RGE",
  "Assurance décennale",
  "Qualification Qualibat",
  "Garantie travaux"
]

export function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <Badge variant="outline" className="mb-4">
              Qui sommes-nous
            </Badge>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
              Plus de 30 ans au service de votre confort
            </h2>
            
            <div className="mt-8 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Fondée il y a plus de trois décennies, <strong className="text-foreground">RTS</strong> est une 
                entreprise familiale de bâtiment implantée à Paris et aux Lilas. Notre histoire est celle 
                d{"'"}une passion transmise de père en fils, celle du travail bien fait et de l{"'"}engagement 
                envers nos clients.
              </p>
              <p>
                Au fil des années, nous avons développé une expertise reconnue dans la rénovation énergétique 
                et les travaux du bâtiment. Notre certification <strong className="text-foreground">RGE</strong> témoigne 
                de notre engagement pour la qualité et vous permet de bénéficier des aides de l{"'"}État pour 
                vos travaux.
              </p>
              <p>
                Chez RTS, nous croyons que la confiance et l{"'"}aspect humain sont essentiels. Chaque projet 
                est unique, et nous prenons le temps d{"'"}écouter vos besoins pour vous proposer des solutions 
                adaptées et durables.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {certifications.map((cert) => (
                <div key={cert} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>{cert}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/team.jpg"
                alt="L'équipe RTS"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-lg">
              <div className="text-4xl font-bold">30+</div>
              <div className="text-sm opacity-90">Années d{"'"}expérience</div>
            </div>
          </div>
        </div>

        <div className="mt-24 grid md:grid-cols-3 gap-8">
          {values.map((value) => (
            <div key={value.title} className="bg-card rounded-xl p-8 border border-border">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <value.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                {value.title}
              </h3>
              <p className="text-muted-foreground">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
