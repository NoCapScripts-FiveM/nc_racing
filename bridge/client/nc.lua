-- Client loogika paik

local PData, PName, Races, Core, Framework


CreateThread(function()
    --Võiks olla teine loogika LIB osas et nt LIB script tuvastab ja lahendab baasi tuuma ise :) 
    if GetResourceState(Config.CoreType) == 'starting' or GetResourceState(Config.CoreType) == 'started' then
        Framework = "NC"
    end
end)


AddEventHandler('onResourceStart', function(resourceName)

  Core = LIB.FrameCore()  --annab muuta
end)

AddEventHandler('nc:playerLoaded', function (xPlayer)
    PData = xPlayer -- mängija andmed
end)