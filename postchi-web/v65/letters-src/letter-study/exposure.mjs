// Fixture threshold, not a notification or an inference from a finished animation.
// readSurface returns the exact painted region (CSS px), or null while occluded.
export function inFront(node, box, modal = null) {
  if (!node?.isConnected || !box || document.hidden || !document.hasFocus() ||
      document.querySelector('dialog[open]') !== modal) return false;
  if (node.checkVisibility && !node.checkVisibility({opacityProperty:true,visibilityProperty:true})) return false;
  const {left,top,width,height}=box;
  if (!(width>0 && height>0)) return false;
  const v=window.visualViewport;
  const x0=v?.offsetLeft??0,y0=v?.offsetTop??0;
  if (left<x0 || top<y0 || left+width>x0+(v?.width??innerWidth) ||
      top+height>y0+(v?.height??innerHeight)) return false;
  return [[.5,.5],[.1,.1],[.9,.1],[.1,.9],[.9,.9]].every(([x,y]) =>
    node.contains(document.elementFromPoint(left+width*x,top+height*y)));
}
export function watchExposure(readSurface,commit,ms=650) {
  let frame, start, prev, stopped=false;
  function reset(){start=prev=undefined}
  function stop(){
    stopped=true;
    cancelAnimationFrame(frame);
    for(const e of events)window.removeEventListener(e,reset,true);
  }
  const events=['visibilitychange','pagehide','blur','resize','scroll','pointercancel'];
  for(const e of events)window.addEventListener(e,reset,true);
  function check(now){
    if(stopped)return;
    const valid=readSurface();
    if(valid===null){stop();return} // stale target or cancelled view
    if(!valid || now-prev>150)reset();
    if(valid){
      start??=now;
      prev=now;
      if(now-start>=ms){stop();commit();return}
    }
    frame=requestAnimationFrame(check);
  }
  frame=requestAnimationFrame(check);
  return stop;
}
