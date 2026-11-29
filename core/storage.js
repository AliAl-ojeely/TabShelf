export const MAX_BYTES = 5_000_000;
export function guardSize(value) {
  if (new TextEncoder().encode(JSON.stringify(value)).length > MAX_BYTES) throw new Error('limit');
}
// One writer: every operation reads the latest persisted state inside the queue.
export function createStore(area, key, initial, validate) {
  let tail=Promise.resolve();
  return function transact(fn) {
    const work=tail.then(async()=>{
      const raw=(await area.get(key))[key];
      const state=raw===undefined?initial():validate(raw);
      const result=await fn(state);
      if (result?.write) {guardSize({app:'X'.repeat(16),version:1,data:state}); await area.set({[key]:state});}
      return result?.value;
    });
    tail=work.catch(()=>{}); return work;
  };
}
export function installListener(api, dispatch) {
  api.runtime.onMessage.addListener((message,sender,reply)=>{
    if(sender.id!==api.runtime.id || sender.tab?.incognito) {reply({ok:false,error:'forbidden'});return false;}
    Promise.resolve().then(()=>dispatch(message)).then(value=>reply({ok:true,value}),err=>reply({ok:false,error:typeof err?.message==='string'?err.message:'unknown'}));
    return true;
  });
}
export function str(value,max,empty=true) {
  if(typeof value!=='string'||value.length>max||(!empty&&!value.trim()))throw new Error('invalid'); return value;
}
export function object(v){if(!v||typeof v!=='object'||Array.isArray(v))throw new Error('invalid');return v;}
export function bool(v){if(typeof v!=='boolean')throw new Error('invalid');return v;}
export function id(v){if(typeof v!=='string'||! /^[a-zA-Z0-9_-]{1,100}$/.test(v))throw new Error('invalid');return v;}
export function unique(arr){if(new Set(arr.map(x=>x.id)).size!==arr.length)throw new Error('invalid');return arr;}
export function lang(v){if(v!=='en'&&v!=='ar')throw new Error('invalid');return v;}
export function readBackup(value,app,parse) {
  guardSize(value);object(value);if(value.app!==app||value.version!==1)throw new Error('invalid');return parse(value.data);
}
export function mergeItems(existing,incoming,newId,limit) {
  // Merge by ID; unchanged entries are skipped, conflicts get a new ID.
  let added=0,skipped=0;
  for(const item of incoming){
    const same=existing.find(e=>e.id===item.id);
    if(same && JSON.stringify(same)===JSON.stringify(item)){skipped++;continue;}
    if(existing.length>=limit)throw new Error('limit');
    const copy=structuredClone(item);if(same)copy.id=newId();existing.push(copy);added++;
  }
  return {added,skipped};
}
