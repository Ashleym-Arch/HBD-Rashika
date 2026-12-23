const $ = id => document.getElementById(id);
const WISH = "You're my favourite gym girl, someone who inspires me in more ways than you know. Not only as a fitness inspiration but also as a beautiful coach with such a lovely personality. I honestly wish I could be with you right now to celebrate this special moment. And don't worry, I still remember that beautiful smile and the positive energy of the cutest girl! 🥹❤️ Keep smiling, keep inspiring, and keep being your wonderful self. Wishing you many more happy returns of the day, birthday girl! 🎂✨.
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const mat = (color, rough = .6, metal = 0) => new THREE.MeshStandardMaterial({color, roughness: rough, metalness: metal});
const skin = mat(0xd69a73, .55), pink = mat(0xc2185b, .7), black = mat(0x17171f, .5), hair = mat(0x2b160c, .45),
  steel = mat(0xd5d9e2, .25, .8), iron = mat(0x252833, .4, .6), white = mat(0xf2f2f2);
function add(p, geo, m, pos) { const o = new THREE.Mesh(geo, m); if (pos) o.position.copy(pos); o.castShadow = true; p.add(o); return o; }
const ball = (p, r, m, pos) => add(p, new THREE.SphereGeometry(r, 32, 24), m, pos);
function limb(p, a, b, r1, r2, m) {
  const g = new THREE.Group(), body = add(g, new THREE.CylinderGeometry(r2, r1, 1, 24, 1, true), m),
    s = ball(g, r1, m), e = ball(g, r2, m);
  g.set = (a, b) => {
    const d = b.clone().sub(a);
    body.position.copy(a).addScaledVector(d, .5);
    body.scale.y = d.length();
    body.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
    s.position.copy(a); e.position.copy(b);
  };
  g.set(a, b); p.add(g); return g;
}
function head(p, pos) {
  const g = new THREE.Group(); g.position.copy(pos); p.add(g);
  ball(g, .17, skin).scale.set(.92, 1.12, .95);
  const cap = add(g, new THREE.SphereGeometry(.195, 32, 24, 0, Math.PI * 2, 0, 1.3), hair, V(0, .025, -.015)); cap.rotation.x = -.35;
  for (let i = 0; i < 22; i++) { // wolf cut: short layers on top, long wisps below
    const a = .75 + i / 21 * 4.8, low = i % 2, y = low ? -.19 : -.05;
    limb(g, V(Math.sin(a) * .15, y + .14, Math.cos(a) * .15), V(Math.sin(a) * (low ? .25 : .22), y - .12, Math.cos(a) * .19), .055, .006, hair);
  }
  [-1, 1].forEach(s => {
    limb(g, V(s * .02, .17, .14), V(s * .15, .01, .13), .045, .006, hair);
    ball(g, .018, black, V(s * .055, .015, .158));
  });
  limb(g, V(-.035, -.085, .15), V(.035, -.085, .15), .012, .012, pink);
  return g;
}
function lights(scene) {
  scene.add(new THREE.HemisphereLight(0xfff0f6, 0x2a1d40, .8));
  const d = new THREE.DirectionalLight(0xffffff, 1); d.position.set(2, 5, 3); d.castShadow = true; scene.add(d);
  const r = new THREE.PointLight(0xff5c9d, .8); r.position.set(-3, 2, -2); scene.add(r);
}
const renderer = new THREE.WebGLRenderer({canvas: $("bench"), antialias: true, alpha: true});
renderer.shadowMap.enabled = true;
renderer.outputEncoding = THREE.sRGBEncoding;

// standing figure, photographed from behind and from the front for the mirror
(function () {
  const s = new THREE.Scene(); lights(s);
  [-1, 1].forEach(x => {
    limb(s, V(x * .12, 1, 0), V(x * .14, .55, 0), .13, .08, black);
    limb(s, V(x * .14, .55, 0), V(x * .15, .08, 0), .085, .05, black);
    limb(s, V(x * .15, .05, -.02), V(x * .16, .05, .14), .06, .05, white);
    limb(s, V(x * .23, 1.5, 0), V(x * .34, 1.18, 0), .065, .048, skin);
    limb(s, V(x * .34, 1.18, 0), V(x * .36, .88, .04), .048, .032, skin);
  });
  limb(s, V(0, 1, 0), V(0, 1.14, 0), .2, .12, black);
  limb(s, V(0, 1.14, 0), V(0, 1.4, 0), .115, .17, skin);
  limb(s, V(0, 1.38, 0), V(0, 1.5, 0), .18, .17, pink);
  limb(s, V(-.18, 1.5, 0), V(.18, 1.5, 0), .08, .08, skin);
  limb(s, V(0, 1.5, 0), V(0, 1.68, 0), .055, .05, skin);
  head(s, V(0, 1.8, 0));
  const cam = new THREE.PerspectiveCamera(30, .55, .1, 20);
  renderer.setSize(330, 600, false);
  [["back", -4.3], ["front", 4.3]].forEach(([id, z]) => {
    cam.position.set(0, 1.25, z); cam.lookAt(0, 1.02, 0);
    renderer.render(s, cam); $(id).src = renderer.domElement.toDataURL();
  });
})();

// bench press scene, seen from her feet
const scene = new THREE.Scene(); lights(scene);
const camera = new THREE.PerspectiveCamera(44, 1, .1, 30);
camera.position.set(0, 3.1, 5.2); camera.lookAt(0, .9, 0);
renderer.setSize(700, 700, false);
const floor = add(scene, new THREE.PlaneGeometry(9, 7), mat(0x241a38, .9)); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
add(scene, new THREE.BoxGeometry(.6, .14, 2), pink, V(0, .66, -.5)).receiveShadow = true;
[-1.35, .3].forEach(z => add(scene, new THREE.BoxGeometry(.5, .6, .1), iron, V(0, .3, z)));
[-1, 1].forEach(x => {
  limb(scene, V(x * .75, 0, -1.15), V(x * .75, 1.3, -1.15), .05, .05, iron);
  limb(scene, V(x * .12, .88, .15), V(x * .3, 1.12, .85), .15, .09, black);
  limb(scene, V(x * .3, 1.12, .85), V(x * .4, .1, 1.15), .095, .055, black);
  limb(scene, V(x * .4, .08, 1.12), V(x * .42, .08, 1.35), .075, .06, white);
});
limb(scene, V(0, .88, .15), V(0, .86, -.1), .22, .13, black);
limb(scene, V(0, .86, -.1), V(0, .88, -.55), .13, .19, skin);
limb(scene, V(0, .88, -.52), V(0, .9, -.72), .21, .2, pink);
limb(scene, V(-.22, .88, -.78), V(.22, .88, -.78), .09, .09, skin);
limb(scene, V(0, .88, -.8), V(0, .9, -.98), .06, .055, skin);
head(scene, V(0, .91, -1.12)).rotation.x = -Math.PI / 2;

const arms = [-1, 1].map(x => ({x, up: limb(scene, V(0, 0, 0), V(0, 1, 0), .075, .055, skin), low: limb(scene, V(0, 0, 0), V(0, 1, 0), .055, .038, skin)}));
const bar = new THREE.Group(); scene.add(bar);
limb(bar, V(-1.65, 0, 0), V(1.65, 0, 0), .028, .028, steel);
function pose(k) { // 0 = bar at chest, 1 = arms straight
  bar.position.set(0, 1.18 + k * .52, -.75);
  arms.forEach(a => {
    const s = V(a.x * .27, .9, -.76), hand = V(a.x * .58, bar.position.y, -.75),
      elbow = V(a.x * (.7 - k * .27), .78 + k * .52, -.68);
    a.up.set(s, elbow); a.low.set(elbow, hand);
  });
}
pose(0);
[-1, 1].forEach(x => ball(bar, .06, skin, V(x * .58, 0, 0)));

const SIZE = {5: [.2, 0x2e86de], 10: [.25, 0x27ae60], 15: [.3, 0xf1c40f], 20: [.35, 0xe53950]};
function label(kg) {
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const x = c.getContext("2d");
  x.font = "800 56px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
  x.lineWidth = 10; x.strokeStyle = "#000"; x.strokeText(kg + "kg", 64, 64);
  x.fillStyle = "#fff"; x.fillText(kg + "kg", 64, 64);
  return new THREE.CanvasTexture(c);
}
function disc(kg) {
  const g = new THREE.Group(), [r, col] = SIZE[kg];
  add(g, new THREE.CylinderGeometry(r, r, .09, 40), mat(col, .4, .3)).rotation.x = Math.PI / 2;
  add(g, new THREE.TorusGeometry(r * .82, .018, 12, 40), iron, V(0, 0, .05));
  const t = add(g, new THREE.PlaneGeometry(r * 1.7, r * 1.7), new THREE.MeshBasicMaterial({map: label(kg), transparent: true}), V(0, 0, .075));
  g.userData.kg = kg; t.castShadow = false;
  return g;
}
const racks = [];
[[5, -1.95, 1.35], [10, -1.95, .55], [15, 1.95, 1.35], [20, 1.95, .55]].forEach(([kg, x, y]) => {
  limb(scene, V(x, 0, -.3), V(x, y, -.3), .05, .05, iron);
  limb(scene, V(x, y, -.3), V(x, y, .25), .04, .04, steel);
  for (let i = 0; i < 4; i++) { const d = disc(kg); d.position.set(x, y, -.2 + i * .12); scene.add(d); racks.push(d); }
});

let total = 20, pairs = 0, lift = 0, goal = 0;
const flying = [];
function load(kg) {
  if (pairs >= 6) return;
  total += kg * 2;
  $("total").textContent = "Bar: " + total + " kg";
  [-1, 1].forEach(s => {
    const d = disc(kg); scene.add(d);
    d.position.set(kg < 15 ? -1.95 : 1.95, 1, .3);
    flying.push({d, s, x: s * (.82 + pairs * .12), t: 0});
  });
  pairs++;
  $("press").disabled = false;
}
const ray = new THREE.Raycaster();
$("bench").onclick = e => {
  const b = $("bench").getBoundingClientRect();
  ray.setFromCamera({x: (e.clientX - b.left) / b.width * 2 - 1, y: 1 - (e.clientY - b.top) / b.height * 2}, camera);
  const hit = ray.intersectObjects(racks, true)[0];
  if (hit) load(hit.object.parent.userData.kg);
};
(function loop() {
  requestAnimationFrame(loop);
  if (Math.abs(goal - lift) > .001) { lift += (goal - lift) * .05; pose(lift); }
  flying.forEach(f => {
    if (f.t >= 1) return;
    f.t = Math.min(1, f.t + .03);
    const end = V(f.x, bar.position.y, -.75);
    f.d.position.lerp(end, f.t);
    f.d.rotation.y = f.t * Math.PI / 2;
    if (f.t === 1) { bar.add(f.d); f.d.position.set(f.x, 0, 0); }
  });
  renderer.render(scene, camera);
})();
function party() {
  for (let i = 0; i < 60; i++) {
    const s = document.createElement("span");
    s.className = "bit";
    s.textContent = ["🎉", "💖", "✨", "🎈"][i % 4];
    s.style.left = Math.random() * 95 + "vw";
    s.style.animationDelay = Math.random() + "s";
    s.onanimationend = () => s.remove();
    document.body.appendChild(s);
  }
}
$("press").onclick = () => {
  $("press").disabled = true;
  goal = 1;
  setTimeout(party, 700);
  setTimeout(() => { goal = 0; }, 2200);
  setTimeout(() => {
    $("wishes").classList.remove("hide");
    $("wishes").scrollIntoView({behavior: "smooth"});
    let i = 0;
    const t = setInterval(() => {
      $("type").textContent = WISH.slice(0, ++i);
      if (i >= WISH.length) { clearInterval(t); $("last").classList.remove("hide"); }
    }, 45);
  }, 3500);
};
$("open").onclick = () => {
  $("story").classList.add("hide");
  $("gift").classList.remove("hide");
  scrollTo(0, 0);
  const img = new Image();
  img.onload = () => $("moon").style.display = "none";
  img.src = "moon.gif";
  for (let n = 1; n <= 10; n++) {
    const p = new Image();
    p.alt = "Her photo";
    p.onload = () => $("gift").appendChild(p);
    p.src = "photo" + n + ".jpg";
  }
};
