import {defineConfig} from 'vite'
import {VitePWA} from 'vite-plugin-pwa'
export default defineConfig({
 base:'./',
 plugins:[VitePWA({manifest:{
 name:'Kilo', short_name:'Kilo', display:'standalone', start_url:'./',
 theme_color:'#151718',background_color:'#151718',
 icons:[192,512].map(n=>({src:n+'.png',sizes:n+'x'+n,type:'image/png'}))
 }})]
})
