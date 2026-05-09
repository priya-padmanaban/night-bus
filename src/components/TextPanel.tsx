import type { Observation } from "../types";

type TextPanelProps = {
  observation: Observation;
  latestDiscovery?: string;
};

export function TextPanel({ observation, latestDiscovery }: TextPanelProps) {
  return (
    <section className="text-panel" aria-live="polite">
      <p key={observation.text} className="observation-text">
        {observation.text}
      </p>
      {latestDiscovery ? <div className="discovery-toast">New fragment: {latestDiscovery}</div> : null}
    </section>
  );
}
