import { useState } from "react"
import Navbar from "./components/Navbar"
import TrackCreator from "./components/TrackCreator"
import RaceEventCreator from "./components/RaceEventCreator"
import RaceList from "./components/RaceList"

type Page = "races" | "tracks" | "events"

export default function App() {
  const [page, setPage] = useState<Page>("races")

  const renderPage = () => {
    switch (page) {
      case "tracks":
        return <TrackCreator />
      case "events":
        return <RaceEventCreator />
      default:
        return <RaceList />
    }
  }

  return (
    <div className="bg-darkbg min-h-screen flex items-center justify-center">
      {/* Tablet container */}
      <div className="w-[480px] h-[700px] bg-gray-950 rounded-3xl shadow-2xl flex flex-col overflow-hidden">

        {/* Header */}
        <Navbar setPage={setPage} activePage={page} />

        {/* Main content */}
        <main className="flex-1 p-6 overflow-auto">
          {renderPage()}
        </main>

      </div>
    </div>
  )
}