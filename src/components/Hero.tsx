import archimedeDevice from "@/assets/archimede-device.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/20" />
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left space-y-6 animate-fade-up">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Phone by School
            </h1>
            <p className="text-2xl md:text-3xl lg:text-4xl text-muted-foreground font-light">
              Zero distrazioni,<br />Massimo apprendimento.
            </p>
          </div>
          
          <div className="flex justify-center lg:justify-end animate-fade-in">
            <img 
              src={archimedeDevice} 
              alt="Archimede - Phone by School" 
              className="w-full max-w-md lg:max-w-lg object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
