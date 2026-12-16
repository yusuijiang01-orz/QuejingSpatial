const esbuild=require('esbuild');
for(const [src,out] of [['src/live.js','js/live.js'],['src/native.js','ios/engine.js'],['src/studio.js','js/studio.js'],['tools/capture.js','tools/capture.bundle.js']]){
 esbuild.buildSync({entryPoints:[src],bundle:true,loader:{'.glb':'binary'},format:'iife',target:'safari16',outfile:out,minify:true,legalComments:'inline'})
}

require('./routes.cjs')
