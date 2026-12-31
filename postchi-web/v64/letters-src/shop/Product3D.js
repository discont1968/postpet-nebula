// Reuse the home device's single GL/WASM renderer. The shop owns only 2D surfaces.
import {deviceRenderer} from '../../live.js';
import {shellColors} from '../../light.js';

let shell,lastKey,lastYaw;
export function drawProduct(canvas,key,yaw=0){
 if(!deviceRenderer||!Object.hasOwn(shellColors,key))return false;
 shell??=document.createElement('canvas');
 if(key!==lastKey||yaw!==lastYaw){
  deviceRenderer(shell,yaw,false,-1,key);
  lastKey=key;lastYaw=yaw;
 }
 const c=canvas.getContext('2d'),w=canvas.width;
 c.clearRect(0,0,w,w);
 c.drawImage(shell,0,0,w,w);
 // Same orthographic projection as the home LCD, including the glass depth.
 const co=Math.cos(yaw),scene=document.querySelector('.room canvas.scene');
 if(co>.09&&scene?.width&&scene.height&&!scene.closest('.static-room')){
  c.save();
  c.translate(w*(.5+.12*Math.sin(yaw)),w*(.5+.206/3));
  c.scale(w*co/3,w/3);
  c.beginPath();c.roundRect(-.56,-.484,1.12,.968,.064);c.clip();
  c.drawImage(scene,-.56,-.484,1.12,.968);
  c.restore();
 }
 return true;
}
