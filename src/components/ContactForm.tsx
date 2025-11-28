import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("seguirvi");
  const [rating, setRating] = useState([5]);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast({
      title: "Grazie per il tuo interesse!",
      description: "Ti contatteremo presto.",
    });
    
    // Reset form
    setName("");
    setEmail("");
    setInterest("seguirvi");
    setRating([5]);
  };

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            DIVENTA UN SOSTENITORE
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-8 bg-card p-8 rounded-2xl border border-border shadow-lg">
            <div className="space-y-2">
              <Label htmlFor="name">Il Tuo Nome</Label>
              <Input
                id="name"
                type="text"
                placeholder="Inserisci il tuo nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="h-12"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">La tua Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Inserisci la tua email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12"
              />
            </div>
            
            <div className="space-y-4">
              <Label>Credo in Archimede, voglio:</Label>
              <RadioGroup value={interest} onValueChange={setInterest}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="seguirvi" id="seguirvi" />
                  <Label htmlFor="seguirvi" className="cursor-pointer font-normal">
                    Seguirvi
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="donatore" id="donatore" />
                  <Label htmlFor="donatore" className="cursor-pointer font-normal">
                    Donatore
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="investire" id="investire" />
                  <Label htmlFor="investire" className="cursor-pointer font-normal">
                    Investire
                  </Label>
                </div>
              </RadioGroup>
            </div>
            
            <div className="space-y-4">
              <Label>Quante stelle merita Archimede?</Label>
              <div className="flex items-center gap-4">
                <Slider
                  value={rating}
                  onValueChange={setRating}
                  max={10}
                  min={0}
                  step={1}
                  className="flex-1"
                />
                <span className="text-2xl font-bold w-12 text-center">{rating[0]}</span>
              </div>
            </div>
            
            <Button type="submit" size="lg" className="w-full h-12 text-lg">
              Inizia
            </Button>
            
            <p className="text-sm text-muted-foreground text-center">
              Non condivideremo il tuo nome. Non inviare mai password.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
