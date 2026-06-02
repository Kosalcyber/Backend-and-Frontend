import { create } from 'zustand'

export const counfig = create((set) => ({
  count: 0,
  category:[
    {
        id : 1,
        name : "A"
    },
    {
        id : 2,
        name : "A"
    },
    {
        id : 3,
        name : "A"
    }
  ],
  loadin:false,
  increase: () => set((p) => ({ count : p.count + 1 })),
  descrease: () => set((p) => ({count : p.count - 1})),
  reset: () => set({ count : 0, category:[] }),
  reset: (value) => set({ count : value }),
}))