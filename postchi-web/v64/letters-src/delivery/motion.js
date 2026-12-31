// F06 playback with the F07 clip window only. t is local to the original 26 s score.
// f06/rig.js
import { Vector3 as V, Quaternion, Matrix4 } from "three";

// f03/score.js
var exchange = 4.96;
var mix = (a, b, k) => a + (b - a) * k;
function ramp(t, a, b) {
  const u = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
}
var base = (clock) => ({
  clock,
  face: "neutral",
  action: "idle",
  speed: 0,
  stride: 0,
  prop: "none",
  grip: 0,
  focus: 0,
  offer: 0,
  release: 0,
  read: 0,
  blink: false,
  headTurn: 0,
  rest: clock,
  sink: 0,
  lean: 0,
  reach: 0,
  tail: 0,
  pitch: 0,
  tilt: 0,
  ear: 0
});
function pose(t, option) {
  const A = option === "A", r = (x, y) => ramp(t, x, y), P = (a2, b2, c2, d) => r(a2, b2) - r(c2, d);
  const a = base(t + 0.42), b = base(t + 1.3);
  const close = r(2.6, 4.48), open = P(1.51, 2.02, 2.94, 3.55);
  const fly = r(6.04, 7.1);
  const u = Math.max(0, Math.min(1, (t - 1.97) / 2.16)), h = 0.16;
  const walk2 = (u < h ? u * u / (2 * h) : u > 1 - h ? 1 - h - (1 - u) ** 2 / (2 * h) : u - h / 2) / (1 - h);
  const step = Math.min(u / h, (1 - u) / h, 1);
  const center = 2.95 * 0.75 / 2 / Math.SQRT2;
  a.x = mix(2.63, center, walk2) + 0.26 * r(5.55, 6.09);
  a.z = mix(-3.88, -center, walk2) - 1.94 * (1 - r(1.71, 2.44)) - 0.26 * r(5.55, 6.09);
  a.yaw = -0.53 - 0.21 * r(3.72, 4.28) + 0.45 * r(5.48, 6.23);
  b.x = -center;
  b.z = center;
  b.yaw = 0.57 + 1.74 * r(1.64, 2.68) - 1.44 * r(5.35, 6.22);
  a.speed = step;
  a.stride = walk2 * 10 * Math.PI;
  a.sink = 0.045 * P(3.97, 4.14, 4.16, 4.4) + 0.052 * P(4.28, 4.45, 4.47, 4.73);
  a.grip = 1 - r(5.15, 5.53);
  a.reach = P(4.29, 4.79, 5.13, 5.5);
  a.offer = a.reach;
  a.lean = 0.13 * a.reach;
  a.pitch = 0.14 * P(4.12, 4.56, 4.78, 5.05) + 0.21 * P(5.29, 5.6, 5.64, 5.94);
  a.headTurn = 0.53 * P(3.39, 4.32, 5.26, 5.97) + 0.21 * P(2.24, 2.85, 3.77, 4.33) + 0.12 * r(5.53, 6.22);
  a.ear = 0.18 * P(3.8, 4.07, 4.2, 4.37);
  a.tail = 0.21 * P(5.22, 5.67, 6.01, 6.47);
  a.blink = t > 3.49 && t < 3.59;
  a.face = t > 5.25 ? "happy" : "neutral";
  b.ear = 0.24 * P(1.24, 1.45, 1.66, 2.09) + 0.13 * P(5.13, 5.42, 5.59, 5.79);
  b.headTurn = -0.55 * P(2.37, 3.23, 5.31, 5.76) + 0.68 * P(1.33, 1.77, 2.03, 2.65) - 0.38 * P(5.23, 5.67, 5.95, 6.37);
  b.pitch = 0.26 * P(4.04, 4.61, 5.23, 5.55) + 0.28 * P(5.62, 6.04, 6.19, 6.46);
  b.tilt = 0.15 * P(1.4, 1.86, 2.13, 2.65) - 0.11 * P(5.5, 5.97, 6.19, 6.51);
  b.sink = 0.047 * P(4.81, 5.08, 5.14, 5.46);
  b.tail = 0.15 * Math.sin(t * 4) * P(1.5, 2.3, 5.85, 6.53);
  b.grip = P(4.28, 4.63, 6.5, 6.93);
  b.reach = P(4.45, 4.84, 5.08, 5.6);
  b.offer = b.reach;
  b.lean = 0.13 * b.reach;
  b.face = t < 1.52 ? "neutral" : t < 2.01 ? "surprise" : t < 4.52 ? "curious" : t > 5.86 ? "happy" : "neutral";
  b.blink = t > 3.71 && t < 3.82;
  if (!A) {
    const follow = P(5.38, 5.98, 6.68, 7.19);
    a.headTurn += 0.19 * follow;
    a.pitch += 0.21 * follow;
    b.pitch += 0.14 * follow;
    b.tilt -= 0.09 * follow;
    a.face = t > 5.35 && t < 6.7 ? "curious" : a.face;
    if (t > 6.12) b.face = "curious";
  }
  const transfer = r(4.76, 5.16);
  return {
    a,
    b,
    guest: t >= 1.71,
    open,
    transfer,
    owner: t < exchange ? "courier" : "receiver",
    roll: 0.11 * Math.sin(t * 10) * step + (A ? 0.13 : 0.055) * Math.sin((t - 4.81) * 8) * P(4.41, 4.78, 5.29, 5.97),
    el: mix(0.41, A ? 0.166 : 0.234, close),
    span: mix(12.84, A ? 6.96 : 7.3, close) + (A ? 0 : 1.8) * fly,
    cy: mix(1.54, 1.26, close),
    cx: 0.32 * (1 - close)
  };
}

// f04/score.js
var Q = Math.PI / 4;
var c = 2.95 * 0.75 / 2 / Math.SQRT2;
var stand = { x: -c, z: c, yaw: 0.57 };
var starts = [stand, { x: -1.58, z: 1.22, yaw: 1.24 }, { x: -0.16, z: 1.94, yaw: -0.42 }];
var clamp = (u) => Math.max(0, Math.min(1, u));
function allowed({ x, z, yaw }) {
  return Number.isFinite(yaw) && yaw >= -0.5 && yaw <= 1.55 && x >= -1.62 && x <= -0.12 && z >= 0.74 && z <= 2 && Math.hypot(c - x, -c - z) >= 2.12;
}
function walk(path2, phase, count) {
  const p = path2(clamp(phase / count)), step = Math.min(count - 1, Math.floor(phase)), u = phase - step;
  const feet = [-1, 1].map((sign, i) => {
    const swing = step % 2 === i;
    const mark = (n) => {
      const f = path2(clamp(n / count)), w = 0.22248 * sign;
      return { x: f.x + w * Math.cos(f.yaw), z: f.z - w * Math.sin(f.yaw), yaw: f.yaw };
    };
    const a = mark(step - (swing ? 1 : 0)), b = mark(step + (swing ? 1 : 0)), k = ramp(u, 0.045, 0.955);
    return { x: mix(a.x, b.x, k), z: mix(a.z, b.z, k), yaw: mix(a.yaw, b.yaw, k), y: swing ? 0.123 * Math.sin(Math.PI * k) ** 2 : 0 };
  });
  return { ...p, feet, sway: Math.sin(Math.PI * phase) * 0.037, lift: 0.032 * Math.sin(Math.PI * u) ** 2 };
}
function pose2(t, variant = "after", origin = stand) {
  const s = pose(t, "A");
  if (variant === "before") return s;
  if (!allowed(origin)) throw Error("No reserved approach");
  const { a, b } = s, r = (x, y) => ramp(t, x, y), P = (x, y, z, w) => r(x, y) - r(z, w);
  const bend = (u) => u <= 0.34 ? 0 : u < 0.52 ? (u - 0.34) ** 2 / 0.36 / 0.57 : (u - 0.43) / 0.57;
  const pathA = (v) => {
    const u = Math.min(1, v * 14 / 13);
    return {
      x: mix(2.63, c, bend(u)),
      z: mix(-5.65, -c, u),
      yaw: -0.55 * ramp(u, 0.31, 0.55) - 0.2353981633974483 * ramp(u, 0.77, 1)
    };
  };
  const pathB = (v) => {
    const u = Math.min(1, v * 6 / 5);
    return { x: mix(origin.x, -c, u), z: mix(origin.z, c, u), yaw: mix(origin.yaw, 3 * Q, ramp(u, 0, 0.91)) };
  };
  const phaseA = 14 * clamp((t - 1.76) / 2.34);
  Object.assign(a, walk(pathA, phaseA, 14));
  Object.assign(b, walk(pathB, 6 * r(1.84, 3.37), 6));
  a.speed = P(1.76, 1.99, 3.85, 4.1);
  a.stride = phaseA * Math.PI;
  s.open = P(1.49, 2.03, 3.42, 3.99);
  s.guest = t >= 1.76;
  b.ear = 0.27 * P(1.52, 1.68, 1.79, 2.07) + 0.125 * P(1.95, 2.09, 2.19, 2.49) + 0.16 * P(5.36, 5.54, 5.66, 5.97);
  b.tail = 0.22 * P(1.86, 2.26, 2.59, 3.16) - 0.068 * P(2.8, 3.32, 3.42, 3.86) + 0.18 * P(5.51, 5.95, 6.1, 6.55);
  b.sink = 0.054 * P(1.71, 1.92, 1.95, 2.19) + 0.042 * P(3.25, 3.39, 3.41, 3.63) + 0.055 * P(4.83, 5.08, 5.12, 5.42);
  b.lean = 0.06 * P(1.77, 2.02, 2.1, 2.52) + 0.071 * P(4.52, 4.86, 5.05, 5.44);
  b.headTurn = 0.83 * P(1.59, 1.9, 2.17, 2.89) - 0.56 * P(2.45, 3.17, 5.27, 5.65) - 0.39 * P(5.19, 5.66, 6.01, 6.41) - 0.88 * r(5.97, 6.52);
  b.pitch = 0.14 * P(1.56, 1.72, 1.78, 2) - 0.068 * P(2.15, 2.62, 3.18, 3.91) + 0.32 * P(4.16, 4.68, 5.15, 5.5) + 0.21 * P(5.68, 5.91, 5.98, 6.29) + 0.35 * r(6.12, 6.51);
  b.tilt = -0.12 * P(2.66, 3.07, 3.24, 3.57) + 0.12 * P(1.61, 1.86, 1.95, 2.47) - 0.092 * P(5.27, 5.58, 5.86, 6.3);
  b.face = t < 1.65 ? "neutral" : t < 1.97 ? "surprise" : t < 3.57 ? "curious" : t > 5.81 && t < 6.18 ? "happy" : "neutral";
  b.blink = t > 3.58 && t < 3.68;
  a.headTurn = 0.34 * P(2.11, 2.71, 3.34, 3.97) + 0.48 * P(3.38, 4.23, 5.27, 5.67) + 0.31 * P(5.23, 5.64, 6.01, 6.29) + 0.44 * r(5.92, 6.31);
  a.face = t > 5.64 && t < 6.16 ? "happy" : "neutral";
  a.lean = 0.077 * P(4.15, 4.68, 5.03, 5.45);
  a.sink = 0.054 * P(3.97, 4.1, 4.12, 4.32) + 0.032 * P(5.48, 5.76, 5.8, 6.07);
  a.pitch = 0.245 * P(4.07, 4.44, 4.83, 5.23) + 0.24 * P(5.53, 5.72, 5.8, 6.06);
  a.tail = 0.17 * P(4.17, 4.56, 4.86, 5.59) + 0.13 * P(5.6, 5.95, 6.24, 6.52);
  a.ear = 0.135 * P(4.06, 4.18, 4.22, 4.43) - 0.1 * P(5.46, 5.68, 5.7, 5.91);
  a.grip = 1 - r(5.065, 5.57);
  b.grip = P(4.27, 4.855, 6.48, 6.93);
  s.transfer = r(4.855, 5.065);
  s.owner = t < exchange ? "courier" : "receiver";
  s.roll = 0.048 * Math.sin(phaseA * Math.PI) * a.speed - 0.065 * P(4.03, 4.29, 4.32, 4.81) + 0.035 * P(5.11, 5.29, 5.37, 5.79);
  return s;
}

// f05/score.js
function pose3(t, choice = "after", origin = starts[0]) {
  const s = pose2(t, "after", origin);
  if (choice === "before" || !origin.entry) return s;
  const b = s.b, k = 1 - ramp(t, 1.15, 1.78), e = origin.entry;
  if (k > 0) {
    b.headTurn += k * e.look;
    b.tilt += k * e.tilt;
    b.pitch += k * e.pitch;
    b.sway += k * e.weight;
    const f = b.feet[e.foot];
    f.y += k * e.height;
    f.x += k * e.step * Math.sin(b.yaw);
    f.z += k * e.step * Math.cos(b.yaw);
  }
  return s;
}

// f06/rig.js
// Geometry is immutable for a single cast. Avoid repeatedly filtering the rig.
const soleShadows = new WeakMap();
function soles(actor) {
  let list=soleShadows.get(actor);
  if(!list){
    list=actor.scene.children.filter(x=>x.form?.mode===3);
    soleShadows.set(actor,list);
  }
  return list;
}
function reset(actor) {
  const j = actor.joints, arms = j.grip.parent.children[j.grip.parent.children.indexOf(j.grip) + 1];
  for (const [i, h] of arms.children.entries()) {
    h.matrixAutoUpdate = true;
    h.matrix.identity();
    const side = 2 * i - 1, f = i ? j.footR : j.footL;
    f.position.x = side * 108;
    f.rotation.set(0, 0, 0);
    f.scale.setScalar(1);
    const shade = soles(actor)[i + 2];
    shade.position.set(side * 108 * actor.unit, 6e-3, 0.08);
    shade.scale.set(0.239, 1, 0.276);
  }
  return arms;
}
function ground(actor, p, report) {
  const j = actor.joints;
  j.body.position.set(p.sway, p.lift - p.sink, 0);
  j.body.rotation.z = -0.59 * p.sway;
  j.hips.rotation.x = p.lean;
  j.hips.updateWorldMatrix(true, false);
  const inv = j.hips.matrixWorld.clone().invert();
  for (const [i, foot] of [j.footL, j.footR].entries()) {
    const f = p.feet[i], point = new V(f.x, f.y, f.z), axis = new V(0, 1, 0);
    const matrix = new Matrix4().compose(point, new Quaternion().setFromAxisAngle(axis, f.yaw), new V().setScalar(actor.unit));
    matrix.premultiply(inv).decompose(foot.position, foot.quaternion, foot.scale);
    foot.updateWorldMatrix(true, false);
    report.sole = Math.max(report.sole, foot.getWorldPosition(new V()).distanceTo(point));
    const shade = soles(actor)[i + 2];
    const spot = actor.scene.worldToLocal(point.clone());
    shade.position.set(spot.x, 6e-3, spot.z + 0.08);
    const size = 1 - f.y * 2;
    shade.scale.set(0.239 * size, 1, 0.276 * size);
  }
}
function hold(actor, p, side, paper, report) {
  const j = actor.joints, arms = j.grip.parent.children[j.grip.parent.children.indexOf(j.grip) + 1];
  const k = p.grip;
  j.shoulderL.visible = j.shoulderR.visible = k <= 0;
  arms.visible = k > 0;
  arms.position.set(0, 0, 0);
  arms.scale.setScalar(1);
  if (!k) return;
  arms.updateWorldMatrix(true, false);
  for (const [i, h] of arms.children.entries()) {
    const d = i * 2 - 1, root = new V(153 * d, 351, 57), tip = new V(86 * d, 267, 376);
    const goal = paper.localToWorld(new V(side * 0.293, -0.105, 0.025 * d * side));
    const target = new V(228 * d, 154, 87).lerp(arms.worldToLocal(goal.clone()), k);
    const src = tip.clone().sub(root), dest = target.clone().sub(root);
    const extension = Math.max(0, dest.length() - src.length()) * 0.95;
    const protract = dest.clone().setLength(Math.min(32, extension));
    dest.sub(protract);
    const stretch = dest.length() / src.length(), axis = src.normalize(), q = new Quaternion().setFromUnitVectors(axis, dest.normalize());
    const scale = new Matrix4(), v = axis.toArray();
    for (let m = 0; m < 3; m++) for (let n = 0; n < 3; n++) scale.elements[m * 4 + n] += (stretch - 1) * v[m] * v[n];
    h.matrixAutoUpdate = false;
    h.matrix.makeTranslation(...root.clone().add(protract).toArray()).multiply(new Matrix4().makeRotationFromQuaternion(q)).multiply(scale).multiply(new Matrix4().makeTranslation(...root.clone().negate().toArray()));
    h.matrixWorldNeedsUpdate = true;
    h.updateWorldMatrix(true, false);
    if (k === 1) {
      report.contacts++;
      report.error = Math.max(report.error, h.localToWorld(tip).distanceTo(goal));
      report.stretch = Math.max(report.stretch, stretch);
    }
  }
}
function pair(t, s, guest, cat, paper) {
  const report = { error: 0, sole: 0, contacts: 0, stretch: 0 };
  const { a, b } = s;
  const corner = ramp(-b.x, 0.82, 1.58);
  cat.joints.tail.rotation.x += 0.105 + 0.36 * corner;
  cat.joints.tail.rotation.y += 0.13 + 0.36 * corner;
  guest.joints.tail.rotation.x += 0.15;
  guest.joints.tail.rotation.y = mix(1.85 - a.yaw, guest.joints.tail.rotation.y, ramp(t, 3.23, 3.94));
  ground(guest, a, report);
  ground(cat, b, report);
  const r = (x2, y2) => ramp(t, x2, y2);
  const give = r(4.18, 4.85), take = r(5.07, 5.65);
  const az = Math.PI / 4 - 0.13 * (1 - give) + 0.17 * take;
  const x = a.x + Math.sin(a.yaw) * 0.69 - 0.293 * Math.cos(az);
  const z = a.z + Math.cos(a.yaw) * 0.69 + 0.293 * Math.sin(az);
  const y = 0.725 + 0.018 * Math.sin(t * 3.7) + a.lift * 0.82 - a.sink * 0.7;
  const target = new V(-0.088, 0.735 - b.sink + 0.016 * Math.sin(t * 4.8), 0.088);
  const contact = new V(0, 0.778 - 0.041 * r(4.91, 5.12), 0);
  paper.position.set(x, y, z).lerp(contact, give).lerp(target, take);
  paper.rotation.set(-0.09 - 0.1 * r(5.27, 5.75), Math.PI / 4 - 0.13 * (1 - give) + 0.17 * take, s.roll, "YXZ");
  paper.updateMatrixWorld(true);
  hold(guest, a, 1, paper, report);
  hold(cat, b, -1, paper, report);
  return report;
}
function applyDelivery(s, cast, paper) {
  const actors = [s.a, s.b];
  for (const [i, actor] of cast.entries()) {
    const p = actors[i];
    actor.scene.visible = p.visible;
    reset(actor);
    actor.tick(p.clock, false, -Math.PI / 4, false, 0, 99, { life: p });
    const j = actor.joints;
    j.head.rotation.x += p.pitch;
    j.head.rotation.z += p.tilt;
    j.earL.rotation.z -= p.ear;
    j.earR.rotation.z += p.ear * 0.6;
    j.tail.rotation.z += p.tail;
    j.tail.rotation.y += i === 1 ? 1.23 : 1.42;
  }
  const report = pair(s.local, s, cast[0], cast[1], paper);
  paper.visible = s.envelope;
  const clear = 1 - ramp(s.t, 9.12, 10.66);
  cast[1].joints.tail.rotation.x += 0.52 * clear;
  cast[1].joints.tail.rotation.y += 0.85 * clear;
  return report;
}

// f06/motion.mjs
var cue = 7.5;
var handoff = cue + 4.96;
function sampleDelivery(t) {
  if (!Number.isFinite(t)) throw Error("invalid time");
  t = Math.min(13.98, Math.max(9.18, t));
  const local = Math.min(7.04, Math.max(0, t - cue)), s = pose3(local);
  const a = s.a;
  const dx = (z) => -0.75 * (1 - ramp(z, -3.26, -1.24));
  a.x += dx(a.z);
  for (const f of a.feet) f.x += dx(f.z);
  s.a.visible = s.guest && t < 17.44;
  s.b.visible = true;
  return {
    ...s,
    t,
    local,
    offset: 0.75,
    envelope: s.guest && local < 6.48,
    focus: ramp(local, 2.12, 4.37) * (1 - ramp(t, 13.77, 15.23))
  };
}

// f06/public.mjs
var keyOf = (c2) => JSON.stringify([c2.viewerId, c2.deliveryId]);
var valid = (x) => typeof x === "string" && !!x.trim() && x.length <= 128;
function createPlayer(draw, emit) {
  let session = null, disposed = false;
  const accepted = /* @__PURE__ */ new Set();
  const send = (state, type, reason) => emit(Object.freeze({ type, reason, deliveryId: state.deliveryId, memoryId: state.memoryId, revision: state.revision, claimId: state.claimId }));
  function finish(type, why) {
    if (!session) return false;
    const s = session;
    session = null;
    send(s, type, why);
    return true;
  }
  function advance(now, a) {
    const s = session;
    if (!s) return false;
    if (!Number.isFinite(now) || now < s.last) return finish("cancelled", "clock");
    if (!a || a.allowed !== true || a.claimId !== s.claimId || a.revision !== s.revision || a.grant !== s.grant) return finish("cancelled", "authority");
    if (now >= s.expiresAt) return finish("timeout", "expired");
    if (a.visible !== true || a.reduced !== false || a.laneFree !== true) return finish("skipped", !a.visible ? "hidden" : a.reduced ? "reduced" : "occupied");
    const gap = now - s.last;
    s.last = now;
    if (gap >= 700) return finish("skipped", "stalled");
    s.slow = gap > 85 ? s.slow + 1 : 0;
    if (s.slow >= 3) s.quality = "lite";
    if (s.slow >= 10 && gap > 165) return finish("skipped", "overload");
    const t = Math.min(13.98, 9.18 + (now - s.start) / 1e3);
    try {
      draw(sampleDelivery(t), s.quality);
    } catch {
      return finish("cancelled", "render");
    }
    if (session !== s) return false;
    if (t >= handoff && !s.handed) {
      s.handed = true;
      send(s, "handoff", "visual");
    }
    if (t >= 13.98 && session === s && !s.settled) {
      s.settled = true;
      send(s, "pedestal", "visual");
    }
    if (t >= 13.98 && session === s) finish("completed", "end");
    return true;
  }
  function start(c2, now, a) {
    if (disposed || session || !c2 || c2.type !== "confirmed_delivery" || c2.received !== true || c2.alreadyPresented === true || ![c2.claimId, c2.viewerId, c2.deliveryId, c2.memoryId, c2.grant].every(valid) || !Number.isSafeInteger(c2.revision) || c2.revision < 1 || !Number.isFinite(now) || !Number.isFinite(c2.expiresAt) || c2.expiresAt <= now || !a || a.allowed !== true || c2.claimId !== a.claimId || a.grant !== c2.grant || a.revision !== c2.revision) return false;
    const ids = [keyOf(c2), JSON.stringify(["claim", c2.viewerId, c2.claimId]), JSON.stringify([c2.viewerId, "memory", c2.memoryId])];
    if (ids.some((id) => accepted.has(id))) return false;
    ids.forEach((id) => accepted.add(id));
    session = {
      deliveryId: c2.deliveryId,
      memoryId: c2.memoryId,
      claimId: c2.claimId,
      revision: c2.revision,
      grant: c2.grant,
      start: now,
      last: now,
      expiresAt: c2.expiresAt,
      handed: false,
      quality: "full",
      slow: 0
    };
    advance(now, a);
    return true;
  }
  return { start, advance, cancel: () => finish("cancelled", "operator"), dispose() {
    disposed = true;
    finish("cancelled", "disposed");
  }, active: () => !!session };
}
export {applyDelivery,createPlayer};
