import { Link } from "react-router-dom";

import barcelonaImg from "../assets/barcelona.jpg";
import australiaImg from "../assets/australia.jpg";
import londonImg from "../assets/london.jpg";
import japanImg from "../assets/japan.jpg";
import santoriniImg from "../assets/santorini.jpg";
import peruImg from "../assets/peru.jpg";
import dubaiImg from "../assets/dubai.jpg";
import baliImg from "../assets/bali.jpg";

const imageMap = {
  barcelona: barcelonaImg,
  australia: australiaImg,
  australia2: australiaImg,
  london: londonImg,
  japan: japanImg,
  japan2: japanImg,
  santorini: santoriniImg,
  peru: peruImg,
  dubai: dubaiImg,
  bali: baliImg,
};

const DestinationCard = ({ destination, className = "" }) => {
  const imageSrc = imageMap[destination.image] || barcelonaImg;
  
  return (
    <Link 
      to={`/trip/${destination.id}`}
      className={`relative rounded-2xl overflow-hidden group cursor-pointer ${className}`}
    >
      <img 
        src={imageSrc} 
        alt={destination.title}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
      
      <div className="absolute top-3 left-3">
        <span className="rating-badge">{destination.rating}</span>
      </div>
      
      <div className="absolute bottom-4 left-4 text-white">
        <h3 className="font-semibold text-lg">{destination.title}</h3>
        <div className="flex items-center gap-1 text-sm opacity-90">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>{destination.activities} Activities</span>
        </div>
      </div>
    </Link>
  );
};

const FeaturedDestinations = ({ destinations }) => {
  return (
    <section className="py-16 px-6">
      <div className="container mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          Featured Travel Destinations
        </h2>
        <p className="text-muted-foreground mb-8">
          Check out some of the best places you can visit around the world.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {/* Barcelona - Large card spanning 2 rows */}
          <DestinationCard 
            destination={destinations[0]} 
            className="md:row-span-2 md:col-span-1"
          />
          
          {/* Australia - Top middle */}
          <DestinationCard 
            destination={destinations[1]} 
            className="md:col-start-2"
          />
          
          {/* London - Bottom left corner of middle section */}
          <DestinationCard 
            destination={destinations[2]} 
            className="md:col-start-2 md:row-start-2"
          />
          
          {/* Santorini - Spanning 2 rows in middle */}
          <DestinationCard 
            destination={destinations[3]} 
            className="md:col-start-3 md:row-span-2"
          />
          
          {/* Japan - Right top */}
          <DestinationCard 
            destination={destinations[4]} 
            className="md:col-start-4 md:row-start-1"
          />
          
          {/* Peru - Right bottom */}
          <DestinationCard 
            destination={destinations[5]} 
            className="md:col-start-4 md:row-start-2"
          />
        </div>

        {/* Second row of destinations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 auto-rows-[220px]">
          <DestinationCard 
            destination={destinations[6]} 
            className=""
          />
          <DestinationCard 
            destination={destinations[7]} 
            className="md:col-span-2"
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinations;
