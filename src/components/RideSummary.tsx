type RideSummaryProps = {
  routeName: string;
  observations: number;
  newDiscoveries: number;
  endingLine: string;
  completedRides: number;
  onRideAgain: () => void;
};

export function RideSummary({
  routeName,
  observations,
  newDiscoveries,
  endingLine,
  completedRides,
  onRideAgain,
}: RideSummaryProps) {
  return (
    <section className="ride-summary">
      <span className="eyebrow">End of line</span>
      <h2>{routeName}</h2>
      <p>
        You noticed {observations} things and found {newDiscoveries} new{" "}
        {newDiscoveries === 1 ? "fragment" : "fragments"}.
      </p>
      <p>{endingLine}</p>
      <div className="summary-stats">
        <span>Completed rides</span>
        <strong>{completedRides}</strong>
      </div>
      <button type="button" onClick={onRideAgain}>
        Ride again
      </button>
    </section>
  );
}
