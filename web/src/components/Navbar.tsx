export default function Navbar({ setPage }) {
  return (
    <div className="flex justify-between items-center px-10 py-4 bg-black border-b border-gray-800">

      <h1 className="text-xl font-bold text-racing">
        FiveM Racing
      </h1>

      <div className="flex gap-4">

        <button
          onClick={() => setPage("races")}
          className="px-4 py-2 bg-gray-800 rounded hover:bg-gray-700"
        >
          Races
        </button>

        <button
          onClick={() => setPage("tracks")}
          className="px-4 py-2 bg-gray-800 rounded hover:bg-gray-700"
        >
          Tracks
        </button>

        <button
          onClick={() => setPage("events")}
          className="px-4 py-2 bg-racing rounded hover:opacity-80"
        >
          Create Event
        </button>

      </div>
    </div>
  )
}