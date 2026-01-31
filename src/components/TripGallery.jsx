import japanBeachImg from "../assets/japan-beach.jpg";
import japanTropicalImg from "../assets/japan-tropical.jpg";
import japanMountainImg from "../assets/japan-mountain.jpg";

const TripGallery = () => {
  return (
    <div className="grid grid-cols-2 gap-3 mb-6">
      <div className="col-span-1 row-span-2">
        <img 
          src={japanBeachImg} 
          alt="Trip gallery"
          className="w-full h-full object-cover rounded-xl"
        />
      </div>
      <div className="col-span-1">
        <img 
          src={japanTropicalImg} 
          alt="Trip gallery"
          className="w-full h-32 object-cover rounded-xl"
        />
      </div>
      <div className="col-span-1">
        <img 
          src={japanMountainImg} 
          alt="Trip gallery"
          className="w-full h-32 object-cover rounded-xl"
        />
      </div>
    </div>
  );
};

export default TripGallery;
