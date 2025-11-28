import { Card, CardContent } from "@/components/ui/card";
import appEco from "@/assets/app-eco.png";
import appListen from "@/assets/app-listen.png";
import appQuiz from "@/assets/app-quiz.png";
import appStudio from "@/assets/app-studio.png";

const apps = [
  {
    image: appEco,
    title: "App ECO:",
    description: "Gestione della classe, agenda e comunicazione docente-alunno",
  },
  {
    image: appListen,
    title: "App Listen:",
    description: "Registrazione e trascrizione delle lezioni",
  },
  {
    image: appQuiz,
    title: "App Quiz:",
    description: "Esercizi di autovalutazione e supporto vocale",
  },
  {
    image: appStudio,
    title: "App Studio:",
    description: "Libri digitali, mappe concettuali, sintesi",
  },
];

const AppsEcosystem = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Le app principali dell'ecosistema.
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {apps.map((app, index) => (
            <Card key={index} className="border-border/50 hover:border-accent transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6 space-y-4 text-center">
                <div className="w-20 h-20 mx-auto flex items-center justify-center">
                  <img src={app.image} alt={app.title} className="w-full h-full object-contain" />
                </div>
                <h3 className="font-bold text-lg">{app.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {app.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppsEcosystem;
