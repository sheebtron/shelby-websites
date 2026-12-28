(() => {
  const canvas = document.querySelector('#portraitCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const source = new Image();
  source.src = 'assets/shelby-cutout.png';
  const pointer = {x:-10000,y:-10000};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let points = [], width = 0, height = 0, raf = 0;
  function setup() {
    if (!source.complete || !source.naturalWidth) return;
    const rect = canvas.getBoundingClientRect(); width=rect.width; height=rect.height;
    if (!width || !height) return;
    const dpr = Math.min(devicePixelRatio || 1,2);
    canvas.width=Math.round(width*dpr); canvas.height=Math.round(height*dpr); ctx.setTransform(dpr,0,0,dpr,0,0);
    const cols=90, rows=100, sample=document.createElement('canvas'); sample.width=cols; sample.height=rows;
    const s=sample.getContext('2d',{willReadFrequently:true});
    const scale=Math.min(cols/source.naturalWidth,rows/source.naturalHeight), w=source.naturalWidth*scale, h=source.naturalHeight*scale;
    s.drawImage(source,(cols-w)/2,(rows-h)/2,w,h);
    let pixels; try { pixels=s.getImageData(0,0,cols,rows).data; } catch { ctx.drawImage(source,0,0,width,height); return; } points=[];
    for(let y=0;y<rows;y++) for(let x=0;x<cols;x++) {const i=(y*cols+x)*4,a=pixels[i+3]; if(a<95)continue; const light=(pixels[i]*.2126+pixels[i+1]*.7152+pixels[i+2]*.0722)/255; const px=(x+.5)*width/cols,py=(y+.5)*height/rows; points.push({x:px,y:py,ox:px,oy:py,vx:0,vy:0,light,alpha:Math.min(1,a/255),char:light>.72?'✦':light>.52?'●':light>.32?'•':light>.16?'∙':'·'});}
    cancelAnimationFrame(raf); render();
  }
  function render() {
    ctx.clearRect(0,0,width,height); ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`${Math.max(6,width/76)}px monospace`;
    for(const p of points){if(!reduce.matches){const dx=p.x-pointer.x,dy=p.y-pointer.y,d=Math.hypot(dx,dy),radius=105;if(d<radius&&d>0){const force=(1-d/radius)*4.5;p.vx+=dx/d*force;p.vy+=dy/d*force}p.vx+=(p.ox-p.x)*.045;p.vy+=(p.oy-p.y)*.045;p.vx*=.82;p.vy*=.82;p.x+=p.vx;p.y+=p.vy}const l=p.light;ctx.fillStyle=`rgba(${Math.round(105+l*115)},${Math.round(112+l*105)},255,${p.alpha*(.65+l*.35)})`;ctx.fillText(p.char,p.x,p.y)}
    if(!reduce.matches)raf=requestAnimationFrame(render);
  }
  canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top});
  canvas.addEventListener('pointerleave',()=>{pointer.x=pointer.y=-10000});
  source.onload=setup; new ResizeObserver(setup).observe(canvas); reduce.addEventListener('change',setup);
})();
