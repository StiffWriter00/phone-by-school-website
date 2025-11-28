import { AlertTriangle, Heart, Accessibility } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const problems = [
  {
    icon: AlertTriangle,
    title: "DRAMMA QUOTIDIANO NELLE NOSTRE SCUOLE:",
    description: "I Docenti smettono di vedere 25 studenti con tablet aperti credendo seguano la lezione, senza monitoraggio.",
  },
  {
    icon: Heart,
    title: "LA FRUSTRAZIONE DELLE FAMIGLIE:",
    description: 'Genitori vedono finalmente "2 ore di studio" concrete, non più figli che simulano mentre sono frammentati da notifiche continue.',
  },
  {
    icon: Accessibility,
    title: "GLI STUDENTI DSA/BES DIMENTICATI:",
    description: "Mezzo milione di studenti DSA/BES ricevono strumenti compensativi su dispositivi caotici. Aprono l'audiolibro, arrivano notifiche social: beneficio azzerato.",
  },
];

const ProblemsWeSolve = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            COSA RISOLVIAMO!
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {problems.map((problem, index) => (
              <Card key={index} className="border-border/50 hover:border-destructive/50 transition-all duration-300">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
                    <problem.icon className="w-6 h-6 text-destructive" />
                  </div>
                  <h3 className="font-bold text-lg">{problem.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {problem.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-16 p-8 bg-accent/5 rounded-2xl border border-accent/20">
            <p className="text-xl md:text-2xl leading-relaxed">
              <span className="font-bold">Con Archimede tutto cambia:</span> sintesi vocale perfetta, 
              mappe concettuali integrate, tempi personalizzati in un ecosistema dedicato. 
              <span className="font-semibold"> Niente distrazioni, solo supporto vero senza stigma.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemsWeSolve;
