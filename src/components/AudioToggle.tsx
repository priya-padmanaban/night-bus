import { Volume2, VolumeX } from "lucide-react";

type AudioToggleProps = {
  enabled: boolean;
  onToggle: () => void;
};

export function AudioToggle({ enabled, onToggle }: AudioToggleProps) {
  const Icon = enabled ? Volume2 : VolumeX;

  return (
    <button type="button" className="audio-toggle" onClick={onToggle} aria-pressed={enabled}>
      <Icon aria-hidden="true" size={18} />
      <span>{enabled ? "Ambient on" : "Ambient off"}</span>
    </button>
  );
}
