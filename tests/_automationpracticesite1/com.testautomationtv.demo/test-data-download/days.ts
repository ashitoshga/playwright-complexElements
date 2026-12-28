export const allDays = [ 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', ] as const;
export type Day = typeof allDays[number];       //enforcing strict type of days instead passing any string

export const CARDS = { DragDropPage:{title:'Drag & drop', expectedURL:/drag-drop/} } as const;
export type CardKey = keyof typeof CARDS;