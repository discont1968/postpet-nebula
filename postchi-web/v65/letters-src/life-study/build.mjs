// Build locally after the normal letters build. No family/menu entry is added.
import {build} from 'esbuild'
await build({entryPoints:['letters-src/life-study/player.js'],bundle:true,minify:true,format:'esm',target:'es2022',loader:{'.wasm':'binary'},outfile:'dist/letters/life-study.js'})
