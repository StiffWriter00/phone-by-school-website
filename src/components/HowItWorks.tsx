import { QrCode, Users, FileText, BarChart3 } from "lucide-react";

const steps = [
  {
    icon: QrCode,
    text: "Il docente con il suo Archimede crea la classe virtuale con un QR code.",
  },
  {
    icon: Users,
    text: "Gli studenti scansionano ed entrano automaticamente.",
  },
  {
    icon: FileText,
    text: "L'insegnante assegna compiti, materiali e scadenze che arrivano direttamente sui loro dispositivi.",
  },
  {
    icon: BarChart3,
    text: "L'insegnante ha la possibilità di vedere le metriche di chi studia davvero, chi è in difficoltà, quanto tempo impiegano e molto altro...",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            COME FUNZIONA NELLA SCUOLA?
          </h2>
          
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className="flex gap-6 items-start p-6 rounded-2xl hover:bg-muted/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <step.icon className="w-6 h-6 text-accent" />
                </div>
                <p className="text-lg md:text-xl leading-relaxed pt-2">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
