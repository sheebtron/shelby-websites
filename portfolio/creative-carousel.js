(() => {
  const grid = document.querySelector('#socialPanelProfessional .brand-portfolio-grid');
  if (!grid) return;
  const brands = [...grid.querySelectorAll('.brand-work-card')];
  if (!brands.length) return;
  const carousel = document.createElement('div'); carousel.className='sw-carousel creative-carousel'; carousel.setAttribute('aria-roledescription','carousel'); carousel.setAttribute('aria-label','Creative direction and production');
  const inner=document.createElement('div');inner.className='sw-inner';carousel.append(inner);
  const indicator=document.createElement('div');indicator.className='sw-indicators';indicator.setAttribute('aria-label','Choose a project');
  brands.forEach((brand,index)=>{
    const slide=document.createElement('article');slide.className='sw-slide'+(index===0?' active':'');slide.setAttribute('aria-hidden',String(index!==0));
    const first=brand.querySelector('.brand-media-grid img');const img=document.createElement('img');img.className='sw-media';img.src=first.src;img.alt=first.alt;slide.append(img);
    const caption=document.createElement('div');caption.className='sw-caption';
    const title=document.createElement('h3');title.textContent=brand.querySelector('h3').textContent;caption.append(title);
    const era=document.createElement('p');era.className='sw-tech';era.textContent=brand.querySelector('.era-tag').textContent;caption.append(era);
    const links=document.createElement('div');links.className='creative-links';let videos=0,posts=0;
    brand.querySelectorAll('.brand-media-grid [data-item-kind]').forEach(item=>{const a=document.createElement('a');const video=item.dataset.kind==='videos'||item.dataset.itemKind==='videos';a.href=item.dataset.yt?'https://www.youtube.com/watch?v='+encodeURIComponent(item.dataset.yt):item.href;a.target='_blank';a.rel='noopener noreferrer';a.textContent=video?`Video ${++videos}`:`Post ${++posts}`;links.append(a)});caption.append(links);slide.append(caption);inner.append(slide);
    const dot=document.createElement('button');dot.type='button';dot.className='creative-dot'+(index===0?' active':'');dot.setAttribute('aria-label',`Show ${title.textContent}`);dot.addEventListener('click',()=>show(index));indicator.append(dot);
  });
  let current=0; function show(index){current=(index+brands.length)%brands.length; [...inner.children].forEach((slide,i)=>{slide.classList.toggle('active',i===current);slide.setAttribute('aria-hidden',String(i!==current));slide.querySelectorAll('a').forEach(a=>a.tabIndex=i===current?0:-1)});[...indicator.children].forEach((dot,i)=>{dot.classList.toggle('active',i===current);dot.setAttribute('aria-pressed',String(i===current))})}
  const prev=document.createElement('button'),next=document.createElement('button');prev.type=next.type='button';prev.className='sw-nav sw-prev';next.className='sw-nav sw-next';prev.textContent='‹';next.textContent='›';prev.setAttribute('aria-label','Previous creative project');next.setAttribute('aria-label','Next creative project');prev.addEventListener('click',()=>show(current-1));next.addEventListener('click',()=>show(current+1));carousel.append(prev,next,indicator);grid.replaceWith(carousel);show(0);
  const section=document.createElement('section');section.className='creative-gallery';section.setAttribute('aria-label','Selected game and brand videos');
const note=document.createElement('p');note.className='wall-note';note.textContent='Selected video thumbnails from the games and brands featured here.';section.append(note);
  const wall=document.createElement('div');wall.className='game-wall';wall.setAttribute('aria-label','Selected game and brand videos');
  const clips=[
    {title:'Nyan Heroes',id:'hlMUkf7Qn18'}, {title:'Plan B One-Step',id:'mFIYZUKSj0o'}, {title:'DFW Airport',id:'9Z6LuER1i0c'}, {title:'REVENGE',id:'ZNQokeNG2FM'},
    {title:'Meta Quest',id:'WBfAcp5AWbE'}, {title:'DraftKings',id:'3liw8zxtH5U'}, {title:'Upland',id:'92SVPOCEGf0'}, {title:'Forza',id:'CKSVmuiG0uE'},
    {title:'Meta Horizon',id:'GgGKUOqufM8'}, {title:'DraftKings',id:'DFTYGRdLrgM'}, {title:'Upland',id:'PrsfSg19dSQ'}, {title:'Forza',id:'6gAXaI2AGOA'},
    {title:'Meta Quest',id:'tEXlSuqhk3w'}, {title:'DFW Airport',id:'g0RCZ6neycA'}, {title:'Plan B One-Step',id:'WuQ2QdRZdR4'}, {title:'Everreach Labs',id:'ZNQokeNG2FM'}
  ];
  clips.unshift(...(window.creativeInstagramPosts || []));
  for(let col=0;col<4;col++){const column=document.createElement('div');column.className='game-wall-column';const track=document.createElement('div');track.className='game-wall-track';
    for(let copy=0;copy<2;copy++){const group=document.createElement('div');group.className='game-wall-group';if(copy)group.setAttribute('aria-hidden','true');
      clips.filter((_,i)=>i%4===col).forEach((clip,i)=>{const a=document.createElement('a');a.className='game-wall-card';a.href=clip.url||'https://www.youtube.com/watch?v='+clip.id;a.target='_blank';a.rel='noopener noreferrer';if(copy)a.tabIndex=-1;const img=document.createElement('img');img.src=clip.image||'https://i.ytimg.com/vi/'+clip.id+'/hqdefault.jpg';img.alt=clip.title+(clip.image?' Instagram post':' video thumbnail');const title=document.createElement('span');title.textContent=clip.title;a.append(img,title);group.append(a)});track.append(group)}column.append(track);wall.append(column)}section.append(wall);carousel.after(section);
})();