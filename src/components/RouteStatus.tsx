import { routes } from "../data/routes";
import type { RideSession } from "../types";

type RouteStatusProps = {
  session: RideSession;
  observations: number;
  actionsUntilStop: number;
};

export function RouteStatus({ session, observations, actionsUntilStop }: RouteStatusProps) {
  const route = routes.find((item) => item.id === session.routeId) ?? routes[0];
  const stop = route.stops[session.currentStopIndex] ?? route.stops[route.stops.length - 1];
  const nextStop = route.stops[Math.min(session.currentStopIndex + 1, route.stops.length - 1)];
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
        <span>Next stop</span>
        <strong>{session.isComplete ? "End of line" : nextStop.name}</strong>
        <span>Until doors open</span>
        <strong>{session.isComplete ? "0" : actionsUntilStop}</strong>
        <span>Observations</span>
        <strong>{observations}</strong>
      </div>
      <div className="progress-track" aria-label={`Stop ${session.currentStopIndex + 1} of ${route.stops.length}`}>
        <span style={{ width: `${progress}%` }} />
      </div>
      <ol className="stop-timeline" aria-label="Route stops">
        {route.stops.map((item, index) => (
          <li
            key={item.id}
            className={
              index < session.currentStopIndex
                ? "passed"
                : index === session.currentStopIndex
                  ? "current"
                  : undefined
            }
          >
            <span aria-hidden="true" />
            <p>{item.name}</p>
          </li>
        ))}
      </ol>
    </aside>
  );
}
