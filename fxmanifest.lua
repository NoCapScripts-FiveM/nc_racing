fx_version ('cerulean')
game ('gta5')

lua54 ('yes')

author ('nocapscripts')
description ('FiveM racing system')
version ('1.0.0')

client_scripts ({
    'bridge/client/*.lua',
    'client/*.lua',
   
})

server_scripts ({
    'bridge/server/*.lua',
    'server/*.lua',
    
})

shared_scripts({
    '@ox_lib/init.lua',
    '@nc_lib/init.lua',
    'config.lua'
})



ui_page 'ui/index.html'
files {
    'ui/**',

}