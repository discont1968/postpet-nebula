// Card artwork only. The device in the window is the existing live shelf canvas.
// Print positions are in the approved backing card's 168 × 219 illustrated area.
const motifs = {
  cherry: `<path stroke="#236a49" fill="none" stroke-width=".85" d="M-4 2Q-1 0 0-5Q0-1 4 2"/>
    <path fill="#338963" d="M0-5Q-4-9-6-4Q-2-3 0-5"/>
    <circle cx="-3.6" cy="2.6" r="3.2" fill="#db2e57"/><circle cx="3.7" cy="2" r="3.3" fill="#ec3152"/>
    <circle cx="-4.5" cy="1.5" r=".75" fill="#fffbdf"/><circle cx="2.7" cy=".8" r=".75" fill="#fffbdf"/>`,
  stars: `<path fill="#ffda48" d="M6 0Q1.1 .9 0 7.25Q-1.1 .9-6 0Q-1.1-.9 0-7.25Q1.1-.9 6 0"/>
    <circle cx="-4.7" cy="5.4" r=".8" fill="#fff6dc"/>`,
  daisy: Array.from({length:6}, (_,i) =>
    `<ellipse cx="4.6" cy="0" rx="3.3" ry="1.55" transform="rotate(${i*60})" fill="#fffefa"/>`
  ).join('') + '<circle r="2.8" fill="#f7b01e"/>',
  cloud: `<g fill="#fff"><circle cx="-5" cy="1.7" r="3.5"/><circle cx="0" cy="1.7" r="3.6"/>
    <circle cx="5" cy="1.7" r="3.5"/><circle cx="0" cy="-.5" r="5.3"/></g>`
};

const placements = [
  [11,8,.84,-12], [44,8,.52,11], [129,10,.63,-8], [156,7,.82,16], [7,44,.68,-14],
  [88,38,.54,11], [117,51,.74,20], [148,61,1.14,-12], [168,43,.52,16], [26,55,1.02,11],
  [56,46,.72,-6], [4,76,.82,5], [12,105,1.12,-15], [2,133,.66,10], [8,161,.9,15],
  [21,188,1.15,-20], [5,208,.65,-6], [47,208,.87,13], [84,207,.56,0], [125,208,.84,-10],
  [157,201,1.08,20], [140,183,.6,8], [163,164,1.25,-16], [156,142,.66,3], [164,116,.9,10],
  [154,94,1.1,-8], [166,73,.76,11]
];
const stardust = [
  [24,13],[95,23],[110,9],[65,44],[12,57],[149,49],[34,47],[149,77],[161,102],
  [7,116],[162,135],[6,149],[154,178],[14,181],[31,207],[67,211],[144,205]
];

function decoration(key) {
  if (!Object.hasOwn(motifs,key)) return '';
  const id = 'shop-print-' + key;
  const dots = key === 'stars' ? stardust.map(([x,y]) =>
    `<circle cx="${x}" cy="${y}" r="1" fill="#fff7c9"/>`).join('') : '';
  const marks = placements.map(([x,y,scale,angle],i) => {
    if (key === 'daisy' && i > 3) {
      y += i%2 ? 1.35 : -2;
      angle += i*7;
    }
    if (key === 'cloud') {
      angle = 0;
      if (i > 5) {
        y += i%2 ? 2.7 : -2.5;
        scale *= .92;
      }
    }
    if (key === 'cherry' && i > 5) {
      angle -= 8;
      scale *= .96;
    }
    return `<use href="#${id}" transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})" opacity="${scale > .7 ? .94 : .71}"/>`;
  }).join('');
  return `<svg class="motifs" viewBox="0 0 168 219"><defs><g id="${id}">${motifs[key]}</g></defs>${dots}${marks}</svg>`;
}

// English belongs to the paper label only. Detail, storage and assistive
// names keep the original Japanese catalog values.
const printedNames = {
  ice: 'Ice Blue', mint: 'Mint Green', violet: 'Lavender',
  rose: 'Sakura Pink', mandarin: 'Mandarin', dusk: 'Midnight',
  cherry: 'Cherry Picnic', stars: 'Starry Sky', daisy: 'Daisy', cloud: 'Cotton Cloud'
};

export function packageMarkup({id,key,pattern,name,model}) {
  return `<span class="sleeve">
    <span class="package" data-print-key="${pattern ? key : 'pearl'}">
      <span class="backing" aria-hidden="true">
        ${pattern ? decoration(key) : ''}
        <span class="brand"></span>
        <span class="number ink">No.<strong>${id}</strong></span>
        <span class="toy"><canvas></canvas><img alt="" draggable="false" hidden></span>
        <span class="blister"></span>
      </span>
      <span class="package-print ink">
        <span class="spoken-name">${name}</span>
        <b class="package-name" lang="en" aria-hidden="true">${printedNames[key] ?? name}</b>
        <span class="package-model">${model}${pattern ? '<span class="edition">SPECIAL</span>' : ''}</span>
      </span>
    </span>
  </span>`;
}
