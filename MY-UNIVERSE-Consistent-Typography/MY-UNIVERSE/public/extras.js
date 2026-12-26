// Additional tools, integrated with the existing workspace.
const extras={weather:'Weather',music:'Music Player',anime:'Anime Studio',world:'3D World',chat:'Community Chat',assistant:'AI Assistant'};
const originalShow=show;
for(const [k,v] of Object.entries(extras)){
 let c=el('div');c.className='card';c.append(el('h3',v),el('p','Open '+v));c.onclick=()=>{current=k;auth('login');$('auth').showModal()};$('cards').append(c);
 let b=el('button',v);b.onclick=()=>show(k);$('tabs').append(b);
}
show=async function(k){if(!extras[k])return originalShow(k);current=k;let p=$('panel');p.replaceChildren(el('h2',extras[k]));let msg=el('p');p.append(msg);
if(k==='weather'){
 let f=el('form'),city=el('input');city.placeholder='City name (e.g. Chennai)';city.required=true;let b=el('button','Get weather');f.append(city,b);p.append(f);f.onsubmit=async e=>{e.preventDefault();msg.textContent='Loading…';try{let r=await fetch('https://geocoding-api.open-meteo.com/v1/search?count=1&name='+encodeURIComponent(city.value));let d=await r.json();if(!d.results?.length)throw Error('City not found');let c=d.results[0];let w=await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c.latitude}&longitude=${c.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`)).json();let t=w.current;msg.textContent=`${c.name}: ${t.temperature_2m} °C · Humidity ${t.relative_humidity_2m}% · Wind ${t.wind_speed_10m} km/h · Weather code ${t.weather_code} (Open-Meteo)`}catch(e){msg.textContent='Weather unavailable: '+e.message}};
}else if(k==='music'){
 let i=el('input');i.type='file';i.accept='audio/*';let a=el('audio');a.controls=true;let url;i.onchange=()=>{if(url)URL.revokeObjectURL(url);if(i.files[0]){url=URL.createObjectURL(i.files[0]);a.src=url;msg.textContent=i.files[0].name}};p.append(i,a);
}else if(k==='anime'){
 const studio=el('div');studio.className='anime-studio';
 const intro=el('p','Choose an aura and character look, then create your own anime-style portrait.');intro.className='anime-intro';
 const controls=el('div');controls.className='anime-controls';
 const auraLabel=el('label','Aura colour');const aura=el('select');
 for(const v of ['Blue','Violet','Pink','Gold'])aura.append(el('option',v));auraLabel.append(aura);
 const lookLabel=el('label','Character look');const look=el('select');
 for(const v of ['Midnight Hero','Starlight Girl','Moonlight Mage'])look.append(el('option',v));lookLabel.append(look);
 const nameLabel=el('label','Character name');const name=el('input');name.placeholder='Enter a character name';name.maxLength=28;nameLabel.append(name);
 controls.append(auraLabel,lookLabel,nameLabel);
 const preview=el('div');preview.className='anime-preview';
 const art=el('div');art.className='anime-art';
 const caption=el('div');caption.className='anime-caption';
 const title=el('h3','Your anime character');const sub=el('p','A little imagination, a whole new universe.');caption.append(title,sub);preview.append(art,caption);
 const actions=el('div');actions.className='anime-actions';const create=el('button','Create Artwork');const download=el('button','Download Artwork');download.type='button';actions.append(create,download);
 const status=el('p');status.className='anime-status';
 studio.append(intro,controls,preview,actions,status);p.append(studio);
 const palettes={Blue:{glow:'#55caff',hair:'#172d57',cloth:'#315b9b',accent:'#b5edff'},Violet:{glow:'#bd83ff',hair:'#30204f',cloth:'#7045a6',accent:'#efd4ff'},Pink:{glow:'#ff83bd',hair:'#54223f',cloth:'#b84f83',accent:'#ffd2e7'},Gold:{glow:'#f5cb70',hair:'#59401d',cloth:'#9b7131',accent:'#fff0b7'}};
 const looks=[{skin:'#f2c6ad',hair:'#172d57',cloth:'#315b9b',eyes:'#315b9b'},{skin:'#f5c9b8',hair:'#59314f',cloth:'#9a4776',eyes:'#7650a8'},{skin:'#e9bda7',hair:'#34254f',cloth:'#51418a',eyes:'#7254bb'}];
 let currentSvg='';
 function draw(){const pal=palettes[aura.value],idx=look.selectedIndex,face=looks[idx],label=name.value.trim()||look.value;const hair=idx===0?pal.hair:face.hair;const cloth=idx===0?pal.cloth:face.cloth;const eye=idx===0?pal.accent:face.eyes;
 currentSvg=`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="760" viewBox="0 0 720 760"><defs><radialGradient id="bg"><stop stop-color="${pal.glow}" stop-opacity=".34"/><stop offset="1" stop-color="#0b1428"/></radialGradient><linearGradient id="coat" x2="1" y2="1"><stop stop-color="${cloth}"/><stop offset="1" stop-color="#111b36"/></linearGradient><filter id="blur"><feGaussianBlur stdDeviation="17"/></filter></defs><rect width="720" height="760" rx="34" fill="url(#bg)"/><circle cx="360" cy="330" r="218" fill="${pal.glow}" opacity=".17" filter="url(#blur)"/><circle cx="360" cy="330" r="205" fill="none" stroke="${pal.glow}" stroke-width="3" opacity=".65"/><g fill="${pal.accent}" opacity=".9"><path d="M115 170l8 22 22 8-22 8-8 22-8-22-22-8 22-8z"/><path d="M590 235l6 17 17 6-17 6-6 17-6-17-17-6 17-6z"/><circle cx="150" cy="390" r="5"/><circle cx="570" cy="430" r="5"/><circle cx="520" cy="130" r="4"/></g><path d="M160 760c18-150 90-224 200-224s182 74 200 224" fill="url(#coat)" stroke="${pal.accent}" stroke-opacity=".65" stroke-width="4"/><path d="M294 530l66 90 66-90" fill="none" stroke="${pal.accent}" stroke-width="8"/><path d="M320 545l40 75 40-75" fill="${face.skin}"/><ellipse cx="360" cy="335" rx="142" ry="170" fill="${face.skin}"/><path d="M218 330c-20-160 50-238 150-238 125 0 169 104 132 258-18-56-42-81-73-105-48 45-112 63-203 53z" fill="${hair}"/><path d="M226 290c-48-70-22-176 60-211-22 56-10 100 10 130M491 286c47-71 22-173-55-209 19 55 8 102-12 133" fill="${hair}"/><path d="M250 342q42-38 82 0M388 342q42-38 82 0" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><ellipse cx="292" cy="352" rx="17" ry="24" fill="${eye}"/><ellipse cx="428" cy="352" rx="17" ry="24" fill="${eye}"/><circle cx="298" cy="344" r="6" fill="white"/><circle cx="434" cy="344" r="6" fill="white"/><path d="M340 430q20 15 40 0" fill="none" stroke="#a65e68" stroke-width="5" stroke-linecap="round"/><path d="M250 270q-20 38-8 86M470 270q20 38 8 86" fill="none" stroke="${hair}" stroke-width="16" stroke-linecap="round"/><path d="M292 520q68 38 136 0" fill="none" stroke="${pal.accent}" stroke-width="5" opacity=".8"/><text x="360" y="710" text-anchor="middle" fill="#fff" font-family="Georgia,serif" font-size="27" letter-spacing="3">${label.replace(/[&<>"']/g,'')}</text></svg>`;
 art.innerHTML=currentSvg;art.style.setProperty('--anime-glow',pal.glow);title.textContent=label;sub.textContent=look.value+' · '+aura.value+' Aura';
 }
 aura.onchange=draw;look.onchange=draw;create.onclick=e=>{e.preventDefault();draw();status.textContent='Your anime artwork is ready!';};download.onclick=()=>{draw();const blob=new Blob([currentSvg],{type:'image/svg+xml'});const url=URL.createObjectURL(blob);const a=el('a');a.href=url;a.download=(name.value.trim()||'my-anime-character').replace(/[^a-z0-9-_]/gi,'-')+'.svg';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);status.textContent='Artwork downloaded as an SVG image.';};draw();
}else if(k==='world'){
 let scene=el('div');scene.className='worldscene';let planet=el('div');planet.className='earth';scene.append(planet);p.append(scene,el('p','Interactive planet preview — choose a color theme.'));for(let v of ['Earth','Violet','Blue']){let b=el('button',v);b.onclick=()=>planet.style.filter=v==='Earth'?'none':v==='Violet'?'hue-rotate(55deg)':'hue-rotate(-25deg)';p.append(b)}
}else if(k==='assistant'){
 p.append(el('p','Offline planner assistant (rule-based, not a generative AI model).'));let f=el('form'),i=el('input');i.placeholder='Ask about tasks, bills or study';i.required=true;f.append(i,el('button','Ask'));p.append(f);f.onsubmit=async e=>{e.preventDefault();let q=i.value.toLowerCase();try{let k=q.includes('bill')?'bills':q.includes('study')?'study':q.includes('task')?'tasks':null;if(k){let rows=await api('/items/'+k);msg.textContent=rows.length?rows.map(r=>r.values.title).join(' · '):'No saved records in '+k}else msg.textContent='Ask me about your tasks, bills or study plans.'}catch(e){msg.textContent=e.message}};
}else if(k==='chat'){
 let f=el('form'),i=el('input');i.placeholder='Message to local community';i.required=true;i.maxLength=500;f.append(i,el('button','Send'));let list=el('div');p.append(f,list);async function refresh(){try{let rows=await api('/chat');list.replaceChildren();for(let r of rows){let d=el('p',r.name+': '+r.message);list.append(d)}}catch(e){msg.textContent=e.message}}f.onsubmit=async e=>{e.preventDefault();try{await api('/chat',{method:'POST',body:JSON.stringify({message:i.value})});i.value='';refresh()}catch(e){msg.textContent=e.message}};let b=el('button','Refresh');b.onclick=refresh;p.append(b);refresh();
}};
