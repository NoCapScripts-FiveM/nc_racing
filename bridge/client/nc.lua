local config = lib.require('config')

local PData, PName, Races, Core

-- Lahendus on enamjaolt selline võib muutuda !

CreateThread(function()
    Core = LIB.GetCoreType()

    if Core == 'ncfw' then
        AddEventHandler('nc:playerLoaded', function(xPlayer)
            PData = xPlayer
        end)
    end
end)

AddEventHandler('onResourceStart', function(resourceName)
    if resourceName ~= GetCurrentResourceName() then return end
    Core = LIB.GetCoreType()
end)