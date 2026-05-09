import { discoveries } from "../data/discoveries";
import type { SavedProgress } from "../types";

type DiscoveryPanelProps = {
  open: boolean;
  progress: SavedProgress;
  onClose: () => void;
  onReset: () => void;
};

export function DiscoveryPanel({ open, progress, onClose, onReset }: DiscoveryPanelProps) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="discovery-panel" role="dialog" aria-modal="true" aria-labelledby="discoveries-title">
        <header>
          <div>
            <span className="eyebrow">Local fragments</span>
            <h2 id="discoveries-title">Discoveries</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close discoveries">
            ×
          </button>
        </header>
        <div className="discovery-list">
          {discoveries.map((discovery) => {
            const found = progress.discoveredIds.includes(discovery.id);
            return (
              <article key={discovery.id} className={found ? "discovery-card found" : "discovery-card"}>
                <span>{found ? discovery.category : "unknown"}</span>
                <h3>{found ? discovery.title : "Undiscovered fragment"}</h3>
                <p>{found ? discovery.description : "Ride a little longer. Notice a little closer."}</p>
                {found && progress.firstDiscoveredAt[discovery.id] ? (
                  <time dateTime={progress.firstDiscoveredAt[discovery.id]}>
                    Found {new Date(progress.firstDiscoveredAt[discovery.id]).toLocaleDateString()}
                  </time>
                ) : null}
              </article>
            );
          })}
        </div>
        <footer>
          <button type="button" className="text-button danger" onClick={onReset}>
            Reset progress
          </button>
        </footer>
      </section>
    </div>
  );
}
