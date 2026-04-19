"use client"

import { useState } from "react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { MapPin, Mail, Phone, Clock, Send, CheckCircle } from "lucide-react"

const services = [
  "Pompe à chaleur air-eau",
  "Climatisation",
  "Isolation ITE",
  "Isolation ITI",
  "Plomberie",
  "Chauffe-eau",
  "Salle de bains",
  "Électricité",
  "Autre"
]

const addresses = [
  {
    name: "Agence Paris",
    address: "4 rue Botzaris",
    city: "75019 Paris",
    mapUrl: "https://maps.google.com/?q=4+rue+Botzaris+75019+Paris"
  },
  {
    name: "Agence Les Lilas",
    address: "189 rue de Paris",
    city: "93260 Les Lilas",
    mapUrl: "https://maps.google.com/?q=189+rue+de+Paris+93260+Les+Lilas"
  }
]

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    service: "",
    message: ""
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })
      
      const result = await response.json()
      
      if (!response.ok) {
        throw new Error(result.error || "Une erreur est survenue")
      }
      
      setIsSubmitted(true)
      setFormData({ name: "", company: "", phone: "", service: "", message: "" })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue lors de l'envoi")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-24 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4">
            Contact
          </Badge>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
            Parlons de votre projet
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Contactez-nous pour un devis gratuit et personnalisé. 
            Notre équipe vous répond sous 24h.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-8">
              <Image
                src="/images/team.jpg"
                alt="L'équipe RTS"
                fill
                className="object-cover"
              />
            </div>

            <div className="bg-card rounded-xl p-6 border border-border mb-6">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                Une entreprise familiale à votre service
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                RTS est une entreprise familiale de bâtiment basée à Paris et aux Lilas, 
                forte de plus de 30 ans d{"'"}expérience. Pour nous, la confiance et l{"'"}aspect 
                humain sont essentiels dans chaque projet. Nous prenons le temps de comprendre 
                vos besoins et de vous accompagner tout au long de vos travaux, de la conception 
                à la réalisation.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {addresses.map((addr) => (
                <a
                  key={addr.name}
                  href={addr.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-card rounded-xl p-4 border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{addr.name}</div>
                      <div className="text-sm text-muted-foreground">{addr.address}</div>
                      <div className="text-sm text-muted-foreground">{addr.city}</div>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="space-y-4">
              <a
                href="mailto:contacter.rts@gmail.com"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <span>contacter.rts@gmail.com</span>
              </a>

              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <span>Lun - Ven : 8h00 - 18h00</span>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-2xl p-6 lg:p-8 border border-border">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
              Demander un devis gratuit
            </h3>

            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-primary" />
                </div>
                <h4 className="font-serif text-xl font-semibold text-foreground mb-2">
                  Message envoyé !
                </h4>
                <p className="text-muted-foreground mb-6">
                  Merci pour votre message. Nous vous répondrons dans les plus brefs délais.
                </p>
                <Button onClick={() => setIsSubmitted(false)}>
                  Envoyer un autre message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="bg-destructive/10 border border-destructive/20 text-destructive rounded-lg p-4 text-sm">
                    {error}
                  </div>
                )}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Nom complet *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                    Entreprise
                  </label>
                  <Input
                    id="company"
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Nom de votre entreprise (optionnel)"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Téléphone *
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="06 12 34 56 78"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                    Service concerné *
                  </label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) => setFormData({ ...formData, service: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez un service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service} value={service}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Votre message *
                  </label>
                  <Textarea
                    id="message"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Décrivez votre projet..."
                    rows={5}
                  />
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? (
                    "Envoi en cours..."
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Envoyer ma demande
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  En soumettant ce formulaire, vous acceptez d{"'"}être contacté par RTS 
                  concernant votre demande.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
