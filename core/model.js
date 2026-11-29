import {object,str,bool,id,unique,lang,readBackup,mergeItems,createStore} from './storage.js';
export const COLORS=['sand','rose','sage','lilac','blue'];
export const MAX_SESSIONS=200,MAX_TABS=300;
export function safeURL(value){str(value,8192,false);let u;try{u=new URL(value);}catch{throw new Error('invalid-url');}if(!['http:','https:'].includes(u.protocol)||u.username||u.password)throw new Error('invalid-url');return u.href;}
export function tab(v){object(v);return {url:safeURL(v.url),title:str(v.title??'',512),pinned:bool(v.pinned??false)};}
export function session(v){object(v);if(!COLORS.includes(v.color)||!Array.isArray(v.tabs)||!v.tabs.length||v.tabs.length>MAX_TABS)throw new Error('invalid');return {id:id(v.id),name:str(v.name,120,false).trim(),color:v.color,favorite:bool(v.favorite),tabs:v.tabs.map(tab),updated:str(v.updated,40,false)};}
export function initial(){return {language:'en',sessions:[]};}
export function validate(v){object(v);if(!Array.isArray(v.sessions)||v.sessions.length>MAX_SESSIONS)throw new Error('invalid');return {language:lang(v.language),sessions:unique(v.sessions.map(session))};}
export function collectTabs(raw){const tabs=[];let skipped=0;for(const t of raw){try{if(t.incognito||!Number.isInteger(t.id)||!t.url)throw Error();const item=tab({url:t.url,title:(t.title||t.url).slice(0,512),pinned:!!t.pinned});if(tabs.length>=MAX_TABS)throw Error();tabs.push({...item,id:t.id});}catch{skipped++;}}return {tabs,skipped};}
export function matches(s,q){q=q.trim().toLocaleLowerCase();return !q||[s.name,...s.tabs.flatMap(t=>[t.title,t.url])].some(v=>v.toLocaleLowerCase().includes(q));}
export function reorder(items,from,to){const a=items.findIndex(s=>s.id===from),b=items.findIndex(s=>s.id===to);if(a<0||b<0)throw new Error('not-found');if(a!==b)items.splice(b,0,items.splice(a,1)[0]);}
export function createService(api,newId=()=>crypto.randomUUID(),now=()=>new Date().toISOString()){
  const tx=createStore(api.storage.local,'tabshelf',initial,validate);
  const winId=async n=>{if(!Number.isInteger(n)||n<0)throw new Error('invalid');const w=await api.windows.get(n);if(w.incognito||w.type!=='normal')throw new Error('forbidden');return w.id;};
  return async m=>{object(m);
    if(m.type==='snapshot'){const windowId=await winId(m.windowId);return collectTabs(await api.tabs.query({windowId}));}
    if(m.type==='restore'){
      const s=await tx(state=>{const item=state.sessions.find(x=>x.id===id(m.id));if(!item)throw new Error('not-found');return {value:item};});
      const target=await winId(m.windowId);if(!['current','new'].includes(m.where))throw new Error('invalid');
      let opened=0,failed=0,destination=target;
      // A new window is created only with the first saved HTTP(S) link. Existing tabs are never removed.
      if(m.where==='new'){
        const w=await api.windows.create({url:s.tabs[0].url,incognito:false,focused:true});destination=w.id;opened=1;
        if(s.tabs[0].pinned&&w.tabs?.[0]?.id!==undefined){try{await api.tabs.update(w.tabs[0].id,{pinned:true});}catch{/* URL was opened; pin is best effort. */}}
      }
      for(const t of s.tabs.slice(opened)){try{await api.tabs.create({windowId:destination,url:t.url,pinned:t.pinned,active:false});opened++;}catch{failed++;}}
      return {opened,failed};
    }
    return tx(state=>{
      const list=state.sessions,find=()=>{const s=list.find(x=>x.id===id(m.id));if(!s)throw new Error('not-found');return s;};
      let result;
      switch(m.type){
        case 'get':return {value:state};
        case 'language':state.language=lang(m.language);break;
        case 'save':{if(list.length>=MAX_SESSIONS)throw new Error('limit');const s=session({id:newId(),name:m.name,color:m.color,favorite:false,tabs:m.tabs,updated:now()});list.unshift(s);break;}
        case 'edit':{const s=find();const fresh=session({...s,name:m.name,color:m.color,tabs:m.tabs,updated:now()});list[list.indexOf(s)]=fresh;break;}
        case 'favorite':find().favorite=bool(m.value);break;
        case 'delete':list.splice(list.indexOf(find()),1);break;
        case 'move':reorder(list,id(m.id),id(m.to));break;
        case 'import':{const b=readBackup(m.backup,'TabShelf',validate);result=mergeItems(list,b.sessions,newId,MAX_SESSIONS);break;}
        default:throw new Error('invalid');
      }
      return {write:true,value:{state,result}};
    });
  };
}
