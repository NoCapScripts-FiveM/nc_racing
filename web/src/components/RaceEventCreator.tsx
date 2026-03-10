import { useState } from "react"
import { fetchDebug } from "../utils/fetchDebug"

type CreateEventPayload = {
  track: string
  buyin: number
}

export default function RaceEventCreator() {
  const [track, setTrack] = useState<string>("")
  const [buyin, setBuyin] = useState<number>(0)

  const createEvent = async () => {
    const payload: CreateEventPayload = { track, buyin }

    // Debug-enabled NUI call
    const res = await fetchDebug("createEvent", payload, true)
    console.log("[RaceEventCreator] createEvent response:", res)
  }

  return (
    <div className="bg-gray-900 p-8 rounded-xl w-[420px] shadow-md">
      <h2 className="text-xl mb-6 font-bold">Create Race Event</h2>

      <input
        className="w-full mb-3 p-2 bg-gray-800 rounded"
        placeholder="Track"
        value={track}
        onChange={(e) => setTrack(e.target.value)}
      />

      <input
        type="number"
        className="w-full mb-4 p-2 bg-gray-800 rounded"
        placeholder="Buy In"
        value={buyin}
        onChange={(e) => setBuyin(Number(e.target.value))}
      />

      <button
        onClick={createEvent}
        className="w-full bg-racing py-2 rounded font-semibold hover:opacity-90"
      >
        Create Event
      </button>
    </div>
  )
}