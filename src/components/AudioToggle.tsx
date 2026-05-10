import { Headphones, Volume2, VolumeX } from "lucide-react";

type AudioToggleProps = {
  enabled: boolean;
  melodySpeed: number;
  volume: number;
  onMelodySpeedChange: (speed: number) => void;
  onToggle: () => void;
  onVolumeChange: (volume: number) => void;
};

export function AudioToggle({
  enabled,
  melodySpeed,
  volume,
  onMelodySpeedChange,
  onToggle,
  onVolumeChange,
}: AudioToggleProps) {
  const Icon = enabled ? Volume2 : VolumeX;

  return (
    <div className="audio-control">
      <button type="button" className="audio-toggle" onClick={onToggle} aria-pressed={enabled}>
        <Icon aria-hidden="true" size={16} />
        <span>ambient: {enabled ? "on" : "off"}</span>
      </button>
      <label className="volume-control">
        <span>engine hum</span>
        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onInput={(event) => onVolumeChange(Number(event.currentTarget.value))}
          onChange={(event) => onVolumeChange(Number(event.currentTarget.value))}
          aria-label="Ambient volume"
        />
        <strong>{volume}</strong>
      </label>
      <label className="volume-control speed-control">
        <Headphones aria-hidden="true" size={13} />
        <span>piano line</span>
        <input
          type="range"
          min="55"
          max="180"
          value={melodySpeed}
          onInput={(event) => onMelodySpeedChange(Number(event.currentTarget.value))}
          onChange={(event) => onMelodySpeedChange(Number(event.currentTarget.value))}
          aria-label="Melody speed"
        />
        <strong>{melodySpeed}%</strong>
      </label>
    </div>
  );
}
