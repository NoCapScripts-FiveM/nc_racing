export type Track = {
  id: number
  name: string
  laps: number
  length?: number
  author?: string
}

export type RaceEvent = {
  eventId: number
  track: string
  buyin: number
  maxPlayers?: number
  time?: string
}

export type Race = {
  id: number
  track: string
  buyin: number
  players: number
  maxPlayers: number
  time: string
}

export type FetchNuiResponse<T> = {
  success: boolean
  data?: T
  error?: string
}