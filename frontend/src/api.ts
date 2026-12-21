/**
 * Future backend transport. The current demo deliberately never calls a server.
 * Implement adapters against the agreed backend contract before enabling live mode.
 * Authentication, authorization and plan enforcement belong to the backend.
 */
export const API_BASE_URL=import.meta.env.VITE_API_BASE_URL||''
export class ApiError extends Error {constructor(public status:number,message:string){super(message)}}
export async function apiRequest<T>(path:string,init:RequestInit={},token?:string):Promise<T>{
  if(!API_BASE_URL)throw new Error('Backend URL is not configured.')
  const headers=new Headers(init.headers);headers.set('Accept','application/json')
  if(init.body && !(init.body instanceof FormData))headers.set('Content-Type','application/json')
  if(token)headers.set('Authorization','Bearer '+token)
  const response=await fetch(API_BASE_URL.replace(/\/$/,'')+'/'+path.replace(/^\//,''),{...init,headers})
  if(!response.ok)throw new ApiError(response.status,'Request failed ('+response.status+')')
  if(response.status===204)return undefined as T
  return response.json() as Promise<T>
}
