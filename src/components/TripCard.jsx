import { Link } from "react-router-dom";

import mountainsImg from "../assets/mountains-illustration.jpg";
import sunsetImg from "../assets/sunset-illustration.jpg";
import beachImg from "../assets/beach-illustration.jpg";
import snowMountainsImg from "../assets/snow-mountains.jpg";
import purpleForestImg from "../assets/purple-forest.jpg";
import desertSunsetImg from "../assets/desert-sunset.jpg";
import templeImg from "../assets/temple-illustration.jpg";
import savannaImg from "../assets/savanna-sunset.jpg";
import tropicalIslandImg from "../assets/tropical-island.jpg";
import northernLightsImg from "../assets/northern-lights.jpg";
import egyptPyramidsImg from "../assets/egypt-pyramids.jpg";
import swissAlpsImg from "../assets/swiss-alps.jpg";
import rainforestImg from "../assets/rainforest.jpg";
import mediterraneanImg from "../assets/mediterranean.jpg";

const imageMap = {
  "mountains-illustration": mountainsImg,
  "sunset-illustration": sunsetImg,
  "beach-illustration": beachImg,
  "snow-mountains": snowMountainsImg,
  "purple-forest": purpleForestImg,
  "desert-sunset": desertSunsetImg,
  "temple-illustration": templeImg,
  "savanna-sunset": savannaImg,
  "tropical-island": tropicalIslandImg,
  "northern-lights": northernLightsImg,
  "egypt-pyramids": egyptPyramidsImg,
  "swiss-alps": swissAlpsImg,
  "rainforest": rainforestImg,
  "mediterranean": mediterraneanImg,
};

const TripTag = ({ tag, index }) => {
  const isOdd = index % 2 === 1;
  return (
    <span className={isOdd ? "tag-blue" : "tag-coral"}>
      {tag}
    </span>
  );
};

const TripCard = ({ trip }) => {
  const imageSrc = imageMap[trip.image] || mountainsImg;
  
  return (
    <Link 
      to={`/trip/${trip.id}`}
      className="bg-card rounded-2xl overflow-hidden card-shadow hover:shadow-lg transition-shadow duration-300"
    >
      <div className="relative h-40 overflow-hidden">
        <img 
          src={imageSrc} 
          alt={trip.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3">
          <span className="price-badge">${trip.price}</span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-foreground mb-1">{trip.title}</h3>
        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2"/>
          </svg>
          <span>{trip.location}</span>
        </div>
        
        <div className="flex gap-2 flex-wrap">
          {trip.tags.map((tag, index) => (
            <TripTag key={tag} tag={tag} index={index} />
          ))}
        </div>
      </div>
    </Link>
  );
};

export default TripCard;
