import {defineConfig} from "vite"
import react from "@vitejs/plugin-react"

// JSON imports keep their TypeScript shapes. Production and dev resolve them
// from the verified Hub session, never from the local test fixtures.
export default defineConfig({
  publicDir:"web-public",
  plugins:[{
    name:"macro-hub",
    enforce:"pre",
    resolveId(id,importer){
      if(!importer?.includes("/src/")||!id.endsWith(".json"))return
      const key=id.includes("public/data/")?"history/"+id.split("public/data/")[1]:
        id.endsWith("config/indicators.json")?"history/indicators.json":id.split("/").pop()
      return "\0macro:"+key+".js"
    },
    load(id){
      if(id.startsWith("\0macro:"))return 'import {snapshot} from "/src/lib/hub.ts";export default snapshot('+JSON.stringify(id.slice(7,-3))+')'
    }
  },react()],
  base:"./",
  build:{outDir:"dist",sourcemap:false}
})
