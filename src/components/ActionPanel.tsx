import { Ear, Footprints, MapPinned, Signpost, UsersRound, Wind } from "lucide-react";
import type { ActionType } from "../types";

const actions: Array<{ type: ActionType; label: string; Icon: typeof Wind }> = [
  { type: "window", label: "Look out the window", Icon: Wind },
  { type: "passengers", label: "Watch the passengers", Icon: UsersRound },
  { type: "signs", label: "Read the bus signs", Icon: Signpost },
  { type: "floor", label: "Look at the floor", Icon: Footprints },
  { type: "listen", label: "Listen closely", Icon: Ear },
  { type: "nextStop", label: "Check the next stop", Icon: MapPinned },
];

type ActionPanelProps = {
  disabled: boolean;
  onPreview?: (action?: ActionType) => void;
  onSelect: (action: ActionType) => void;
};

export function ActionPanel({ disabled, onPreview, onSelect }: ActionPanelProps) {
  return (
    <section className="action-shell">
      <span className="action-label">Where your attention goes</span>
      <nav className="action-panel" aria-label="Ride actions">
        {actions.map(({ type, label, Icon }) => (
          <button
            key={type}
            type="button"
            data-action={type}
            disabled={disabled}
            onBlur={() => onPreview?.(undefined)}
            onClick={() => onSelect(type)}
            onFocus={() => onPreview?.(type)}
            onMouseEnter={() => onPreview?.(type)}
            onMouseLeave={() => onPreview?.(undefined)}
          >
            <Icon aria-hidden="true" size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </section>
  );
}
