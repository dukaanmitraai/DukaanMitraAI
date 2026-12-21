import fs from 'node:fs'
import path from 'node:path'
const dest=process.argv[2]||'dist/ocr'
fs.mkdirSync(dest,{recursive:true})
const files=[
 ['node_modules/tesseract.js/dist/worker.min.js','worker.min.js'],
 ['node_modules/tesseract.js/dist/worker.min.js.LICENSE.txt','worker.min.js.LICENSE.txt'],
 ['node_modules/tesseract.js-core/tesseract-core-lstm.wasm.js','tesseract-core-lstm.wasm.js'],
 ['node_modules/tesseract.js-core/tesseract-core-lstm.wasm','tesseract-core-lstm.wasm'],
 ['node_modules/tesseract.js-core/LICENSE','CORE-LICENSE.txt'],
 ['node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz','eng.traineddata.gz']
]
for(const [src,name] of files)fs.copyFileSync(src,path.join(dest,name))
