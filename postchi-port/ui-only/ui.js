import {live} from '../stage1/renderer.js';
import {registerFace} from '../v50/letters-src/press-pose.js';
import {menuIcon} from '../v50/letters-src/menu-icon.js';

const labels = new Map([['mail','お手紙'],['book','本棚'],['heart','ふれあい'],['wallet','おさいふ']]);
const keys = ['SELECT','ENTER','BACK'];
const element = (parent, tag, text = '') => {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
};

// Prepare once outside the view. Only static assets from this build are accepted.
export async function prepareIce(image, logoURL, assets) {
  const mark = new Image();
  mark.src = logoURL;
  await Promise.all([image.decode(), mark.decode()]);
  const render = await live(image, assets);
  return function mount({canvas, logo, invalidate}) {
    const turn = canvas.parentElement;
    const dialog = turn?.closest('dialog.device');
    if (!dialog || !turn.matches('.turn') || !logo || typeof invalidate !== 'function' ||
        turn.matches('[data-postchi],[data-lean],[data-pc-ui]') ||
        getComputedStyle(turn).getPropertyValue('--pc-ready').trim() !== '1') {
      throw Error('Incompatible Ice surface');
    }
    const saved = ['src','alt','width','height'].map(k => [k,logo.getAttribute(k)]);
    const face = element(turn,'div');
    face.className = 'pc-ui-face';
    face.setAttribute('aria-hidden','true');
    face.hidden = true;
    const lcd = element(face,'div'), title = element(lcd,'span'), row = element(lcd,'div');
    const legends = element(face,'div');
    keys.forEach(key => element(legends,'span',key));
    turn.dataset.pcUi = '';
    logo.src = mark.src;
    logo.alt = 'Postchi';
    logo.width = mark.naturalWidth;
    logo.height = mark.naturalHeight;

    const events = new AbortController();
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let stroke = null, held = false, frame, delay, started;
    const active = () => !events.signal.aborted && !face.hidden && dialog.open && !document.hidden;
    function cancel() {
      if (events.signal.aborted) return;
      clearTimeout(delay);
      cancelAnimationFrame(frame);
      held = false;
      stroke = null;
      registerFace(canvas,null);
      invalidate();
    }
    function reset() {
      if (events.signal.aborted) return;
      face.hidden = true;
      row.replaceChildren();
      title.textContent = '';
      lcd.hidden = true;
      cancel();
    }
    function destroy() {
      if (events.signal.aborted) return;
      reset();
      events.abort();
      face.remove();
      delete turn.dataset.pcUi;
      for (const [k,v] of saved) {
        if (v === null) logo.removeAttribute(k);
        else logo.setAttribute(k,v);
      }
    }
    function move(target,ms) {
      cancelAnimationFrame(frame);
      const start = performance.now(), from = stroke[1];
      function tick(now) {
        const u = motion.matches ? 1 : Math.min(1,Math.max(0,(now-start)/ms));
        const k = target ? 1-(1-u)**3*(1+1.4*u)
          : 1-Math.exp(-6.7*u)*(Math.cos(8.25*u)+(6.7/8.25)*Math.sin(8.25*u));
        stroke[1] = u === 1 ? target : from+(target-from)*k;
        if (u < 1) frame = requestAnimationFrame(tick);
        else if (!target) stroke = null;
        invalidate();
      }
      tick(start);
    }
    const options = {signal:events.signal};
    dialog.addEventListener('close',reset,options);
    window.addEventListener('blur',reset,options);
    document.addEventListener('visibilitychange',() => {
      if (document.hidden) reset();
      else invalidate();
    },options);
    return {
      draw(yaw,moving) {
        if (events.signal.aborted || !dialog.open || !Number.isFinite(yaw)) return false;
        const front = !document.hidden && Math.cos(yaw) > .9999;
        if (!front && !face.hidden) reset();
        face.hidden = !front;
        try {
          render(canvas,yaw,moving,stroke);
          return true;
        } catch {
          destroy();
          return false;
        }
      },
      display(items,selected) {
        if (!active()) return;
        row.replaceChildren();
        title.textContent = '';
        lcd.hidden = true;
        if (!Array.isArray(items) || items.length > labels.size ||
            new Set(items).size !== items.length || !items.includes(selected) ||
            !Array.from(items).every(k => labels.has(k))) return;
        for (const key of items) {
          const icon = element(row,'span');
          icon.dataset.lit = String(key === selected);
          icon.innerHTML = menuIcon(key);
        }
        title.textContent = labels.get(selected);
        lcd.hidden = false;
      },
      down(key,x=0,y=0) {
        const index = keys.indexOf(key);
        if (!active() || held || index < 0 || !Number.isFinite(x) || !Number.isFinite(y)) return;
        clearTimeout(delay);
        const d = Math.max(1,Math.hypot(x,y));
        held = true;
        started = performance.now();
        stroke = [index,.14,x/d,y/d,!motion.matches];
        move(1,120);
      },
      up() {
        if (!held) return;
        held = false;
        delay = setTimeout(() => move(0,320),motion.matches ? 0 : Math.max(0,96-(performance.now()-started)));
      },
      cancel, reset, destroy
    };
  };
}
