import { create } from 'zustand';

type State = {
  chips: string[];
  selected: Set<string>; // we will keep as Set but enforce single-active behavior in toggle
  addChip: (label: string) => void;
  toggle: (label: string) => void; // only one active at a time
  isSelected: (label: string) => boolean;
};

const DEFAULTS = ['Work', 'Leisure', 'Design', 'Sale', 'Travel', 'Party', 'Formal'];

export const useCategories = create<State>((set, get) => ({
  chips: DEFAULTS,
  selected: new Set<string>(),
  addChip(label) {
    const trimmed = label.trim();
    if (!trimmed) return;
    set((s) => ({ chips: s.chips.includes(trimmed) ? s.chips : [trimmed, ...s.chips] }));
  },
  toggle(label) {
    const s = new Set(get().selected);
    if (s.has(label)) {
      // clicking again clears selection
      set({ selected: new Set<string>() });
    } else {
      // only one active
      set({ selected: new Set<string>([label]) });
    }
  },
  isSelected(label) {
    return get().selected.has(label);
  },
}));
