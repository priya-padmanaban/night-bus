import { routes } from "../data/routes";
import type { ActionType, RideSession } from "../types";

type RouteStatusProps = {
  attentionPreview?: ActionType;
  session: RideSession;
  observations: number;
  actionsUntilStop: number;
};

export function RouteStatus({ attentionPreview, session, observations, actionsUntilStop }: RouteStatusProps) {
  const route = routes.find((item) => item.id === session.routeId) ?? routes[0];
  const stop = route.stops[session.currentStopIndex] ?? route.stops[route.stops.length - 1];
  const nextStop = route.stops[Math.min(session.currentStopIndex + 1, route.stops.length - 1)];
  const progress = ((session.currentStopIndex + 1) / route.stops.length) * 100;

  return (
    <aside className={`route-status${attentionPreview ? ` preview-${attentionPreview}` : ""}`} aria-label="Route status">
      <div>
        <span className="eyebrow">Now riding</span>
        <h1>
          <span className="route-pill">88</span>
          {route.name.replace("Route 88 - ", "")}
        </h1>
        <p>{route.description}</p>
      </div>
      <div className="route-meta" aria-label="Service details">
        <span>02:17 a.m.</span>
        <span>eastbound</span>
        <span>light rain</span>
      </div>
      <div className="status-grid">
        <span>Current stop</span>
        <strong>{stop.name}</strong>
        <span>Next stop</span>
        <strong>{session.isComplete ? "End of line" : nextStop.name}</strong>
        <span>Glances until doors</span>
        <strong>{session.isComplete ? "0" : actionsUntilStop}</strong>
        <span>Noticed</span>
        <strong>{observations}</strong>
      </div>
      <div className="progress-ticket" aria-label={`Ride record: stop ${session.currentStopIndex + 1} of ${route.stops.length}`}>
        <span>ride record</span>
        <div className="progress-track">
          <span style={{ width: `${progress}%` }} />
        </div>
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
