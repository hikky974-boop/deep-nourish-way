import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { quizUrl } from "@/lib/links";

// Rappel du bouton vers le test, entre deux sections.
const CtaBand = ({ source, text }: { source: string; text: string }) => (
  <section className="px-6 py-10 md:py-12 bg-background">
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="max-w-xl mx-auto text-center"
    >
      <p className="text-display text-2xl md:text-3xl font-light mb-6 leading-snug">{text}</p>
      <Button variant="hero" size="lg" asChild className="w-full sm:w-auto h-auto min-h-12 py-3 px-5 sm:px-10 text-[15px] sm:text-base whitespace-normal text-center leading-snug">
        <a href={quizUrl(source)}>Faire mon diagnostic personnalisé</a>
      </Button>
      <p className="text-body text-xs text-muted-foreground mt-3">
        Environ 4 minutes · bilan personnalisé · protocole de 33 jours proposé ensuite
      </p>
    </motion.div>
  </section>
);

export default CtaBand;
