import type { ActionType, RideSession } from "../types";

type BusSceneProps = {
  session: RideSession;
  ambientEnabled: boolean;
  attentionPreview?: ActionType;
};

export function BusScene({ session, ambientEnabled, attentionPreview }: BusSceneProps) {
  return (
    <section className={`bus-scene${attentionPreview ? ` preview-${attentionPreview}` : ""}`} aria-label="Stylized night bus interior">
      <div key={session.currentStopIndex} className="stop-flicker" aria-hidden="true" />
      <div className="route-badge">88</div>
      <div className={ambientEnabled ? "music-meter active" : "music-meter"} aria-hidden="true">
        <small>door</small>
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
        <div className="skyline" />
        <div className="storefront-signs" />
        <div className="window-reflection" />
        <div className="interior-reflections" />
        <div className="glass-smudges" />
        <div className="condensation" />
        <div className="bright-drops" />
        <div className="bus-grime" />
        <div className="rain" />
        <div className="city-lights city-lights-a" />
        <div className="city-lights city-lights-b" />
        <div className="street-line" />
      </div>
      <div className="interior">
        <div className="wall-band" />
        <div className="hanging-strap" />
        <div className="pole pole-left" />
        <div className="pole pole-right" />
        <div className="seat-row">
          <span className="seat near-seat" />
          <span className="seat bag-seat" />
          <span className="seat occupied" />
          <span className="seat" />
        </div>
        <div className="floor-scuffs" />
        <div className="floor-glow" />
      </div>
      <div className="foreground-rail" />
      <div className="scene-caption">
        Stop {session.currentStopIndex + 1} / {session.moodTag} ride
      </div>
    </section>
  );
}
