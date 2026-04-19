import { Badge } from "@/components/ui/badge"
import { Star, Quote } from "lucide-react"

const reviews = [
  {
    name: "Marie L.",
    location: "Paris 19ème",
    rating: 5,
    text: "Excellent travail pour l'installation de notre pompe à chaleur. L'équipe RTS a été professionnelle, ponctuelle et très à l'écoute de nos besoins. Je recommande vivement !",
    service: "Pompe à chaleur"
  },
  {
    name: "Philippe D.",
    location: "Les Lilas",
    rating: 5,
    text: "Rénovation complète de notre salle de bains. Le résultat est au-delà de nos attentes. Un vrai plaisir de travailler avec une entreprise familiale qui prend le temps de bien faire.",
    service: "Salle de bains"
  },
  {
    name: "Sophie M.",
    location: "Paris 20ème",
    rating: 5,
    text: "Isolation ITE de notre maison réalisée dans les délais. L'équipe a été très soigneuse et notre facture de chauffage a considérablement diminué. Merci RTS !",
    service: "Isolation ITE"
  },
  {
    name: "Jean-Pierre B.",
    location: "Bagnolet",
    rating: 5,
    text: "Installation de climatisation réversible parfaite. Conseils pertinents, installation propre et efficace. Le suivi après-vente est excellent.",
    service: "Climatisation"
  },
  {
    name: "Catherine R.",
    location: "Paris 11ème",
    rating: 5,
    text: "Refonte complète de notre installation électrique. Travail soigné, équipe respectueuse et prix honnête. Une entreprise de confiance.",
    service: "Électricité"
  },
  {
    name: "Marc T.",
    location: "Romainville",
    rating: 5,
    text: "Remplacement de notre vieux chauffe-eau par un modèle thermodynamique. Intervention rapide et professionnelle. Très satisfait du résultat.",
    service: "Chauffe-eau"
  }
]

export function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4">
            Avis clients
          </Badge>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
            Ce que nos clients disent de nous
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            La satisfaction de nos clients est notre plus belle récompense. 
            Découvrez leurs témoignages.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl p-6 border border-border relative"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/10" />
              
              <div className="flex items-center gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {`"${review.text}"`}
              </p>
              
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <div className="font-medium text-foreground">{review.name}</div>
                  <div className="text-sm text-muted-foreground">{review.location}</div>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {review.service}
                </Badge>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-muted rounded-full px-6 py-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-muted-foreground">
              <strong className="text-foreground">4.9/5</strong> basé sur plus de 150 avis
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
