import studentsClassroom from "@/assets/students-classroom.jpg";

const ProblemSection = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8 mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-muted-foreground">
            forse non lo sai, ma...
          </h2>
          
          <div className="space-y-6">
            <p className="text-xl md:text-2xl leading-relaxed">
              Oggi in migliaia di classi italiane, un docente spiega con passione 
              mentre venticinque studenti fissano tablet e smartphone.
            </p>
            
            <p className="text-xl md:text-2xl leading-relaxed font-medium">
              La maggioranza ha aperto Instagram, WhatsApp o giochi.
            </p>
            
            <p className="text-2xl md:text-3xl font-bold mt-8">
              L'insegnante non può saperlo.
            </p>
          </div>
        </div>
        
        <div className="flex justify-center mt-12">
          <img 
            src={studentsClassroom} 
            alt="Studenti distratti dagli smartphone in classe" 
            className="w-full max-w-3xl rounded-2xl shadow-2xl object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
