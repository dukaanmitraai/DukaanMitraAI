import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({root:'owner',plugins:[react()],publicDir:false,base:'./',build:{outDir:'../dist-owner',emptyOutDir:true},server:{host:'127.0.0.1',port:5174,strictPort:true}})
