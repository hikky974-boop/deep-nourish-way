import { motion } from "framer-motion";
import { Check, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import summaryVase from "@/assets/summary-vase.jpg";
import { quizUrl } from "@/lib/links";
import AppLink from "@/components/AppLink";
import BadgeSatisfaiteRemboursee from "@/components/BadgeSatisfaiteRemboursee";
import BadgeUniqueFrance from "@/components/BadgeUniqueFrance";
import { isChristmasOfferActive } from "@/lib/christmasOffer";

const badgeShadow = { filter: "drop-shadow(0 6px 10px rgba(33,61,50,0.18))" } as const;

const points = [
  "Satisfaite ou remboursée à 100 %",
  "33 jours de transformation complète",
  "Un accompagnement bienveillant et intelligent",
  "Des outils concrets, testés et validés",
];

const PricingSection = () => (
  <section id="pricing" className="px-4 md:px-6 py-10 md:py-16" style={{ backgroundColor: "#e8ede6" }}>
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-6xl w-full mx-auto bg-warm-glow/60 rounded-3xl border border-border/50 overflow-hidden organic-bg"
    >
      <div className="grid md:grid-cols-2 gap-0 items-stretch">
        {/* Left — vase as full background */}
        <div
          className="relative min-h-[260px] md:min-h-[480px] p-5 sm:p-8 md:p-14 flex flex-col justify-center text-center md:text-left"
          style={{
            backgroundImage: `url(${summaryVase})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-warm-glow/80 backdrop-blur-[2px]" aria-hidden="true" />

          <div className="relative z-10 max-w-md mx-auto md:mx-0">
            <p className="text-display text-2xl md:text-3xl italic text-primary font-light mb-3">
              En résumé
            </p>
            <p className="text-body text-base text-muted-foreground mb-4 leading-relaxed break-words">
              Tu n'achètes pas un régime de plus.
            </p>
            <p
              className="text-display text-xl md:text-2xl font-light leading-snug break-words"
              style={{ hyphens: "auto", WebkitHyphens: "auto" }}
            >
              Tu investis dans une nouvelle relation avec toi-même.
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="p-5 sm:p-8 md:p-14 min-w-0">
          <ul className="space-y-3 mb-8">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 min-w-0">
                <span
                  className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
                  style={{ backgroundColor: "#5F6F5A" }}
                >
                  <Check className="w-4 h-4 text-white" strokeWidth={3} />
                </span>
                <span className="text-body text-base text-foreground/85 min-w-0 break-words overflow-hidden">
                  {p}
                </span>
              </li>
            ))}
          </ul>

          <div className="bg-warm-glow/60 rounded-lg p-4 sm:p-6 border border-border/50 min-w-0 mb-8">
            <h3 className="text-display text-2xl font-medium mb-4">Tes 5 bonus offerts</h3>
            <ul className="space-y-3 text-body text-sm text-foreground/85">
              {[
                "Bonus 1 : La Matrice des 7 Déclencheurs Inconscients (valeur 97 €)",
                "Bonus 2 : Le Protocole « Lendemain de Craquage : Effacement de la Culpabilité » (valeur 77 €)",
                "Bonus 3 : Le Pack Terrain « Soirée Netflix Sans Grignotage » (valeur 97 €)",
                "Bonus 4 : Ton Bilan Initial de Profilage Neuro-Alimentaire (valeur 67 €)",
                "Bonus 5 : 2 séances live de questions-réponses avec une professionnelle, spécialiste du drainage lymphatique et praticienne de la méthode Lunaé (plus de 8 000 femmes accompagnées) (valeur 197 €)",
              ].map((bonus) => (
                <li key={bonus} className="flex items-start gap-3 min-w-0">
                  <Check className="w-4 h-4 text-primary mt-1 shrink-0" strokeWidth={2} />
                  <span className="min-w-0 break-words">{bonus}</span>
                </li>
              ))}
            </ul>
            <p className="text-body text-xs italic text-muted-foreground mt-3">
              Réservé aux 100 prochaines clientes
            </p>
          </div>

          <div className="bg-card rounded-2xl p-4 sm:p-6 md:p-8 border border-border/50 min-w-0">
            {isChristmasOfferActive() && (
              <div
                className="rounded-[14px] border px-3 py-3 sm:px-3.5 sm:py-3.5 mb-6 text-center"
                style={{ backgroundColor: "#fbf3e2", borderColor: "#e2c98f" }}
              >
                <p
                  className="text-body text-[11px] sm:text-xs uppercase tracking-[0.14em] font-bold leading-relaxed"
                  style={{ color: "#9a7533" }}
                >
                  🎁 Offre de Noël · Lunaé à deux
                </p>
                <p className="text-body text-sm leading-relaxed mt-1" style={{ color: "#5e5a55" }}>
                  Jusqu'au 24 décembre, tu reçois en plus{" "}
                  <strong className="font-bold" style={{ color: "#8c2433" }}>
                    un accès Lunaé complet à offrir
                  </strong>{" "}
                  à une proche.
                </p>
              </div>
            )}

            <div className="flex items-center justify-center gap-[14px] mb-6 min-w-0">
              <BadgeSatisfaiteRemboursee
                className="w-[120px] md:w-[140px] h-auto"
                style={badgeShadow}
              />
              <BadgeUniqueFrance
                className="w-[120px] md:w-[140px] h-auto"
                style={badgeShadow}
              />
            </div>

            <p className="text-body text-base text-muted-foreground mb-2">
              Valeur totale : <s>1&nbsp;589&nbsp;€</s>
            </p>

            <div className="flex items-baseline gap-3 mb-2 flex-wrap">
              <span
                className="text-display text-5xl sm:text-6xl md:text-7xl font-light leading-none tracking-tight"
                style={{ color: "#2d4a2a" }}
              >
                147&nbsp;€
              </span>
              <span className="text-body text-xl font-medium text-muted-foreground">
                — paiement unique
              </span>
            </div>

            <p className="text-body text-lg text-muted-foreground mb-5">
              ou 3 × 49&nbsp;€ sans frais
            </p>

            <p className="text-body text-sm text-muted-foreground mb-5 leading-relaxed">
              Pas d’abonnement, rien à résilier. Garantie « Fin du Yo-Yo » : tu suis tes 33 jours et rien n’a changé ? On te rembourse à 100 %.
            </p>

            <Button
              variant="hero"
              size="xl"
              asChild
              className="w-full mb-3 shadow-md shadow-primary/20 h-auto min-h-12 py-3 text-[15px] sm:text-base px-5 sm:px-6 whitespace-normal text-center leading-snug"
            >
              <a href={quizUrl("pricing")}>
                Faire mon diagnostic personnalisé
              </a>
            </Button>

            <Button variant="outline" size="lg" asChild className="w-full mb-3 rounded-full border-foreground/20 hover:bg-accent/40">
              <AppLink href="https://app.lunae-app.fr/checkout/gift">
                Offrir Lunaé
              </AppLink>
            </Button>
            <p className="text-body text-xs text-muted-foreground mb-3 text-center leading-relaxed">
              147 € en un seul paiement · 12 mois d'accès pour le bénéficiaire dès la première activation du lien individuel à usage unique, sans abonnement ni prélèvement automatique. Le paiement du cadeau ne donne pas accès à l'acheteur.
            </p>

            <p className="flex items-center justify-center gap-1.5 text-body text-xs text-muted-foreground">
              <Lock className="w-3 h-3 shrink-0" /> Paiement sécurisé
            </p>
            <p className="text-body text-xs text-muted-foreground mt-3 text-center leading-relaxed">
              Environ 4 minutes pour découvrir ton plan personnalisé, puis ton protocole de 33 jours.
            </p>
          </div>

          <p className="text-body text-xs text-muted-foreground mt-4 text-center md:text-left break-words">
            Tarif réservé aux premiers utilisateurs qui rejoignent le programme.
          </p>
        </div>
      </div>
    </motion.div>
  </section>
);

export default PricingSection;
