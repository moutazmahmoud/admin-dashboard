import { create } from "zustand";

type DateFilter = {
  start: Date | null;
  end: Date | null;
  setRange: (start: Date | null, end: Date | null) => void;
};

export const useDateFilter = create<DateFilter>((set) => ({
  start: null,
  end: null,
  setRange: (start, end) => set({ start, end }),
}));
