import { create } from 'zustand'

interface SettingStoreState {
  isMentanceMode: boolean
}

interface SettingStoreActions {
  toggleMentanceMode: () => void
  resetMentanceMode: () => void
}

export const UseSettingStore = create<SettingStoreState & SettingStoreActions>(
  (set) => ({
    isMentanceMode: false,
    toggleMentanceMode: () =>
      set((state) => ({ isMentanceMode: !state.isMentanceMode })),
    resetMentanceMode: () => set({ isMentanceMode: false }),
  })
)

export default UseSettingStore
export type { SettingStoreActions, SettingStoreState }
