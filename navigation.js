/* Walkable areas are hand-traced in pixels from the unchanged 1280×720 illustration.
   They describe where the character's feet can stand, not physical 3D geometry. */
(function (root) {
  'use strict';
  const floors = [
    // Open-plan house and front porch. The opening through the front wall is deliberate.
    [[418,411],[538,370],[698,389],[855,415],[855,457],[731,501],[643,460],[571,494],[494,505],[417,470]],
    [[581,463],[610,447],[637,438],[722,472],[722,513],[665,545],[619,557],[580,539]],
    // Stairs and stone path through the garden to the sidewalk.
    [[632,540],[668,527],[695,554],[711,565],[773,594],[811,620],[792,644],[756,622],[691,588],[658,571],[628,553]],
    // The visible right-hand street, sidewalks and junction.
    [[680,720],[839,720],[1044,554],[1125,484],[1150,452],[1155,432],[1142,411],[1115,392],[961,317],[939,328],[1067,400],[1094,423],[1095,442],[1074,465],[984,510],[748,673]],
    // Back street, ending where it is hidden by the central house.
    [[705,241],[740,245],[849,280],[947,301],[1001,292],[1013,308],[959,332],[840,310],[756,283],[728,270]],
    [[622,204],[653,209],[704,232],[730,246],[725,260],[700,252],[649,233],[617,224]],
    // Left street, ending before the foreground image edge.
    [[0,443],[80,416],[141,386],[203,355],[341,299],[359,314],[247,367],[194,397],[174,420],[170,446],[183,472],[219,505],[380,620],[520,699],[538,720],[403,720],[254,620],[131,526],[88,489],[75,462],[74,442],[0,471]]
  ];
  const obstacles = [
    // Furniture footprints: back sofa, foreground sofa, coffee table, desk/chair, kitchen, island and bed.
    [[428,409],[446,398],[491,401],[512,416],[510,435],[473,451],[434,438]],
    [[439,448],[460,450],[500,465],[508,482],[488,492],[450,480]],
    [[482,440],[504,430],[539,442],[534,454],[508,463],[483,453]],
    [[547,383],[575,371],[619,375],[637,382],[631,395],[597,407],[570,405],[554,414]],
    [[605,387],[629,383],[639,395],[633,409],[609,413]],
    [[641,374],[661,365],[704,377],[705,395],[681,403],[664,398],[645,391]],
    [[650,415],[668,409],[683,416],[683,428],[666,434],[650,428]],
    [[724,412],[763,394],[812,408],[825,425],[819,445],[777,464],[724,446]],
    [[823,415],[842,414],[850,426],[846,448],[827,450],[818,444]],
    // Solid wall sections around the doorway; the middle remains a passage.
    [[568,450],[601,435],[603,454],[579,464],[579,495],[568,497]],
    [[638,425],[730,465],[730,509],[720,512],[720,474],[638,441]],
    // Porch furniture and plants.
    [[657,492],[686,487],[705,498],[703,517],[682,524],[659,514]],
    [[580,507],[595,505],[604,517],[599,532],[582,532]]
  ];
  function inside(x,y,poly) {
    let yes=false;
    for(let i=0,j=poly.length-1;i<poly.length;j=i++) {
      const [xi,yi]=poly[i], [xj,yj]=poly[j];
      if(((yi>y)!==(yj>y)) && x < (xj-xi)*(y-yi)/(yj-yi)+xi) yes=!yes;
    }
    return yes;
  }
  function walkable(x,y) {
    return x>=0 && x<=1280 && y>=0 && y<=720 && floors.some(p=>inside(x,y,p)) && !obstacles.some(p=>inside(x,y,p));
  }
  function clear(a,b) {
    const n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/2));
    for(let i=1;i<=n;i++) if(!walkable(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n)) return false;
    return true;
  }
  // An 8-pixel grid keeps routes responsive. Every segment is checked against the exact polygons.
  const step=8, cols=161, rows=91;
  function gridPoint(id){return {x:(id%cols)*step,y:Math.floor(id/cols)*step};}
  function anchor(p) {
    let best=null,bestD=Infinity;
    const cx=Math.round(p.x/step), cy=Math.round(p.y/step);
    for(let y=cy-2;y<=cy+2;y++) for(let x=cx-2;x<=cx+2;x++) {
      if(x<0||x>=cols||y<0||y>=rows) continue;
      const q={x:x*step,y:y*step}, d=Math.hypot(p.x-q.x,p.y-q.y);
      if(d<bestD && walkable(q.x,q.y) && clear(p,q)) {best=y*cols+x;bestD=d;}
    }
    return best;
  }
  function path(start,end) {
    if(!walkable(start.x,start.y)||!walkable(end.x,end.y)) return null;
    if(clear(start,end)) return [end];
    const from=anchor(start),to=anchor(end); if(from===null||to===null) return null;
    const n=cols*rows,g=new Float64Array(n).fill(Infinity),came=new Int32Array(n).fill(-1),closed=new Uint8Array(n), heap=[];
    function push(id,f){heap.push({id,f});let i=heap.length-1;while(i>0){let p=(i-1)>>1;if(heap[p].f<=f)break;heap[i]=heap[p];i=p;}heap[i]={id,f};}
    function pop(){const first=heap[0],last=heap.pop();if(heap.length){let i=0;while(true){let a=i*2+1,b=a+1;if(a>=heap.length)break;let c=b<heap.length&&heap[b].f<heap[a].f?b:a;if(heap[c].f>=last.f)break;heap[i]=heap[c];i=c;}heap[i]=last;}return first.id;}
    const goal=gridPoint(to);g[from]=0;push(from,Math.hypot(start.x-end.x,start.y-end.y));
    while(heap.length){
      const current=pop();if(closed[current])continue;if(current===to)break;closed[current]=1;
      const p=gridPoint(current),gx=current%cols,gy=Math.floor(current/cols);
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
        if(!dx&&!dy)continue;const x=gx+dx,y=gy+dy;if(x<0||x>=cols||y<0||y>=rows)continue;
        const next=y*cols+x,q=gridPoint(next);if(closed[next]||!walkable(q.x,q.y)||!clear(p,q))continue;
        const cost=g[current]+Math.hypot(dx,dy)*step;if(cost>=g[next])continue;
        came[next]=current;g[next]=cost;push(next,cost+Math.hypot(goal.x-q.x,goal.y-q.y));
      }
    }
    if(from!==to && came[to]===-1)return null;
    const raw=[];for(let id=to;id!==from;id=came[id])raw.push(gridPoint(id));raw.push(gridPoint(from));raw.reverse();raw.push(end);
    const result=[];let at=start,i=0;
    while(i<raw.length){let far=raw.length-1;while(far>i&&!clear(at,raw[far]))far--;result.push(raw[far]);at=raw[far];i=far+1;}
    return result;
  }
  const api={walkable,clear,path};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.CasaNav=api;
})(typeof window!=='undefined'?window:globalThis);
