export interface BillFile {id:string;name:string;blob:Blob;created:string;rotation:number}
function openDb():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const req=indexedDB.open('dukaanmitra-bill-files',1);req.onupgradeneeded=()=>{req.result.createObjectStore('bills',{keyPath:'id'})};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function operation<T>(mode:IDBTransactionMode,fn:(s:IDBObjectStore)=>IDBRequest<T>):Promise<T>{const db=await openDb();return new Promise((resolve,reject)=>{const tx=db.transaction('bills',mode);let result:T;const req=fn(tx.objectStore('bills'));req.onsuccess=()=>{result=req.result};tx.oncomplete=()=>{db.close();resolve(result)};tx.onerror=tx.onabort=()=>{db.close();reject(tx.error||req.error)}})}
export const listBillFiles=()=>operation<BillFile[]>('readonly',s=>s.getAll())
export const getBillFile=(id:string)=>operation<BillFile|undefined>('readonly',s=>s.get(id))
export const putBillFile=(f:BillFile)=>operation('readwrite',s=>s.put(f))
export const deleteBillFile=(id:string)=>operation('readwrite',s=>s.delete(id))
export const clearBillFiles=()=>operation('readwrite',s=>s.clear())
export async function readLogo(file:File):Promise<string>{
 if(!['image/png','image/jpeg'].includes(file.type)||file.size>8*1024*1024)throw Error('Select a PNG or JPG below 8 MB.')
 const url=URL.createObjectURL(file);try{const img=new Image();img.src=url;await img.decode();const scale=Math.min(1,400/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);c.getContext('2d')!.drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/webp',.9)}finally{URL.revokeObjectURL(url)}
}
