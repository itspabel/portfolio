import{Icon as __Ic}from"./ui-icons.js";import{m as e,o as t}from"./index-CuMPyyg_-v2.js";import{r as s}from"./profile-Ch4qwOkW-v2.js";var u=e(),d=t(),ACC=[`var(--accent-primary)`,`var(--accent-secondary)`,`var(--accent-sage)`,`var(--accent-amber)`,`var(--accent-primary)`],CSS=`
.sk{--sk-w:300px}
.sk-board{display:grid;grid-template-columns:1fr;gap:28px;margin-top:40px}
.sk-tabs{display:flex;gap:6px;overflow-x:auto;scroll-snap-type:x proximity;margin:0 -16px;padding:2px 16px 10px;scrollbar-width:none}
.sk-tabs::-webkit-scrollbar{display:none}
.sk-tab{scroll-snap-align:start;flex:none;display:flex;align-items:baseline;gap:10px;padding:10px 14px;border:1px solid var(--border-subtle);border-radius:8px;background:transparent;color:var(--text-secondary);font:inherit;font-size:.9rem;font-weight:500;cursor:pointer;white-space:nowrap;transition:color .15s,border-color .15s,background-color .15s}
.sk-tab:hover{color:var(--text-primary);border-color:var(--border-strong)}
.sk-tab[aria-selected=true]{color:var(--text-primary);border-color:var(--sk-c);background:var(--bg-surface)}
.sk-tab:focus-visible{outline:2px solid var(--accent-primary);outline-offset:2px}
.sk-n{font-family:var(--font-mono);font-size:.72rem;color:var(--text-muted);font-variant-numeric:tabular-nums}
.sk-panel{min-width:0;animation:sk-in .22s ease-out both}
.sk-panel:focus-visible{outline:2px solid var(--accent-primary);outline-offset:6px;border-radius:4px}
.sk-h{font-family:var(--font-display);font-weight:600;letter-spacing:-.01em;line-height:1.1;font-size:clamp(1.75rem,4.2vw,2.5rem);color:var(--text-primary);margin:0}
.sk-sum{margin:14px 0 0;max-width:46ch;font-size:1.02rem;line-height:1.65;color:var(--text-secondary)}
.sk-list{list-style:none;margin:28px 0 0;padding:0;display:grid;grid-template-columns:1fr;border-top:1px solid var(--border-subtle)}
.sk-list li{display:grid;grid-template-columns:2.2rem 1fr;align-items:baseline;padding:13px 0;border-bottom:1px solid var(--border-subtle);font-size:.97rem;font-weight:500;color:var(--text-primary);line-height:1.4}
.sk-note{margin:28px 0 0;padding:2px 0 2px 18px;border-left:3px solid var(--sk-c);max-width:52ch;font-family:var(--font-display);font-style:italic;font-size:1.08rem;line-height:1.6;color:var(--text-secondary)}
@keyframes sk-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@media (min-width:640px){.sk-list{grid-template-columns:1fr 1fr;column-gap:36px}.sk-tabs{margin:0 -24px;padding:2px 24px 10px}}
@media (min-width:900px){
.sk-board{grid-template-columns:var(--sk-w) minmax(0,1fr);gap:56px;align-items:start}
.sk-tabs{flex-direction:column;overflow:visible;margin:0!important;padding:0!important;gap:0;border-top:1px solid var(--border-subtle);position:sticky;top:96px}
.sk-tab{border:0;border-bottom:1px solid var(--border-subtle);border-radius:0;padding:16px 4px 16px 18px;font-size:1rem;position:relative;background:transparent!important;white-space:normal}
.sk-tab::before{content:"";position:absolute;left:0;top:-1px;bottom:-1px;width:3px;background:var(--sk-c);transform:scaleY(0);transition:transform .18s ease-out}
.sk-tab[aria-selected=true]::before{transform:scaleY(1)}
.sk-tab:focus-visible{outline-offset:-2px}
}
@media (prefers-reduced-motion:reduce){.sk-panel{animation:none}.sk-tab,.sk-tab::before{transition:none}}
`;function p(){let[a,o]=(0,u.useState)(s[0].id),c=s.findIndex(x=>x.id===a),r=s[c<0?0:c],k=ACC[(c<0?0:c)%ACC.length],h=x=>{let l=s.length,n=c;if(x.key===`ArrowRight`||x.key===`ArrowDown`)n=(c+1)%l;else if(x.key===`ArrowLeft`||x.key===`ArrowUp`)n=(c-1+l)%l;else if(x.key===`Home`)n=0;else if(x.key===`End`)n=l-1;else return;x.preventDefault();o(s[n].id);let b=document.getElementById(`skill-tab-`+s[n].id);b&&b.focus()};return(0,d.jsxs)(`section`,{id:`skills`,className:`sk relative overflow-hidden border-b border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24`,children:[(0,d.jsx)(`style`,{children:CSS}),(0,d.jsxs)(`div`,{className:`relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8`,children:[(0,d.jsxs)(`div`,{className:`max-w-2xl`,children:[(0,d.jsx)(`p`,{className:`text-xs font-medium tracking-wide text-[var(--accent-primary)]`,children:(0,d.jsxs)(`span`,{className:`inline-flex items-center gap-2`,children:[(0,d.jsx)(__Ic,{name:`wrench`,size:15}),`Skills`]})}),(0,d.jsx)(`h2`,{className:`mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]`,children:`What I work with`}),(0,d.jsx)(`p`,{className:`mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]`,children:`Five areas, from web pages to phone cameras. Pick one.`})]}),(0,d.jsxs)(`div`,{className:`sk-board`,style:{"--sk-c":k},children:[(0,d.jsx)(`div`,{className:`sk-tabs`,role:`tablist`,"aria-label":`Skill areas`,"aria-orientation":`vertical`,onKeyDown:h,children:s.map((x,i)=>(0,d.jsxs)(`button`,{id:`skill-tab-`+x.id,type:`button`,role:`tab`,"aria-selected":x.id===r.id,"aria-controls":`skill-panel`,tabIndex:x.id===r.id?0:-1,onClick:()=>o(x.id),style:{"--sk-c":ACC[i%ACC.length]},className:`sk-tab`,children:[(0,d.jsx)(`span`,{className:`sk-n`,children:String(i+1).padStart(2,`0`)}),(0,d.jsx)(`span`,{children:x.title})]},x.id))}),(0,d.jsxs)(`div`,{id:`skill-panel`,role:`tabpanel`,"aria-labelledby":`skill-tab-`+r.id,tabIndex:0,className:`sk-panel`,children:[(0,d.jsx)(`h3`,{className:`sk-h`,children:r.title}),(0,d.jsx)(`p`,{className:`sk-sum`,children:r.summary}),(0,d.jsx)(`ul`,{className:`sk-list`,children:r.items.map((x,i)=>(0,d.jsxs)(`li`,{children:[(0,d.jsx)(`span`,{className:`sk-n`,"aria-hidden":`true`,children:String(i+1).padStart(2,`0`)}),(0,d.jsx)(`span`,{children:x})]},x))}),(0,d.jsx)(`p`,{className:`sk-note`,children:r.focusNotes})]},r.id)]})]})]})}export{p as SkillsSection};
