'use strict';
const sections = [{id:'home', title:'首页', rows:[
  {id:'hideFeedAds',label:'屏蔽推荐流广告',default:true},
  {id:'hideLiveTab',label:'隐藏直播频道入口',default:true}
]},{id:'launch',title:'启动',rows:[{id:'hideSplashAds',label:'屏蔽开屏广告（实验）',default:true}]},{id:'media',title:'保存',rows:[{id:'hideImageWatermark',label:'保存图片不加水印（实验）',default:true},{id:'hideLivePhotoWatermark',label:'保存实况不加水印（实验）',default:true}]},{id:'search',title:'搜索',rows:[
  {id:'hideSearchAds',label:'屏蔽搜索广告',default:true},
  {id:'hideSearchC2c',label:'屏蔽带价商品笔记',detail:'仅识别带价格的个人交易卡',default:true},
  {id:'hideSearchLive',label:'屏蔽搜索直播卡',default:true},
  {id:'hideGuessSearch',label:'隐藏猜你想搜',default:true}
]}];
const schema={sections};
const rows=sections.flatMap(s=>s.rows);
const defaults={schemaVersion:1,...Object.fromEntries(rows.map(r=>[r.id,r.default]))};
const key='minis.xhs.panel.test.v1';
const webOrigin='https://www.xiaohongshu.com';
const base='/minis-xhs-test/settings';
const limit=1024;
const html="<!doctype html>\n<html lang=\"zh-CN\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n<meta name=\"color-scheme\" content=\"light dark\">\n<title>净化设置</title>\n<style>\n:root{color-scheme:light dark;--bg:#f4f4f8;--card:#fff;--ink:#18181e;--muted:#626270;--line:#e7e7ef;--accent:#c62948;--tint:#ffe9ee;--track:#adaeb9;--good:#17633d;--bad:#a3263b;font:16px/1.45 -apple-system,BlinkMacSystemFont,\"PingFang SC\",sans-serif}\n@media(prefers-color-scheme:dark){:root{--bg:#101014;--card:#1d1d25;--ink:#f5f4fa;--muted:#b4b3c1;--line:#343440;--accent:#ff91a4;--tint:#422633;--track:#636374;--good:#93dfad;--bad:#ff9aaf}}\n*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink)}button,input{font:inherit}button{color:inherit;cursor:pointer}button:disabled{cursor:default;opacity:.5}:focus-visible{outline:2px solid var(--accent);outline-offset:2px}[hidden]{display:none!important}\n.wrap{max-width:640px;margin:auto;padding-inline:max(16px,env(safe-area-inset-left)) max(16px,env(safe-area-inset-right))}\n.top{border-bottom:1px solid var(--line);background:var(--card);padding-top:env(safe-area-inset-top)}.bar{display:flex;justify-content:space-between;align-items:center;min-height:50px;gap:10px}.brand{font-size:13px;font-weight:720;letter-spacing:.05em;display:flex;align-items:center;gap:7px}.brand:before{content:\"\";width:8px;height:8px;border-radius:100%;background:var(--accent)}.back,.save,.action{border:0;background:transparent;min-height:44px;padding:0 8px;color:var(--accent);font-weight:650}.back{padding-left:0}.save{padding-right:0}.save-note{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}\nmain.wrap{padding-top:22px;padding-bottom:calc(28px + env(safe-area-inset-bottom))}.hero{margin:0 3px 17px}h1{font-size:clamp(26px,7vw,34px);line-height:1.18;letter-spacing:-.035em;overflow-wrap:anywhere;margin:0}p{margin:0}.subtitle{font-size:13px;color:var(--muted);margin-top:6px}.state:not(:has(.badge:not([hidden]),.message:not(:empty),button:not([hidden]))){display:none}.state{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:11px}.badge{font-size:12px;border-radius:999px;background:var(--tint);color:var(--accent);padding:3px 9px;font-weight:650}.message{font-size:13px;color:var(--muted);overflow-wrap:anywhere}.message[data-tone=\"good\"]{color:var(--good)}.message[data-tone=\"error\"]{color:var(--bad)}\n.search{width:100%;height:44px;border:1px solid var(--line);border-radius:12px;padding:0 12px 0 37px;background:var(--card);color:var(--ink)}.search::placeholder{color:var(--muted)}.searchbox{display:block;position:relative;margin-bottom:16px}.searchbox svg{position:absolute;left:12px;top:13px;width:18px;height:18px;color:var(--muted);pointer-events:none}\n.group{margin:0 0 17px}.heading{margin:0 12px 6px;color:var(--muted);font-size:12px;font-weight:650;letter-spacing:.07em}.list{border:1px solid var(--line);background:var(--card);border-radius:13px;padding:0 12px}.row{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:46px;padding:8px 0;width:100%;text-align:left;background:none;border:0}.row+.row{border-top:1px solid var(--line)}.copy{min-width:0;overflow-wrap:anywhere}.name{display:block;font-weight:570}.detail,.meta{display:block;color:var(--muted);font-size:12px}.detail{margin-top:2px}.tail{display:flex;align-items:center;gap:9px;flex:none}.chevron{color:var(--muted);font-size:21px;line-height:1}.toggle{-webkit-appearance:none;appearance:none;background:var(--track);border:0;border-radius:999px;width:44px;height:25px;margin:0;position:relative;flex:none;cursor:pointer}.toggle:before{content:\"\";position:absolute;top:3px;left:3px;width:19px;height:19px;background:#fff;border-radius:50%;box-shadow:0 1px 3px #0004;transition:transform .15s}.toggle:checked{background:#c62948}.toggle:checked:before{transform:translateX(19px)}.toggle:disabled{opacity:.6}.row:has(.toggle){cursor:pointer}\n.empty{border:1px solid var(--line);border-radius:13px;background:var(--card);padding:16px;color:var(--muted);font-size:14px}.reset{padding:0 12px;color:var(--bad)}.hint{font-size:12px;color:var(--muted);padding:0 12px}.foot{margin-top:8px}dialog{width:min(360px,calc(100% - 32px));border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:17px;padding:18px}dialog::backdrop{background:#0007}dialog h2{font-size:18px;margin:0 0 8px}dialog p{font-size:14px;color:var(--muted)}.dialog-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:10px}@media(prefers-reduced-motion:reduce){.toggle:before{transition:none}}\n</style>\n</head>\n<body>\n<header class=\"top\"><div class=\"wrap bar\">\n<button id=\"back\" class=\"back\" type=\"button\" hidden>‹ 设置首页</button>\n\n</div></header>\n<main class=\"wrap\">\n<div class=\"hero\">\n<h1 id=\"title\" tabindex=\"-1\">净化设置</h1>\n<div class=\"state\"><span id=\"badge\" class=\"badge\" hidden></span><span id=\"message\" class=\"message\" role=\"status\" aria-live=\"polite\"></span><button id=\"retrySave\" class=\"action\" type=\"button\" hidden>重试</button></div>\n</div>\n<label id=\"searchbox\" class=\"searchbox\" hidden><svg viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" aria-hidden=\"true\"><circle cx=\"8.3\" cy=\"8.3\" r=\"5.5\"/><path d=\"m12.5 12.5 4.4 4.4\"/></svg><span class=\"save-note\">搜索设置</span><input id=\"search\" class=\"search\" type=\"search\" placeholder=\"搜索分区或开关\" autocomplete=\"off\"></label>\n<div id=\"content\" aria-busy=\"true\"></div>\n<footer id=\"foot\" class=\"foot\" hidden><button id=\"reset\" class=\"action reset\" type=\"button\">恢复全部默认值</button></footer>\n</main>\n<dialog id=\"confirm\" aria-labelledby=\"confirm-heading\" aria-describedby=\"confirm-copy\">\n<form method=\"dialog\"><h2 id=\"confirm-heading\">恢复全部默认值？</h2><p id=\"confirm-copy\">确认后将恢复默认设置并自动保存。</p><div class=\"dialog-actions\"><button class=\"action\" value=\"cancel\" autofocus>取消</button><button class=\"action reset\" value=\"reset\">恢复默认值</button></div></form>\n</dialog>\n<script>\n(() => {\n  'use strict';\n  const $ = id => document.getElementById(id);\n  const base = location.pathname.replace(/\\/$/, '');\n  const endpoint = `${base}/config`;\n  const preview = ['minis:', 'file:'].includes(location.protocol);\n  const storageKey = `xhs.settings.draft.auto.v1:${base}`;\n  let sections = [], rows = [], saved, draft, busy = false;\n  let failed = false;\n  let status = '', tone = '';\nconst example = {\"ok\":true,\"schema\":{\"sections\":[{\"id\":\"home\",\"title\":\"首页\",\"rows\":[{\"id\":\"hideFeedAds\",\"label\":\"屏蔽推荐流广告\",\"default\":true},{\"id\":\"hideLiveTab\",\"label\":\"隐藏直播频道入口\",\"default\":true}]},{\"id\":\"launch\",\"title\":\"启动\",\"rows\":[{\"id\":\"hideSplashAds\",\"label\":\"屏蔽开屏广告（实验）\",\"default\":true}]},{\"id\":\"media\",\"title\":\"保存\",\"rows\":[{\"id\":\"hideImageWatermark\",\"label\":\"保存图片不加水印（实验）\",\"default\":true},{\"id\":\"hideLivePhotoWatermark\",\"label\":\"保存实况不加水印（实验）\",\"default\":true}]},{\"id\":\"search\",\"title\":\"搜索\",\"rows\":[{\"id\":\"hideSearchAds\",\"label\":\"屏蔽搜索广告\",\"default\":true},{\"id\":\"hideSearchC2c\",\"label\":\"屏蔽带价商品笔记\",\"detail\":\"仅识别带价格的个人交易卡\",\"default\":true},{\"id\":\"hideSearchLive\",\"label\":\"屏蔽搜索直播卡\",\"default\":true},{\"id\":\"hideGuessSearch\",\"label\":\"隐藏猜你想搜\",\"default\":true}]}]},\"config\":{\"schemaVersion\":1,\"hideFeedAds\":true,\"hideLiveTab\":true,\"hideSplashAds\":true,\"hideImageWatermark\":true,\"hideLivePhotoWatermark\":true,\"hideSearchAds\":true,\"hideSearchC2c\":true,\"hideSearchLive\":true,\"hideGuessSearch\":true}};\n\n  function el(tag, className, text) {\n    const node = document.createElement(tag);\n    if (className) node.className = className;\n    if (text !== undefined) node.textContent = text;\n    return node;\n  }\n  function own(obj,key) { return Object.prototype.hasOwnProperty.call(obj,key); }\n  function readConfig(config, list) {\n    if (!config || config.schemaVersion !== 1 || list.some(row => !own(config,row.id) || typeof config[row.id] !== 'boolean')) {\n      throw new Error('配置格式无效。');\n    }\n    return Object.fromEntries(list.map(row => [row.id,config[row.id]]));\n  }\n  function read(data) {\n    const source = data.schema?.sections;\n    if (!Array.isArray(source)) throw new Error('未获取到有效的分区。');\n    const validString = value => typeof value === 'string' && value.trim().length && !/[\\uD800-\\uDBFF](?![\\uDC00-\\uDFFF])|(?<![\\uD800-\\uDBFF])[\\uDC00-\\uDFFF]/.test(value);\n    const ids = new Set(), keys = new Set(['schemaVersion']);\n    for (const section of source) {\n      if (!section || !validString(section.id) || ids.has(section.id) || !validString(section.title) || !Array.isArray(section.rows)) throw new Error('分区格式无效。');\n      ids.add(section.id);\n      for (const row of section.rows) {\n        if (!row || !validString(row.id) || keys.has(row.id) || !validString(row.label) || typeof row.default !== 'boolean' || (row.detail !== undefined && typeof row.detail !== 'string')) throw new Error('开关格式无效。');\n        keys.add(row.id);\n      }\n    }\n    const list = source.flatMap(section => section.rows);\n    return {sections:source,rows:list,values:readConfig(data.config,list)};\n  }\n  async function request(options) {\n    const response = await fetch(endpoint,{cache:'no-store',credentials:'omit',...options});\n    const data = await response.json().catch(() => null);\n    if (!response.ok || data?.ok !== true) {\n      throw new Error(typeof data?.error === 'string' && data.error ? data.error : `接口不可用（HTTP ${response.status}）。`);\n    }\n    return data;\n  }\n  // Only store changed keys; newly read values for untouched keys stay current on reload.\n  function persist() {\n    if (preview) return;\n    const changes = rows.filter(row => draft[row.id] !== saved[row.id]);\n    try {\n      if (changes.length) sessionStorage.setItem(storageKey,JSON.stringify(Object.fromEntries(changes.map(row => [row.id,draft[row.id]]))));\n      else sessionStorage.removeItem(storageKey);\n    } catch (_) { /* In-memory draft still works while navigating the panel. */ }\n  }\n  function restore() {\n    if (preview) return;\n    try {\n      const patch = JSON.parse(sessionStorage.getItem(storageKey));\n      if (patch && typeof patch === 'object') for (const row of rows) {\n        if (own(patch,row.id) && typeof patch[row.id] === 'boolean') draft[row.id] = patch[row.id];\n      }\n    } catch (_) { /* Storage may be unavailable. */ }\n  }\n  function feedback(text = '', kind = '') {\n    status = text; tone = kind;\n    update();\n  }\n  function update() {\n    $('badge').hidden = !preview;\n    $('badge').textContent = '预览';\n    $('message').textContent = status;\n    $('message').dataset.tone = tone;\n    $('retrySave').hidden = !failed || busy;\n    $('reset').disabled = busy;\n    $('content').setAttribute('aria-busy',String(busy));\n    for (const toggle of $('content').querySelectorAll('.toggle')) toggle.disabled = busy;\n  }\n  function route() {\n    const match = location.hash.match(/^#section\\/(.+)$/);\n    if (!match) return;\n    try { return sections.find(section => section.id === decodeURIComponent(match[1])); } catch (_) { /* Invalid bookmark, use home. */ }\n  }\n  function group(root,title) {\n    const region = el('section','group');\n    if (title) region.append(el('h2','heading',title));\n    const list = el('div','list');\n    region.append(list); root.append(region);\n    return list;\n  }\n  function switchRow(list,row) {\n    const label = el('label','row');\n    const copy = el('span','copy');\n    const name = el('span','name',row.label);\n    name.id = `option-${rows.indexOf(row)}`;\n    copy.append(name);\n    const toggle = el('input','toggle');\n    toggle.type = 'checkbox'; toggle.setAttribute('role','switch');\n    toggle.setAttribute('aria-labelledby',name.id);\n    if (row.detail) {\n      const detail = el('span','detail',row.detail);\n      detail.id = `${name.id}-detail`; copy.append(detail);\n      toggle.setAttribute('aria-describedby',detail.id);\n    }\n    toggle.checked = draft[row.id];\n    toggle.addEventListener('change',() => {\n      draft[row.id] = toggle.checked; persist(); void save();\n    });\n    label.append(copy,toggle); list.append(label);\n  }\n  function linkRow(list,section) {\n    const button = el('button','row'); button.type = 'button';\n    const tail = el('span','tail');\n    const arrow = el('span','chevron','›'); arrow.setAttribute('aria-hidden','true');\n    tail.append(arrow);\n    button.append(el('span','name',section.title),tail);\n    button.addEventListener('click',() => { location.hash = `section/${encodeURIComponent(section.id)}`; });\n    list.append(button);\n  }\n  function render(focusTitle = false) {\n    const section = route();\n    $('back').hidden = !section;\n    $('back').parentElement.parentElement.hidden = !section;\n    $('title').textContent = section ? section.title : '净化设置';\n    document.title = section ? `${section.title} · 小红书设置` : '净化设置';\n    $('searchbox').hidden = Boolean(section) || !draft;\n    $('foot').hidden = Boolean(section) || !draft || !rows.length;\n    const root = $('content'); root.replaceChildren();\n    if (!draft) {\n      const empty = el('div','empty',busy ? '正在读取配置…' : '暂时无法显示设置。');\n      if (!busy) {\n        const retry = el('button','action','重新读取'); retry.type = 'button';\n        retry.addEventListener('click',load); empty.append(retry);\n      }\n      root.append(empty);\n    } else if (section) {\n      if (section.rows.length) {\n        const list = group(root);\n        section.rows.forEach(row => switchRow(list,row));\n      } else root.append(el('p','empty','此分区暂无可修改的开关。'));\n    } else {\n      const query = $('search').value.trim().toLocaleLowerCase();\n      if (!query) {\n        if (sections.length) {\n          const list = group(root); sections.forEach(item => linkRow(list,item));\n        } else root.append(el('p','empty','暂无可修改的设置。'));\n      } else {\n        const matches = text => text.toLocaleLowerCase().includes(query);\n        for (const item of sections) {\n          const titleMatch = matches(item.title);\n          const result = item.rows.filter(row => titleMatch || matches(row.label) || matches(row.detail || ''));\n          if (!titleMatch && !result.length) continue;\n          const list = group(root,item.title); linkRow(list,item);\n          result.forEach(row => switchRow(list,row));\n        }\n        if (!root.firstChild) root.append(el('p','empty','没有找到匹配的设置。'));\n      }\n    }\n    update();\n    if (focusTitle) { window.scrollTo(0,0); $('title').focus({preventScroll:true}); }\n  }\n  async function load() {\n    busy = true; feedback(); render();\n    try {\n      ({sections,rows,values:saved} = read(preview ? example : await request()));\n      draft = {...saved}; restore(); persist();\n    } catch (error) {\n      feedback(`读取失败：${error.message}`,'error');\n    } finally { busy = false; render(); }\n    if(draft) void save();\n  }\n  async function save() {\n    if (preview || busy || !draft || (!failed && !rows.some(row => draft[row.id] !== saved[row.id]))) return;\n    failed = false;\n    const submitted = {...draft};\n    busy = true; feedback('正在保存…');\n    let accepted = false;\n    try {\n      const response = await request({method:'POST',headers:{'Content-Type':'application/json','X-Minis-XHS-Settings':'1'},body:JSON.stringify({schemaVersion:1,...submitted})});\n      accepted = true;\n      readConfig(response.config,rows);\n\n      const actual = read(await request());\n      if (actual.rows.length !== rows.length || rows.some(row => !own(actual.values,row.id))) throw new Error('设置项目发生变化，请刷新页面后核对。');\n      saved = actual.values;\n      persist();\n      if (rows.some(row => saved[row.id] !== submitted[row.id])) throw new Error('读回的值与提交值不一致。');\n      feedback();\n    } catch (error) {\n      failed = true;\n      feedback(`${accepted ? '未能确认保存' : '保存失败'}：${error.message}`,'error');\n    } finally { busy = false; update(); }\n  }\n  $('search').addEventListener('input',() => render());\n  $('back').addEventListener('click',() => { location.hash = 'home'; });\n  $('retrySave').addEventListener('click',save);\n  $('reset').addEventListener('click',() => { $('confirm').returnValue = ''; $('confirm').showModal(); });\n  $('confirm').addEventListener('close',() => {\n    if ($('confirm').returnValue !== 'reset') return;\n    draft = Object.fromEntries(rows.map(row => [row.id,row.default]));\n    persist(); render(); void save();\n  });\n  window.addEventListener('hashchange',() => render(true));\n  load();\n})();\n</script>\n</body>\n</html>\n";
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const object=o=>o!==null && typeof o==='object' && !Array.isArray(o);
function config(raw, legacy=false) {
  if(typeof raw!=='string'||raw.length>limit||!/^[\x09\x0a\x0d\x20-\x7e]+$/.test(raw)) throw Error('配置超出限制或格式不正确');
  const value=JSON.parse(raw);
  if(legacy&&object(value)&&value.schemaVersion===1) {
    const count=Object.keys(value).length-1;
    // Prior schemas contain the first 2–5 rows or all 8 pre-trending rows.
    if(((count>=2&&count<=5)||count===8)&&rows.slice(0,count).every(r=>own(value,r.id))) {
      for(const r of rows.slice(count)) value[r.id]=r.default;
    }
  }
  if(!object(value)||value.schemaVersion!==1||Object.keys(value).length!==Object.keys(defaults).length||rows.some(r=>!own(value,r.id)||typeof value[r.id]!=='boolean')) throw Error('配置字段或类型不正确');
  return {schemaVersion:1,...Object.fromEntries(rows.map(r=>[r.id,value[r.id]]))};
}
function stored() {
  const raw=$prefs.valueForKey(key);
  return raw===null||raw===undefined ? {...defaults} : config(raw,true);
}
function replaceList(list, remove, apply) {
  if(!Array.isArray(list)||!list.every(object)) return false;
  const kept=list.filter(e=>!remove(e));
  if(!kept.length||kept.length===list.length) return false;
  apply(kept); return true;
}
function filter(path,body,c) {
  const root=JSON.parse(body);
  if(!object(root)||root.success!==true||root.code!==0) return;
  const d=root.data;
  let changed=false;
  if(/^\/api\/sns\/v\d+\/homefeed$/.test(path)) {
    if(c.hideFeedAds) changed=replaceList(d,e=>e.is_ads===true,v=>{root.data=v;});
  } else if(/^\/api\/sns\/v\d+\/homefeed\/categories$/.test(path)&&object(d)&&c.hideLiveTab) {
    changed=replaceList(d.categories,e=>e.oid==='homefeed.live',v=>{d.categories=v;});
  }
  if(changed) return JSON.stringify(root);
}
function search(body,c) {
  const root=JSON.parse(body);
  if(root?.success!==true||root.code!==0||!object(root.data)) return;
  const changed=replaceList(root.data.items,e=>{
    if(e.model_type==='ads') return c.hideSearchAds&&object(e.ads);
    if(e.model_type==='live') return c.hideSearchLive&&object(e.live)&&object(e.live_room_info);
    const recommend=e.note?.recommend;
    // The list exposes a priced C2C card, not a fulfillment method.
    return c.hideSearchC2c&&e.model_type==='note'&&recommend?.type==='c2c_icon'&&
      typeof recommend.suffix==='string'&&/^¥[0-9]+(?:\.[0-9]+)?$/.test(recommend.suffix);
  },items=>{root.data.items=items;});
  if(changed) return JSON.stringify(root);
}
function guessSearch(body) {
  const root=JSON.parse(body), d=root?.data, group=d?.data;
  if(root?.success!==true||root.code!==0||d?.template_info?.name!=='search_recommend_trending'||group?.type!=='trending'||group.title!=='猜你想搜'||!Array.isArray(group.queries)||!group.queries.length) return;
  group.queries=[];
  return JSON.stringify(root);
}
function splash(body) {
  const root=JSON.parse(body), d=root?.data;
  if(root?.success!==true||root.code!==0||!object(d)||!object(d.layout)||!Array.isArray(d.ads_groups)||!Array.isArray(d.bidding_ads)||!d.ads_groups.every(g=>object(g)&&Array.isArray(g.ads))) return;
  if(!d.bidding_ads.length&&!d.ads_groups.some(g=>g.ads.length)) return;
  d.ads_groups.forEach(g=>{if(g.ads.length) g.ads=[];});
  if(d.bidding_ads.length) d.bidding_ads=[];
  return JSON.stringify(root);
}
function imageSave(body,c) {
  const root=JSON.parse(body);
  if(root?.success!==true||root.code!==0||!Array.isArray(root.data)) return;
  let changed=false;
  const otherWatermarkKeys=['water_mask','watermark','water_mark'];
  for(const card of root.data) {
    if(!object(card)||!Array.isArray(card.note_list)) continue;
    for(const note of card.note_list) {
      if(note?.type!=='normal'||note.model_type!=='note'||!Array.isArray(note.images_list)||!note.images_list.length) continue;
      if(!note.images_list.every(object)) continue;
      const still=note.images_list.every(i=>!Object.keys(i).some(k=>/^live_?photo/i.test(k)&&i[k]));
      const live=!still&&note.images_list.every(i=>typeof i.live_photo_file_id==='string'&&i.live_photo_file_id.length>0&&object(i.live_photo)&&object(i.live_photo.media));
      if(!(still&&c.hideImageWatermark)&&!(live&&c.hideLivePhotoWatermark)) continue;
      const m=note.media_save_config;
      if(!object(m)||m.disable_save!==false||m.disable_watermark!==false||otherWatermarkKeys.some(k=>own(note,k)||own(m,k))) continue;
      m.disable_watermark=true;
      changed=true;
    }
  }
  if(changed) return JSON.stringify(root);
}
function sidebar(body) {
  const root=JSON.parse(body);
  if(root?.success!==true||root.code!==0) return;
  const page=root.data?.sideConfigPersonalPage;
  const list=page?.hierarchy?.structure?.body;
  const components=page?.componentConfig;
  const anchor='sidebar_config_community_rule', id='sidebar_config_minis_purify';
  if(!Array.isArray(list)||!list.every(x=>typeof x==='string')||!object(components)||own(components,id)||list.includes(id)||list.filter(x=>x===anchor).length!==1) return;
  const ref=components[anchor];
  const jump=ref?.trigger?.click;
  const icon=ref?.fields?.icon;
  if(ref?.type!=='sidebarListItem'||ref.tag!=='community_rule'||!Array.isArray(jump)||jump.length!==1||jump[0]?.type!=='jump'||jump[0]?.fields?.url!=='xhsdiscover://rn/community-pact/community-pact'||typeof icon?.light!=='string'||typeof icon?.dark!=='string') return;
  const gear=components.sidebar_config_setting;
  const alt=gear?.fields?.icon;
  const use=gear?.type==='sidebarBottomItem'&&typeof alt?.light==='string'&&typeof alt?.dark==='string'?alt:icon;
  components[id]={tag:'minis_purify', type:ref.type, fields:{icon:{light:use.light,dark:use.dark},text:{zh:'净化设置',zh_tw:'淨化設定',en:'Content Filter Settings',key:'i18_sidebar_minis_purify'},redDot:{text:{}}},trigger:{click:[{type:'jump',fields:{url:'xhsdiscover://webview/'+webOrigin.slice('https://'.length)+base}}]}};
  list.splice(list.indexOf(anchor)+1,0,id);
  return JSON.stringify(root);
}

function reply(status,body,type='application/json; charset=utf-8') {
  return {status:`HTTP/1.1 ${status}`,headers:{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"},body:type.startsWith('application/json')?JSON.stringify(body):body};
}
function route(path,q,origin) {
  const method=(q.method||'GET').toUpperCase();
  const headers=Object.fromEntries(Object.entries(q.headers||{}).map(([k,v])=>[k.toLowerCase(),v]));
  if(path===base) return method==='GET'?reply('200 OK',html,'text/html; charset=utf-8'):reply('405 Method Not Allowed',{ok:false,error:'仅允许读取页面'});
  if(path!==base+'/config') return reply('404 Not Found',{ok:false,error:'地址不正确'});
  if(method==='GET') return reply('200 OK',{ok:true,schema,config:stored()});
  if(method!=='POST') return reply('405 Method Not Allowed',{ok:false,error:'方法不受支持'});
  if(!/^application\/json(?:\s*;|$)/i.test(headers['content-type']||'')||headers['x-minis-xhs-settings']!=='1'||(headers.origin&&headers.origin!==origin)) return reply('403 Forbidden',{ok:false,error:'只能从设置页保存'});
  let value;
  try {value=config(q.body);} catch(e){return reply('400 Bad Request',{ok:false,error:'配置格式不正确'});}
  const json=JSON.stringify(value);
  if($prefs.setValueForKey(json,key)!==true||$prefs.valueForKey(key)!==json) return reply('500 Internal Server Error',{ok:false,error:'本地写入或回读失败'});
  return reply('200 OK',{ok:true,config:value});
}
const url=$request.url||'';
const p=/^https:\/\/([^/?#]+)(\/[^?#]*)?(?:\?[^#]*)?$/.exec(url);
const local=/^http:\/\/127\.0\.0\.1:9999(\/minis-xhs-test\/settings(?:\/config)?)$/.exec(url);
const backendPath=local?.[1] || (!p && ($request.path===base || $request.path===base+'/config') ? $request.path : undefined);
const webPath=p?.[1]==='www.xiaohongshu.com'&&((p[2]===base&&/^(?:\?(?:isUnicomKing|themeType|sid|isOverseaData|isOverseaRegister|geoZone|countryCode|lang|xhs-statusbar-height|clientsource|platform)=[^&#\x00-\x20]*(?:&(?:isUnicomKing|themeType|sid|isOverseaData|isOverseaRegister|geoZone|countryCode|lang|xhs-statusbar-height|clientsource|platform)=[^&#\x00-\x20]*)*)?$/.test(url.slice((webOrigin+base).length)))||url===webOrigin+base+'/config') ? p[2] : undefined;
if(backendPath||webPath) {
  try {$done(route(webPath||backendPath,$request,webPath?webOrigin:'http://127.0.0.1:9999'));} catch(e) {$done(reply('500 Internal Server Error',{ok:false,error:'本地配置不可用，请检查脚本和配置'}));}
} else {
  let body;
  try {
    if(p&&typeof $response!=='undefined'&&Number($response.statusCode)===200&&typeof $response.body==='string') {
      let c;try {c=stored();} catch(e){c=null;}
      if(p[1]==='edith.xiaohongshu.com'&&p[2]==='/api/sns/v1/system/service/ui/config') body=sidebar($response.body);
      else if((c?.hideImageWatermark||c?.hideLivePhotoWatermark)&&p[1]==='edith.xiaohongshu.com'&&p[2]==='/api/sns/v1/note/imagefeed'&&$request.method==='GET') body=imageSave($response.body,c);
      else if(c?.hideSplashAds&&p[1]==='edith.xiaohongshu.com'&&p[2]==='/api/sns/v2/system_service/splash_config'&&$request.method==='GET') body=splash($response.body);
      else if(c?.hideGuessSearch&&p[1]==='edith.xiaohongshu.com'&&p[2]==='/api/sns/v4/search/trending'&&$request.method==='GET') body=guessSearch($response.body);
      else if((c?.hideSearchAds||c?.hideSearchC2c||c?.hideSearchLive)&&p[1]==='so.xiaohongshu.com'&&p[2]==='/api/sns/v10/search/notes'&&$request.method==='GET') body=search($response.body,c);
      else if(c&&p[1]==='rec.xiaohongshu.com') body=filter(p[2],$response.body,c);
    }
  } catch(e) {/* pass through */}
  $done(body===undefined?{}:{body});
}
