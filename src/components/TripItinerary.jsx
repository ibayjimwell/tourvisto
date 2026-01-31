const TripItinerary = ({ itinerary }) => {
  return (
    <div className="space-y-6">
      {itinerary.map((day) => (
        <div key={day.day}>
          <h4 className="font-semibold text-foreground mb-2">
            Day {day.day}: {day.title}
          </h4>
          <ul className="space-y-1">
            {day.activities.map((activity, index) => (
              <li key={index} className="text-muted-foreground text-sm flex items-start gap-2">
                <span className="text-muted-foreground mt-1">•</span>
                <span>{activity}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default TripItinerary;
