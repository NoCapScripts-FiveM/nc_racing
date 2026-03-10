import { useEffect, useState } from "react"
import { fetchDebug } from "../utils/fetchDebug"

type Race = {
  id: number
  track: string
  buyin: number
}

export default function RaceList() {
  const [races, setRaces] = useState<Race[]>([])

  useEffect(() => {
    const loadRaces = async () => {
      // Debug-enabled fetch
      const data = await fetchDebug<Race[]>("getRaces", {}, true)

      if (data) {
        console.log("[RaceList] Loaded races:", data) // extra debug
        setRaces(data)
      }
    }

    loadRaces()
  }, [])

  const joinRace = async (raceId: number) => {
    const res = await fetchDebug("joinRace", { id: raceId }, true)
    console.log(`[RaceList] Join race response for ID ${raceId}:`, res)
  }

  return (
    <div className="w-[500px]">
      <h2 className="text-xl font-bold mb-6">Active Races</h2>

      <div className="flex flex-col gap-3 max-h-[550px] overflow-y-auto">
        {races.map((race) => (
          <div
            key={race.id}
            className="bg-gray-900 p-4 rounded flex justify-between items-center shadow-md"
          >
            <div>
              <p className="font-semibold">{race.track}</p>
              <p className="text-sm text-gray-400">Buy-in ${race.buyin}</p>
            </div>

            <button
              onClick={() => joinRace(race.id)}
              className="bg-racing px-4 py-1 rounded hover:opacity-90"
            >
              Join
            </button>
          </div>
        ))}

        {races.length === 0 && (
          <p className="text-gray-400 text-center mt-4">No active races</p>
        )}
      </div>
    </div>
  )
}