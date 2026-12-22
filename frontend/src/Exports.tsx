import {useT} from './i18n'
import {useEffect,useState} from 'react'
import {Download,Share2,FileText} from 'lucide-react'
import {Modal,Notice} from './components'
import {zipSync,strToU8} from 'fflate'
type Format='csv'|'pdf'|'xlsx'|'docx'
type Request={name:string;rows:object[]}
const formats:Record<Format,{label:string;mime:string}>={csv:{label:'CSV',mime:'text/csv;charset=utf-8'},pdf:{label:'PDF',mime:'application/pdf'},xlsx:{label:'Excel (.xlsx)',mime:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'},docx:{label:'Word (.docx)',mime:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}}
const str=(v:unknown):string=>v==null?'':Array.isArray(v)?v.map(x=>str(x)).join('; '):typeof v==='object'?Object.entries(v).map(([k,val])=>k+': '+str(val)).join(', '):String(v)
const xml=(s:string)=>s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const col=(n:number)=>{let s='';for(n++;n;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s}
const X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
const relationship=(target:string,type:string)=>X+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/'+type+'" Target="'+target+'"/></Relationships>'
function zip(files:Record<string,string>){return zipSync(Object.fromEntries(Object.entries(files).map(([k,v])=>[k,strToU8(v)])))}
function spreadsheet(keys:string[],rows:object[]){
 const values=[keys,...rows.map(r=>keys.map(k=>(r as Record<string,unknown>)[k]))]
 const sheet=X+'<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'+values.map((r,j)=>'<row r="'+(j+1)+'">'+r.map((v,i)=>typeof v==='number'&&Number.isFinite(v)?'<c r="'+col(i)+(j+1)+'"><v>'+v+'</v></c>':'<c r="'+col(i)+(j+1)+'" t="inlineStr"><is><t xml:space="preserve">'+xml(str(v))+'</t></is></c>').join('')+'</row>').join('')+'</sheetData></worksheet>'
 return zip({'[Content_Types].xml':X+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>','_rels/.rels':relationship('xl/workbook.xml','officeDocument'),'xl/workbook.xml':X+'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Records" sheetId="1" r:id="rId1"/></sheets></workbook>','xl/_rels/workbook.xml.rels':relationship('worksheets/sheet1.xml','worksheet'),'xl/worksheets/sheet1.xml':sheet})
}
function word(name:string,keys:string[],rows:object[]){
 const p=(v:string,b=false)=>'<w:p><w:r>'+(b?'<w:rPr><w:b/></w:rPr>':'')+'<w:t xml:space="preserve">'+xml(v)+'</w:t></w:r></w:p>'
 return zip({'[Content_Types].xml':X+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>','_rels/.rels':relationship('word/document.xml','officeDocument'),'word/document.xml':X+'<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+p(name,true)+p('DukaanMitraAI · '+new Date().toLocaleDateString('en-IN'))+(rows.length?rows.map((r,i)=>p('Record '+(i+1),true)+keys.map(k=>p(k+': '+str((r as Record<string,unknown>)[k]))).join('')).join(''):p('No matching records'))+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/></w:sectPr></w:body></w:document>'})
}
async function pdf(name:string,keys:string[],rows:object[]){
 const {jsPDF}=await import('jspdf');const doc=new jsPDF({compress:true});const c=document.createElement('canvas');c.width=1190;c.height=1684;const ctx=c.getContext('2d')!;let y=0,page=0
 function start(){ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#10336d';ctx.fillRect(0,0,c.width,124);ctx.fillStyle='#fff';ctx.font='bold 34px sans-serif';ctx.fillText(name.slice(0,65),52,63);ctx.font='21px sans-serif';ctx.fillText('DukaanMitraAI  •  '+new Date().toLocaleDateString('en-IN')+'   |   Page '+(++page),52,100);y=166}
 function finish(){if(page>1)doc.addPage();doc.addImage(c.toDataURL('image/jpeg',.86),'JPEG',0,0,210,297)}
 function line(text:string,bold=false){ctx.font=(bold?'bold ':'')+'26px Arial, sans-serif';const width=c.width-104;let buffer='';const segments=text.split(/(\s+)/);const lines:string[]=[];for(const seg of segments){if(ctx.measureText(buffer+seg).width>width&&buffer){lines.push(buffer.trimEnd());buffer=''}if(ctx.measureText(seg).width>width){for(const ch of Array.from(seg)){if(ctx.measureText(buffer+ch).width>width){lines.push(buffer);buffer=''}buffer+=ch}}else buffer+=seg}if(buffer||!lines.length)lines.push(buffer);for(const l of lines){if(y>c.height-65){finish();start();ctx.font=(bold?'bold ':'')+'26px Arial, sans-serif'}ctx.fillStyle=bold?'#1153b4':'#172a43';ctx.fillText(l,52,y);y+=37}}
 start();if(!rows.length)line('No matching records');rows.forEach((r,i)=>{if(y>c.height-160){finish();start()}line('Record '+(i+1),true);keys.forEach(k=>line(k+': '+str((r as Record<string,unknown>)[k])));y+=22});finish();return doc.output('arraybuffer')
}
export async function makeExport(name:string,rows:object[],format:Format){
 const filename=name.replace(/[^\p{L}\p{N}._-]+/gu,'-')+'.'+format,keys=[...new Set(rows.flatMap(Object.keys))]
 let content:BlobPart
 if(format==='csv'){const cell=(v:unknown)=>{let s=str(v);if(/^[=+\-@\t\r]/.test(s)&&typeof v!=='number')s="'"+s;return '"'+s.replaceAll('"','""')+'"'};content='\uFEFF'+[keys.map(cell).join(','),...rows.map(r=>keys.map(k=>cell((r as Record<string,unknown>)[k])).join(','))].join('\r\n')}
 else if(format==='xlsx')content=new Uint8Array(spreadsheet(keys,rows)).buffer
 else if(format==='docx')content=new Uint8Array(word(name,keys,rows)).buffer
 else content=await pdf(name,keys,rows)
 return new File([content],filename,{type:formats[format].mime})
}
export function saveDownload(file:Blob,name:string){const url=URL.createObjectURL(file);const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}
export function requestExport(name:string,rows:object[]){window.dispatchEvent(new CustomEvent<Request>('dm:export',{detail:{name,rows}}))}
export function ExportDialog(){const _ui=useT();const t=useT();const [req,setReq]=useState<Request|null>(null),[format,setFormat]=useState<Format>('pdf'),[file,setFile]=useState<File|null>(null),[error,setError]=useState(''),[busy,setBusy]=useState(false)
 useEffect(()=>{const listener=(e:Event)=>{setReq((e as CustomEvent<Request>).detail);setFormat('pdf');setFile(null);setError('')};window.addEventListener('dm:export',listener);return()=>window.removeEventListener('dm:export',listener)},[])
 useEffect(()=>{if(!req)return;let alive=true;setFile(null);setBusy(true);makeExport(req.name,req.rows,format).then(f=>{if(alive)setFile(f)}).catch(()=>{if(alive)setError('Unable to generate this file. Please try another format.')}).finally(()=>{if(alive)setBusy(false)});return()=>{alive=false}},[req,format])
 if(!req)return null
 async function share(){if(!file)return;try{if(navigator.share&&navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:file.name})}else{saveDownload(file,file.name);setError('File downloaded. Attach it in WhatsApp, email or another app.')}}catch(e){if((e as Error).name!=='AbortError'){saveDownload(file,file.name);setError('Native file sharing was unavailable. The actual file has been downloaded.')}}}
 return <Modal title="Download or share records" description={req.name+' · '+req.rows.length+' records'} onClose={()=>setReq(null)}><div className="p-5 space-y-4"><div className="export-formats">{(Object.keys(formats) as Format[]).map(f=><button type="button" key={f} className={'btn secondary '+(f===format?'selected-format':'')} onClick={()=>{setError('');setFormat(f)}}><FileText size={18}/>{formats[f].label}</button>)}</div><Notice>{_ui("Files contain the exported record details. Share only with authorized recipients. When native sharing is unavailable, download and attach the file manually.")}</Notice>{busy&&<p role="status">{_ui("Preparing your file…")}</p>}{file&&<p className="muted break-all">{file.name} · {Math.ceil(file.size/1024)} KB</p>}{error&&<p role="status">{error}</p>}<div className="flex flex-wrap gap-2"><button disabled={!file||busy} className="btn primary" onClick={()=>file&&saveDownload(file,file.name)}><Download size={17}/>{t("Download file")}</button><button disabled={!file||busy} className="btn secondary" onClick={share}><Share2 size={17}/>{t("Share file")}</button></div></div></Modal>
}
