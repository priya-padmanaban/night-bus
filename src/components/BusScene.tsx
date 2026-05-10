import type { RideSession } from "../types";

type BusSceneProps = {
  session: RideSession;
  ambientEnabled: boolean;
};

export function BusScene({ session, ambientEnabled }: BusSceneProps) {
  return (
    <section className="bus-scene" aria-label="Stylized night bus interior">
      <div className="route-badge">88</div>
      <div className={ambientEnabled ? "music-meter active" : "music-meter"} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="bus-ceiling">
        <span />
        <span />
        <span />
      </div>
      <div className="window">
        <div className="window-reflection" />
        <div className="rain" />
        <div className="city-lights city-lights-a" />
        <div className="city-lights city-lights-b" />
        <div className="street-line" />
      </div>
      <div className="interior">
        <div className="pole pole-left" />
        <div className="pole pole-right" />
        <div className="seat-row">
          <span className="seat" />
          <span className="seat bag-seat" />
          <span className="seat occupied" />
          <span className="seat" />
        </div>
        <div className="floor-glow" />
      </div>
      <div className="scene-caption">
        Stop {session.currentStopIndex + 1} / {session.moodTag} ride
      </div>
    </section>
  );
}
