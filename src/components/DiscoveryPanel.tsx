import { discoveries, getStorylineTitle, storylines } from "../data/content";
import type { RideSession, SavedProgress } from "../types";

type DiscoveryPanelProps = {
  open: boolean;
  progress: SavedProgress;
  session: RideSession;
  onClose: () => void;
  onReset: () => void;
};

export function DiscoveryPanel({ open, progress, session, onClose, onReset }: DiscoveryPanelProps) {
  if (!open) return null;

  const foundCount = discoveries.filter((discovery) => progress.discoveredIds.includes(discovery.id)).length;
  const sortedDiscoveries = [...discoveries].sort((a, b) => {
    const aFound = progress.discoveredIds.includes(a.id);
    const bFound = progress.discoveredIds.includes(b.id);
    if (aFound !== bFound) return aFound ? -1 : 1;
    return a.title.localeCompare(b.title);
  });
  const sortedStorylines = [...storylines].sort((a, b) => {
    const aActive =
      (session.storylineStages[a.id] ?? 0) > 0 || a.triggerDiscoveryIds.some((id) => progress.discoveredIds.includes(id));
    const bActive =
      (session.storylineStages[b.id] ?? 0) > 0 || b.triggerDiscoveryIds.some((id) => progress.discoveredIds.includes(id));
    if (aActive !== bActive) return aActive ? -1 : 1;
    return a.title.localeCompare(b.title);
  });

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="discovery-panel" role="dialog" aria-modal="true" aria-labelledby="discoveries-title">
        <header>
          <div>
            <span className="eyebrow">Local fragments</span>
            <h2 id="discoveries-title">Discoveries</h2>
            <p>
              {foundCount} of {discoveries.length} fragments found
            </p>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close discoveries">
            X
          </button>
        </header>

        <div className="fragments-scroll">
          <section className="fragment-section" aria-labelledby="threads-title">
            <div className="fragment-section-heading">
              <h3 id="threads-title">Story threads</h3>
              <span>{storylines.length} possible</span>
            </div>
            <div className="storyline-strip" aria-label="Storylines">
              {sortedStorylines.map((storyline) => {
                const savedTrigger = storyline.triggerDiscoveryIds.some((id) => progress.discoveredIds.includes(id));
                const currentStage = session.storylineStages[storyline.id] ?? 0;
                const stage = currentStage || (savedTrigger ? 1 : 0);
                const active = stage > 0;
                const stageDescription = active
                  ? storyline.stages[Math.max(0, stage - 1)]?.description ?? storyline.shortDescription
                  : storyline.shortDescription;

                return (
                  <article key={storyline.id} className={active ? "storyline-card active" : "storyline-card"}>
                    <span>{active ? `Stage ${stage} of ${storyline.stages.length}` : "Dormant thread"}</span>
                    <h4>{storyline.title}</h4>
                    <p>{stageDescription}</p>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="fragment-section" aria-labelledby="fragments-title">
            <div className="fragment-section-heading">
              <h3 id="fragments-title">Fragments</h3>
              <span>{foundCount} found</span>
            </div>
            <div className="discovery-list">
              {sortedDiscoveries.map((discovery) => {
                const found = progress.discoveredIds.includes(discovery.id);
                const storylineLabel = discovery.storylineId ? getStorylineTitle(discovery.storylineId) : undefined;
                return (
                  <article key={discovery.id} className={found ? "discovery-card found" : "discovery-card locked"}>
                    <span>{found ? discovery.category : "locked"}</span>
                    <h4>{found ? discovery.title : "Undiscovered fragment"}</h4>
                    <p>{found ? discovery.description : "Ride a little longer. Notice a little closer."}</p>
                    {found && storylineLabel ? <small>{storylineLabel}</small> : null}
                    {found && progress.firstDiscoveredAt[discovery.id] ? (
                      <time dateTime={progress.firstDiscoveredAt[discovery.id]}>
                        Found {new Date(progress.firstDiscoveredAt[discovery.id]).toLocaleDateString()}
                      </time>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </section>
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
