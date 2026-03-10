import { useState } from "react"
import { fetchDebug } from "../utils/fetchDebug"
import { type FetchNuiResponse, type Track } from "../types/data"

export default function TrackCreator() {
  const [name, setName] = useState<string>("")
  const [laps, setLaps] = useState<number>(1)
  const [length, setLength] = useState<number>(0) // optional extra field
  const [author, setAuthor] = useState<string>("") // optional extra field

  const createTrack = async () => {
    const payload: Omit<Track, "id"> = { name, laps, length, author }

    // Debug-enabled NUI call with typed response
    const res: FetchNuiResponse<number> | null = await fetchDebug<number>(
      "createTrack",
      payload,
      true
    )

    if (res?.success) {
      console.log(`[TrackCreator] Track created successfully, ID: ${res.data}`)
    } else {
      console.warn("[TrackCreator] Track creation failed", res?.error)
    }
  }

  return (
    <div className="bg-gray-900 p-8 rounded-xl w-[420px] shadow-md">
      <h2 className="text-xl mb-6 font-bold">Create Track</h2>

      <input
        className="w-full mb-3 p-2 bg-gray-800 rounded"
        placeholder="Track Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        className="w-full mb-3 p-2 bg-gray-800 rounded"
        placeholder="Laps"
        value={laps}
        onChange={(e) => setLaps(Number(e.target.value))}
      />

      <input
        type="number"
        className="w-full mb-3 p-2 bg-gray-800 rounded"
        placeholder="Length (meters)"
        value={length}
        onChange={(e) => setLength(Number(e.target.value))}
      />

      <input
        className="w-full mb-4 p-2 bg-gray-800 rounded"
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <button
        onClick={createTrack}
        className="w-full bg-racing py-2 rounded font-semibold hover:opacity-90"
        disabled={!name || laps <= 0} // simple validation
      >
        Save Track
      </button>
    </div>
  )
}