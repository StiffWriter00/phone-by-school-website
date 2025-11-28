import archimedeFront from "@/assets/archimede-front.png";

const ProductIntro = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          <div className="flex justify-center order-2 lg:order-1">
            <img 
              src={archimedeFront} 
              alt="Archimede - Vista frontale" 
              className="w-full max-w-md object-contain drop-shadow-2xl"
            />
          </div>
          
          <div className="space-y-6 order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-bold">
              Lui è Archimede...
            </h2>
            
            <div className="space-y-4 text-lg md:text-xl leading-relaxed">
              <p>
                Il primo dispositivo che elimina le distrazioni digitali: 
                <span className="font-semibold"> solo studio, niente social o giochi.</span>
              </p>
              
              <p>
                Un mondo a parte. Un nuovo ecosistema per i nostri figli 
                focalizzato per il vero apprendimento, con un supporto concreto.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductIntro;
