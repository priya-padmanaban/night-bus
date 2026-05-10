import type { Observation } from "../types";

type TextPanelProps = {
  observation: Observation;
  latestDiscovery?: string;
  activeStoryline?: string;
  actionsUntilStop: number;
  currentStopName: string;
};

export function TextPanel({
  observation,
  latestDiscovery,
  activeStoryline,
  actionsUntilStop,
  currentStopName,
}: TextPanelProps) {
  const stopRhythm =
    actionsUntilStop === 1 ? "1 glance until next stop" : `${actionsUntilStop} glances until next stop`;

  return (
    <section className="text-panel" aria-live="polite">
      <div className="text-panel-header">
        <span>{observation.kind === "transition" ? "Doors opening" : "Observation log"}</span>
        <span>02:17 / {currentStopName}</span>
        <span>{stopRhythm}</span>
      </div>
      <p key={observation.text} className="observation-text">
        {observation.text}
      </p>
      {latestDiscovery ? <div className="discovery-toast">New fragment: {latestDiscovery}</div> : null}
      {!latestDiscovery && activeStoryline ? <div className="storyline-toast">{activeStoryline}</div> : null}
    </section>
  );
}
