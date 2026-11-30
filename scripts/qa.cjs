/* Optional QA: install Playwright, start the local server, then run this script. */
const {spawnSync}=require('node:child_process');
const path=require('node:path');
for(const script of ['qa-prototype.cjs','qa-presentation.cjs']){
 const result=spawnSync(process.execPath,[path.join(__dirname,script)],{stdio:'inherit',env:process.env});
 if(result.status!==0)process.exit(result.status||1);
}
