import './style.css';import {redact} from './redact.js';import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
const $=id=>document.getElementById(id);const root=document.documentElement;try{root.dataset.theme=localStorage.getItem('theme')||'dark'}catch{}$('theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('theme',root.dataset.theme)}catch{}};
function invalidate(){$('out').value='';$('save').disabled=$('pdfsave').disabled=true}
$('source').oninput = () => {
  invalidate();
  $('status').textContent = '';
};
$('clear').onclick = () => {
  if (($('source').value || $('out').value) &&
      !confirm('Clear the original and redacted text from this page?')) return;
  $('source').value = '';
  $('file').value = '';
  invalidate();
  $('status').textContent = 'Document cleared.';
  $('source').focus();
};
$('run').onclick=()=>{const r=redact($('source').value);$('out').value=r.text;$('status').textContent=r.count+' matches redacted. Review manually.';$('save').disabled=$('pdfsave').disabled=!r.text.trim()};
$('file').onchange=async()=>{const f=$('file').files[0];if(!f)return;invalidate();$('source').value='';$('clear').disabled=$('run').disabled=$('file').disabled=$('source').disabled=true;try{if(f.size>20000000)throw Error('Maximum 20 MB');$('status').textContent='Reading…';if(f.name.toLowerCase().endsWith('.pdf')){const pdfjs=await import('pdfjs-dist');pdfjs.GlobalWorkerOptions.workerSrc=workerUrl;const doc=await pdfjs.getDocument({data:new Uint8Array(await f.arrayBuffer()),isEvalSupported:false}).promise;try{if(doc.numPages>200)throw Error('Maximum 200 pages');let pages=[];for(let i=1;i<=doc.numPages;i++){const p=await doc.getPage(i);const c=await p.getTextContent();pages.push(c.items.map(x=>x.str||'').join(' '))}$('source').value=pages.join('\n');if(!$('source').value.trim())throw Error('No selectable text. OCR is not supported.')}finally{await doc.destroy()}}else $('source').value=await f.text();$('run').disabled=false;$('run').click()}catch(e){$('status').textContent=e.message}finally{$('file').value='';$('clear').disabled=$('run').disabled=$('file').disabled=$('source').disabled=false}};
$('save').onclick=()=>{const u=URL.createObjectURL(new Blob([$('out').value],{type:'text/plain'}));const a=document.createElement('a');a.href=u;a.download='redacted.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
$('pdfsave').onclick=async()=>{try{const snapshot=$('out').value;if(!snapshot.trim())return;const {jsPDF}=await import('jspdf');if($('out').value!==snapshot||$('pdfsave').disabled)return;const doc=new jsPDF();let y=20;for(const line of doc.splitTextToSize(snapshot,170)){if(y>275){doc.addPage();y=20}doc.text(line,20,y);y+=7}doc.save('redacted.pdf')}catch(e){$('status').textContent=e.message}};