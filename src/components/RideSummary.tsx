type RideSummaryProps = {
  routeName: string;
  observations: number;
  newDiscoveries: number;
  endingTitle: string;
  endingLine: string;
  completedRides: number;
  onRideAgain: () => void;
};

export function RideSummary({
  routeName,
  observations,
  newDiscoveries,
  endingTitle,
  endingLine,
  completedRides,
  onRideAgain,
}: RideSummaryProps) {
  return (
    <section className="ride-summary">
      <span className="eyebrow">End of line</span>
      <h2>{endingTitle}</h2>
      <p>
        You rode {routeName}, noticed {observations} things, and found {newDiscoveries} new{" "}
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
