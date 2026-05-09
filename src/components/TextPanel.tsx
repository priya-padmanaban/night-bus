import type { Observation } from "../types";

type TextPanelProps = {
  observation: Observation;
  latestDiscovery?: string;
  actionsUntilStop: number;
};

export function TextPanel({ observation, latestDiscovery, actionsUntilStop }: TextPanelProps) {
  const stopRhythm =
    actionsUntilStop === 1 ? "1 glance until next stop" : `${actionsUntilStop} glances until next stop`;

  return (
    <section className="text-panel" aria-live="polite">
      <div className="text-panel-header">
        <span>{observation.kind === "transition" ? "Doors opening" : "Observation log"}</span>
        <span>{stopRhythm}</span>
      </div>
      <p key={observation.text} className="observation-text">
        {observation.text}
      </p>
      {latestDiscovery ? <div className="discovery-toast">New fragment: {latestDiscovery}</div> : null}
    </section>
  );
}
