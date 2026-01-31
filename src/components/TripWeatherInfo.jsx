const TripWeatherInfo = ({ bestTimeToVisit, weatherInfo }) => {
  return (
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold text-foreground mb-3">Best Time to Visit:</h4>
        <ul className="space-y-2">
          {bestTimeToVisit.map((season) => (
            <li key={season.season} className="text-muted-foreground text-sm flex items-start gap-2">
              <span>{season.emoji}</span>
              <span>
                <strong>{season.season} ({season.period}):</strong> {season.description}
              </span>
            </li>
          ))}
        </ul>
      </div>
      
      <div>
        <h4 className="font-semibold text-foreground mb-3">Weather Info:</h4>
        <ul className="space-y-1">
          {weatherInfo.map((info, index) => (
            <li key={index} className="text-muted-foreground text-sm flex items-start gap-2">
              <span>•</span>
              <span>{info}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TripWeatherInfo;
