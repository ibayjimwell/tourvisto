import heroBg from "../assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[500px] md:min-h-[600px] w-full overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-6 pt-32 pb-16">
        <div className="max-w-md">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-4">
            <span className="italic">Plan Your</span>
            <br />
            <span className="italic">Trip with Ease</span>
          </h1>
          <p className="text-muted-foreground mb-8 text-sm md:text-base">
            Customize your travel itinerary in minutes—pick your destination, set your preferences, and explore with confidence.
          </p>
          <button className="btn-primary">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
