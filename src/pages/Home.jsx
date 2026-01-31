import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedDestinations from "../components/FeaturedDestinations";
import HandpickedTrips from "../components/HandpickedTrips";
import Footer from "../components/Footer";
import data from "../data/data.json";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <FeaturedDestinations destinations={data.featuredDestinations} />
      <HandpickedTrips trips={data.handpickedTrips} />
      <Footer />
    </div>
  );
};

export default Home;
