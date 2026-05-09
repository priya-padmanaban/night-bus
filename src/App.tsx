import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen } from "lucide-react";
import { ActionPanel } from "./components/ActionPanel";
import { AudioToggle } from "./components/AudioToggle";
import { BusScene } from "./components/BusScene";
import { DiscoveryPanel } from "./components/DiscoveryPanel";
import { RideSummary } from "./components/RideSummary";
import { RouteStatus } from "./components/RouteStatus";
import { TextPanel } from "./components/TextPanel";
import { discoveries } from "./data/discoveries";
import { endingLines, routes } from "./data/routes";
import { createRideSession } from "./state/rideReducer";
import { resetProgress, saveProgress, loadProgress, defaultProgress } from "./state/storage";
import { selectSnippet, weightedRandom } from "./state/selectors";
import type { ActionType, Observation, RideSession, SavedProgress } from "./types";

const ACTIONS_PER_STOP = 3;

function getTransition(session: RideSession, nextStopIndex: number): string {
  const route = routes.find((item) => item.id === session.routeId) ?? routes[0];
  const stop = route.stops[nextStopIndex] ?? route.stops[route.stops.length - 1];
  return weightedRandom(stop.transitionText.map((text) => ({ text }))).text;
}

function markDiscovery(progress: SavedProgress, discoveryId: string): { progress: SavedProgress; isNew: boolean } {
  if (progress.discoveredIds.includes(discoveryId)) {
    return { progress, isNew: false };
  }

  return {
    isNew: true,
    progress: {
      ...progress,
      discoveredIds: [...progress.discoveredIds, discoveryId],
      firstDiscoveredAt: {
        ...progress.firstDiscoveredAt,
        [discoveryId]: new Date().toISOString(),
      },
    },
  };
}

function createAmbientEngine() {
  const AudioContextCtor = window.AudioContext ?? window.webkitAudioContext;
  if (!AudioContextCtor) return null;

  const context = new AudioContextCtor();
  const master = context.createGain();
  master.gain.value = 0.025;
  master.connect(context.destination);

  const lowOsc = context.createOscillator();
  const lowGain = context.createGain();
  lowOsc.type = "sine";
  lowOsc.frequency.value = 58;
  lowGain.gain.value = 0.5;
  lowOsc.connect(lowGain);
  lowGain.connect(master);

  const tremolo = context.createOscillator();
  const tremoloGain = context.createGain();
  tremolo.frequency.value = 0.18;
  tremoloGain.gain.value = 0.01;
  tremolo.connect(tremoloGain);
  tremoloGain.connect(master.gain);

  lowOsc.start();
  tremolo.start();

  return {
    context,
    stop: () => {
      lowOsc.stop();
      tremolo.stop();
      context.close();
    },
  };
}

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}

export default function App() {
  const [progress, setProgress] = useState<SavedProgress>(() => loadProgress());
  const [session, setSession] = useState<RideSession>(() => createRideSession());
  const [observation, setObservation] = useState<Observation>({
    kind: "opening",
    text: "The bus is already moving. Rain slides across the window, and the city offers itself in pieces.",
  });
  const [latestDiscoveryId, setLatestDiscoveryId] = useState<string | undefined>();
  const [discoveriesOpen, setDiscoveriesOpen] = useState(false);
  const [endingLine, setEndingLine] = useState(() => weightedRandom(endingLines.map((text) => ({ text }))).text);
  const audioRef = useRef<ReturnType<typeof createAmbientEngine> | null>(null);

  const route = routes.find((item) => item.id === session.routeId) ?? routes[0];
  const actionsUntilStop = session.isComplete
    ? 0
    : Math.max(1, ACTIONS_PER_STOP - session.actionsSinceLastStop);
  const discoveredTitle = useMemo(
    () => discoveries.find((discovery) => discovery.id === latestDiscoveryId)?.title,
    [latestDiscoveryId],
  );

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    if (!latestDiscoveryId) return;
    const timeout = window.setTimeout(() => setLatestDiscoveryId(undefined), 3200);
    return () => window.clearTimeout(timeout);
  }, [latestDiscoveryId]);

  useEffect(() => {
    return () => {
      audioRef.current?.stop();
    };
  }, []);

  function updateProgress(next: SavedProgress) {
    setProgress(next);
    saveProgress(next);
  }

  function handleAudioToggle() {
    const audioEnabled = !progress.audioEnabled;

    if (audioEnabled && !audioRef.current) {
      audioRef.current = createAmbientEngine();
    } else if (!audioEnabled && audioRef.current) {
      audioRef.current.stop();
      audioRef.current = null;
    }

    updateProgress({ ...progress, audioEnabled });
  }

  function completeRide(nextSession: RideSession) {
    setSession({ ...nextSession, isComplete: true });
    updateProgress({ ...progress, completedRideCount: progress.completedRideCount + 1 });
    setEndingLine(weightedRandom(endingLines.map((text) => ({ text }))).text);
    setObservation({ kind: "ending", text: "The last doors open into depot light. The ride has finished, though the night has not." });
  }

  function handleSelectAction(actionType: ActionType) {
    if (session.isComplete) return;

    const snippet = selectSnippet(session, actionType, progress);
    let nextProgress = progress;
    let newDiscoveryIds = session.newDiscoveryIds;

    if (snippet.discoveryId) {
      const result = markDiscovery(progress, snippet.discoveryId);
      nextProgress = result.progress;
      if (result.isNew) {
        newDiscoveryIds = [...newDiscoveryIds, snippet.discoveryId];
        setLatestDiscoveryId(snippet.discoveryId);
      }
    }

    const actionCount = session.actionCount + 1;
    const actionsSinceLastStop = session.actionsSinceLastStop + 1;
    const shownSnippetIds = snippet.repeatable ? session.shownSnippetIds : [...session.shownSnippetIds, snippet.id];
    const shouldAdvance = actionsSinceLastStop >= ACTIONS_PER_STOP;
    const nextStopIndex = shouldAdvance
      ? Math.min(session.currentStopIndex + 1, route.stops.length - 1)
      : session.currentStopIndex;

    const nextSession: RideSession = {
      ...session,
      actionCount,
      actionsSinceLastStop: shouldAdvance ? 0 : actionsSinceLastStop,
      currentStopIndex: nextStopIndex,
      shownSnippetIds,
      newDiscoveryIds,
    };

    updateProgress(nextProgress);

    if (shouldAdvance) {
      const transitionText = getTransition(session, nextStopIndex);
      setObservation({ kind: "transition", text: transitionText });

      if (nextStopIndex >= route.stops.length - 1) {
        completeRide(nextSession);
        return;
      }
    } else {
      setObservation({ kind: "snippet", actionType, text: snippet.text });
    }

    setSession(nextSession);
  }

  function startNewRide() {
    setSession(createRideSession());
    setObservation({
      kind: "opening",
      text: "The bus is already moving. A new route number glows in the same old rain.",
    });
    setLatestDiscoveryId(undefined);
    setEndingLine(weightedRandom(endingLines.map((text) => ({ text }))).text);
  }

  function handleResetProgress() {
    resetProgress();
    const next = { ...defaultProgress, audioEnabled: progress.audioEnabled };
    updateProgress(next);
    setDiscoveriesOpen(false);
  }

  return (
    <main className="app-shell">
      <div className="topbar">
        <AudioToggle enabled={progress.audioEnabled} onToggle={handleAudioToggle} />
        <button type="button" className="discoveries-button" onClick={() => setDiscoveriesOpen(true)}>
          <BookOpen aria-hidden="true" size={18} />
          <span>{progress.discoveredIds.length} fragments</span>
        </button>
      </div>

      <div className="ride-layout">
        <RouteStatus session={session} observations={session.actionCount} actionsUntilStop={actionsUntilStop} />
        <div className="ride-core">
          <BusScene session={session} />
          {session.isComplete ? (
            <RideSummary
              routeName={route.name}
              observations={session.actionCount}
              newDiscoveries={session.newDiscoveryIds.length}
              endingLine={endingLine}
              completedRides={progress.completedRideCount}
              onRideAgain={startNewRide}
            />
          ) : (
            <>
              <TextPanel
                observation={observation}
                latestDiscovery={discoveredTitle}
                actionsUntilStop={actionsUntilStop}
              />
              <ActionPanel disabled={session.isComplete} onSelect={handleSelectAction} />
            </>
          )}
        </div>
      </div>

      <DiscoveryPanel
        open={discoveriesOpen}
        progress={progress}
        onClose={() => setDiscoveriesOpen(false)}
        onReset={handleResetProgress}
      />
    </main>
  );
}
