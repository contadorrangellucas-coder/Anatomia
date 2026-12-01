import {build} from 'vite';
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const out=await mkdtemp(path.join(tmpdir(),'head-atlas-build-'));
try {
  await build({configFile:false,root,build:{outDir:out,emptyOutDir:true,lib:{entry:path.join(root,'main.js'),name:'HumanHeadAtlas',formats:['iife'],fileName:()=> 'head.js'},minify:true}});
  const js=await readFile(path.join(out,'head.js'),'utf8');
  const css=await readFile(path.join(root,'style.css'),'utf8');
  const shell=await readFile(path.join(root,'shell.html'),'utf8');
  await writeFile(path.join(root,'human-head-anatomy.html'),shell.replace('/*INLINE_STYLE*/',()=>css).replace('/*INLINE_SCRIPT*/',()=>js.replace(/<\/script/gi,'<\\/script')));
  console.log('Created standalone human-head-anatomy.html');
} finally { await rm(out,{recursive:true,force:true}); }
