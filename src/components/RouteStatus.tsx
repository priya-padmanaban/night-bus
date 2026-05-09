import { routes } from "../data/routes";
import type { RideSession } from "../types";

type RouteStatusProps = {
  session: RideSession;
  observations: number;
};

export function RouteStatus({ session, observations }: RouteStatusProps) {
  const route = routes.find((item) => item.id === session.routeId) ?? routes[0];
  const stop = route.stops[session.currentStopIndex] ?? route.stops[route.stops.length - 1];
  const progress = ((session.currentStopIndex + 1) / route.stops.length) * 100;

  return (
    <aside className="route-status" aria-label="Route status">
      <div>
        <span className="eyebrow">Now riding</span>
        <h1>{route.name}</h1>
        <p>{route.description}</p>
      </div>
      <div className="status-grid">
        <span>Current stop</span>
        <strong>{stop.name}</strong>
        <span>Observations</span>
        <strong>{observations}</strong>
      </div>
      <div className="progress-track" aria-label={`Stop ${session.currentStopIndex + 1} of ${route.stops.length}`}>
        <span style={{ width: `${progress}%` }} />
      </div>
    </aside>
  );
}
