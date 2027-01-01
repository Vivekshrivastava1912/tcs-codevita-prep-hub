import { useEffect, useMemo, useState } from 'react';
import {
  CustomSlot,
  OfferTier,
  PrepState,
  ProgressEntry,
  QuestionStatus,
  RoundEntry,
  RoundStatus,
} from '../types';

const STORAGE_KEY = 'codevita_prep_state_v2';
const LEGACY_KEY = 'codevita_forge_state_v1';

const defaultState: PrepState = {
  version: 2,
  dsa: {},
  pyq: {},
  rounds: {},
  offerTier: 'pending',
  roadmapDone: {},
  peChecklistDone: {},
  dailySolved: {},
  custom49: {
    title: '',
    description: '',
    leetcodeUrl: '',
  },
  theme: 'dark',
};

const emptyRound: RoundEntry = {
  status: 'pending',
  date: '',
  location: '',
  notes: '',
  tasksDone: {},
  updatedAt: '',
};

function todayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function loadState(): PrepState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<PrepState>;
    return {
      ...defaultState,
      ...parsed,
      version: 2,
      dsa: parsed.dsa ?? {},
      pyq: parsed.pyq ?? {},
      rounds: parsed.rounds ?? {},
      offerTier: parsed.offerTier ?? 'pending',
      roadmapDone: parsed.roadmapDone ?? {},
      peChecklistDone: parsed.peChecklistDone ?? {},
      dailySolved: parsed.dailySolved ?? {},
      custom49: parsed.custom49 ?? defaultState.custom49,
      theme: parsed.theme === 'light' ? 'light' : 'dark',
    };
  } catch {
    return defaultState;
  }
}

function computeStreak(dailySolved: Record<string, number>): { streak: number; todayCount: number } {
  const today = todayKey();
  const todayCount = dailySolved[today] ?? 0;
  let streak = 0;
  const cursor = new Date();
  if (todayCount === 0) {
    cursor.setDate(cursor.getDate() - 1);
  }
  for (let i = 0; i < 365; i++) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, '0');
    const day = String(cursor.getDate()).padStart(2, '0');
    const key = `${y}-${m}-${day}`;
    if ((dailySolved[key] ?? 0) > 0) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return { streak, todayCount };
}

export function usePrepStore() {
  const [state, setState] = useState<PrepState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const getDsa = (no: number): ProgressEntry =>
    state.dsa[no] ?? { status: 'unsolved', starred: false, note: '', updatedAt: '' };

  const getPyq = (id: string): ProgressEntry =>
    state.pyq[id] ?? { status: 'unsolved', starred: false, note: '', updatedAt: '' };

  const getRound = (id: string): RoundEntry => state.rounds[id] ?? emptyRound;

  const setDsaStatus = (no: number, status: QuestionStatus) => {
    setState((prev) => {
      const existing = prev.dsa[no] ?? { status: 'unsolved', starred: false, note: '', updatedAt: '' };
      const dailySolved = { ...prev.dailySolved };
      const t = todayKey();
      if (existing.status !== 'solved' && status === 'solved') {
        dailySolved[t] = (dailySolved[t] ?? 0) + 1;
      } else if (existing.status === 'solved' && status !== 'solved' && (dailySolved[t] ?? 0) > 0) {
        dailySolved[t] = dailySolved[t] - 1;
      }
      return {
        ...prev,
        dailySolved,
        dsa: {
          ...prev.dsa,
          [no]: { ...existing, status, updatedAt: new Date().toISOString() },
        },
      };
    });
  };

  const toggleDsaStar = (no: number) => {
    setState((prev) => {
      const existing = prev.dsa[no] ?? { status: 'unsolved', starred: false, note: '', updatedAt: '' };
      return {
        ...prev,
        dsa: {
          ...prev.dsa,
          [no]: { ...existing, starred: !existing.starred, updatedAt: new Date().toISOString() },
        },
      };
    });
  };

  const setDsaNote = (no: number, note: string) => {
    setState((prev) => {
      const existing = prev.dsa[no] ?? { status: 'unsolved', starred: false, note: '', updatedAt: '' };
      return {
        ...prev,
        dsa: {
          ...prev.dsa,
          [no]: { ...existing, note, updatedAt: new Date().toISOString() },
        },
      };
    });
  };

  const setPyqStatus = (id: string, status: QuestionStatus) => {
    setState((prev) => {
      const existing = prev.pyq[id] ?? { status: 'unsolved', starred: false, note: '', updatedAt: '' };
      const dailySolved = { ...prev.dailySolved };
      const t = todayKey();
      if (existing.status !== 'solved' && status === 'solved') {
        dailySolved[t] = (dailySolved[t] ?? 0) + 1;
      } else if (existing.status === 'solved' && status !== 'solved' && (dailySolved[t] ?? 0) > 0) {
        dailySolved[t] = dailySolved[t] - 1;
      }
      return {
        ...prev,
        dailySolved,
        pyq: {
          ...prev.pyq,
          [id]: { ...existing, status, updatedAt: new Date().toISOString() },
        },
      };
    });
  };

  const togglePyqStar = (id: string) => {
    setState((prev) => {
      const existing = prev.pyq[id] ?? { status: 'unsolved', starred: false, note: '', updatedAt: '' };
      return {
        ...prev,
        pyq: {
          ...prev.pyq,
          [id]: { ...existing, starred: !existing.starred, updatedAt: new Date().toISOString() },
        },
      };
    });
  };

  const setPyqNote = (id: string, note: string) => {
    setState((prev) => {
      const existing = prev.pyq[id] ?? { status: 'unsolved', starred: false, note: '', updatedAt: '' };
      return {
        ...prev,
        pyq: {
          ...prev.pyq,
          [id]: { ...existing, note, updatedAt: new Date().toISOString() },
        },
      };
    });
  };

  const setRoundStatus = (id: string, status: RoundStatus) => {
    setState((prev) => {
      const existing = prev.rounds[id] ?? emptyRound;
      return {
        ...prev,
        rounds: {
          ...prev.rounds,
          [id]: { ...existing, status, updatedAt: new Date().toISOString() },
        },
      };
    });
  };

  const toggleRoundTask = (roundId: string, taskId: string) => {
    setState((prev) => {
      const existing = prev.rounds[roundId] ?? emptyRound;
      return {
        ...prev,
        rounds: {
          ...prev.rounds,
          [roundId]: {
            ...existing,
            tasksDone: { ...existing.tasksDone, [taskId]: !existing.tasksDone[taskId] },
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const updateRoundMeta = (
    roundId: string,
    patch: Partial<Pick<RoundEntry, 'date' | 'location' | 'notes'>>
  ) => {
    setState((prev) => {
      const existing = prev.rounds[roundId] ?? emptyRound;
      return {
        ...prev,
        rounds: {
          ...prev.rounds,
          [roundId]: { ...existing, ...patch, updatedAt: new Date().toISOString() },
        },
      };
    });
  };

  const setOfferTier = (offerTier: OfferTier) => {
    setState((prev) => ({ ...prev, offerTier }));
  };

  const toggleRoadmap = (id: string) => {
    setState((prev) => ({
      ...prev,
      roadmapDone: { ...prev.roadmapDone, [id]: !prev.roadmapDone[id] },
    }));
  };

  const togglePeCheck = (id: string) => {
    setState((prev) => ({
      ...prev,
      peChecklistDone: { ...prev.peChecklistDone, [id]: !prev.peChecklistDone[id] },
    }));
  };

  const setCustom49 = (slot: CustomSlot) => {
    setState((prev) => ({ ...prev, custom49: slot }));
  };

  const toggleTheme = () => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  };

  const exportJson = (): string => JSON.stringify(state, null, 2);

  const importJson = (raw: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(raw) as Partial<PrepState>;
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, error: 'Invalid JSON format.' };
      }
      setState({
        ...defaultState,
        ...parsed,
        version: 2,
        dsa: parsed.dsa ?? {},
        pyq: parsed.pyq ?? {},
        rounds: parsed.rounds ?? {},
        offerTier: parsed.offerTier ?? 'pending',
        roadmapDone: parsed.roadmapDone ?? {},
        peChecklistDone: parsed.peChecklistDone ?? {},
        dailySolved: parsed.dailySolved ?? {},
        custom49: parsed.custom49 ?? defaultState.custom49,
        theme: parsed.theme === 'light' ? 'light' : 'dark',
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON backup file.' };
    }
  };

  const resetAll = () => {
    setState((prev) => ({ ...defaultState, theme: prev.theme }));
  };

  const { streak, todayCount } = useMemo(
    () => computeStreak(state.dailySolved),
    [state.dailySolved]
  );

  return {
    state,
    streak,
    todayCount,
    getDsa,
    getPyq,
    getRound,
    setDsaStatus,
    toggleDsaStar,
    setDsaNote,
    setPyqStatus,
    togglePyqStar,
    setPyqNote,
    setRoundStatus,
    toggleRoundTask,
    updateRoundMeta,
    setOfferTier,
    toggleRoadmap,
    togglePeCheck,
    setCustom49,
    toggleTheme,
    exportJson,
    importJson,
    resetAll,
  };
}
