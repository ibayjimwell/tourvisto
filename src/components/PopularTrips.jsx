import TripCard from "./TripCard";

const PopularTrips = ({ trips }) => {
  return (
    <section className="py-12 px-6 bg-background">
      <div className="container mx-auto">
        <h2 className="text-xl md:text-2xl font-bold text-foreground mb-6">
          Popular Trips
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularTrips;
