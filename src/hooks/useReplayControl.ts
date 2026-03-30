import { create } from 'zustand'

interface ReplayControlState {
  tp: number
  fp: number
  setTp: (value: number) => void
  setFp: (value: number) => void
}

export const useStore = create<ReplayControlState>((set) => ({
  tp: 0,
  fp: 0,
  setTp: (value) => set({ tp: value }),
  setFp: (value) => set({ fp: value }),
}))