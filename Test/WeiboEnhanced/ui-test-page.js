'use strict';
const fs=require('fs'),vm=require('vm'),{parseHTML}=require('linkedom');
const html=fs.readFileSync('settings-built.html','utf8'),handler=fs.readFileSync('settings-api-v3.js','utf8');
const api='https://api.weibo.cn/minis-enhanced-v2/config';
async function page(initial={},state={}){
 const {window}=parseHTML(html),document=window.document;
 state.value??=initial;state.posts??=[];state.log??=[];
 const prefs={valueForKey:key=>key.endsWith('.v3')?JSON.stringify(state.value):null,setValueForKey:value=>{if(state.failWrite)return false;state.value=JSON.parse(value);return true;}};
 const fetch=async(url,o={})=>{
  if(url!==api)throw Error('Unexpected API');const method=o.method||'GET';state.log.push(method);
  if(method==='POST')state.posts.push(JSON.parse(o.body));
  if(state.pausePost&&method==='POST')await state.pausePost;
  if(state.failRead&&method==='GET')throw Error('模拟断线');
  let response;vm.runInNewContext(handler,{$request:{url,method,headers:o.headers,body:o.body},$prefs:prefs,$done:v=>response=v});
  const text=state.staleRead&&method==='GET'?JSON.stringify({ok:true,schemaVersion:3,config:state.staleRead}):response.body;
  return {ok:response.status.startsWith('HTTP/1.1 200'),text:async()=>text};
 };
 const ctx=vm.createContext({document,window,console,AbortController,setTimeout,clearTimeout,TextEncoder,confirm:()=>state.confirm!==false,fetch});
 const run=s=>vm.runInContext(s,ctx);
 run(html.match(/<script>([\s\S]*)<\/script>/)[1]);await tick();
 return {document,ctx,run,state,stored:()=>state.value,posts:()=>state.posts.length,flush:async()=>{run('clearTimeout(timer)');await run('flush()');},load:()=>run('load()')};
}
const tick=(ms=0)=>new Promise(r=>setTimeout(r,ms));
module.exports={page,tick};
