import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import TripGallery from "../components/TripGallery";
import TripItinerary from "../components/TripItinerary";
import TripWeatherInfo from "../components/TripWeatherInfo";
import PopularTrips from "../components/PopularTrips";
import Footer from "../components/Footer";
import data from "../data/data.json";

const TripTag = ({ tag, index }) => {
  const isOdd = index % 2 === 1;
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
      isOdd 
        ? "bg-tag-light-blue text-tag-light-blue-text" 
        : "bg-tag-light-coral text-tag-light-coral-text"
    }`}>
      {tag}
    </span>
  );
};

const TripDetails = () => {
  const { id } = useParams();
  const tripDetails = data.tripDetails;
  
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 px-6">
        <div className="container mx-auto max-w-4xl">
          {/* Back button and header */}
          <div className="flex items-start gap-8 mb-8">
            <Link 
              to="/"
              className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-muted-foreground hover:bg-muted transition-colors shrink-0"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Go back
            </Link>
            
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                {tripDetails.mainTitle}
              </h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                    <path d="M16 2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M8 2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M3 10H21" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  {tripDetails.duration}
                </span>
                <span className="flex items-center gap-1">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  {tripDetails.locations}
                </span>
              </div>
            </div>
          </div>
          
          {/* Gallery */}
          <TripGallery />
          
          {/* Tags and Rating */}
          <div className="flex items-center gap-3 mb-6 flex-wrap">
            {tripDetails.tags.map((tag, index) => (
              <TripTag key={tag} tag={tag} index={index} />
            ))}
            <div className="flex items-center gap-1 ml-auto">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg 
                  key={star} 
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill={star <= Math.floor(tripDetails.rating) ? "#FFC107" : "none"} 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="#FFC107" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ))}
              <span className="text-sm text-muted-foreground ml-2">
                {tripDetails.rating}/{tripDetails.maxRating}
              </span>
            </div>
          </div>
          
          {/* Trip Info */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-foreground">{tripDetails.tripName}</h2>
              <p className="text-muted-foreground">{tripDetails.subtitle}</p>
            </div>
            <span className="text-xl font-bold text-foreground">${tripDetails.price}</span>
          </div>
          
          {/* Description */}
          <div className="mb-8">
            <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
              {tripDetails.description}
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {tripDetails.additionalInfo}
            </p>
          </div>
          
          {/* Itinerary */}
          <TripItinerary itinerary={tripDetails.itinerary} />
          
          {/* Weather Info */}
          <div className="mt-8">
            <TripWeatherInfo 
              bestTimeToVisit={tripDetails.bestTimeToVisit}
              weatherInfo={tripDetails.weatherInfo}
            />
          </div>
          
          {/* Map placeholder */}
          <div className="mt-8 mb-8">
            <div className="w-full h-48 bg-muted rounded-xl flex items-center justify-center overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13189.466624609773!2d135.7608706!3d35.0116363!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6001089b8e9f7c9d%3A0x9a1a7c5b8b8b8b8b!2sKyoto%2C%20Japan!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-xl"
              ></iframe>
            </div>
          </div>
          
          {/* CTA Button */}
          <button className="w-full btn-primary py-4 text-center flex items-center justify-center gap-2 mb-8">
            Pay and join trip
            <span className="bg-white/20 px-2 py-0.5 rounded text-sm">${tripDetails.price}</span>
          </button>
        </div>
      </div>
      
      {/* Popular Trips */}
      <PopularTrips trips={data.popularTrips} />
      
      <Footer />
    </div>
  );
};

export default TripDetails;
