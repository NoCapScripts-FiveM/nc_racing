-- Siia tuleb UI loogika mis hakkab olema ajuvaba :D


RegisterNUICallback("createTrack", function(data, cb)
  
    print(("Track created: %s | Laps: %d | Length: %dm | Author: %s"):format(
        data.name,
        data.laps or 1,
        data.length or 0,
        data.author or "Unknown"
    ))



    cb({ success = true, trackId = math.random(1000, 9999) }) 
end)


RegisterNUICallback("createEvent", function(data, cb)

    print(("Race Event created: Track=%s | BuyIn=$%d | MaxPlayers=%d | Time=%s"):format(
        data.track,
        data.buyin or 0,
        data.maxPlayers or 0,
        data.time or "N/A"
    ))



    cb({ success = true, eventId = math.random(100, 999) }) 
end)


RegisterNUICallback("getRaces", function(_, cb)

    local races = {
        { id = 1, track = "City Circuit", buyin = 500, players = 5, maxPlayers = 16, time = "18:00" },
        { id = 2, track = "Highway Run", buyin = 1000, players = 2, maxPlayers = 12, time = "20:00" },
        { id = 3, track = "Mountain Sprint", buyin = 750, players = 0, maxPlayers = 8, time = "21:30" }
    }

    cb(races)
end)