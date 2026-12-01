import {build} from 'vite';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {fileURLToPath,pathToFileURL} from 'node:url';
import path from 'node:path';
const root=path.dirname(fileURLToPath(import.meta.url));
const out=await mkdtemp(path.join(tmpdir(),'head-atlas-check-'));
try {
  await build({configFile:false,root,build:{outDir:out,emptyOutDir:true,lib:{entry:path.join(root,'validate.js'),formats:['iife'],name:'HeadChecks',fileName:()=> 'checks.cjs'},minify:false}});
  await import(pathToFileURL(path.join(out,'checks.cjs')).href);
} finally { await rm(out,{recursive:true,force:true}); }
