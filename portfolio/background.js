// 3D background: a small "live system". Requests travel between services in the
// cloud above; each one that finishes drops to the ground and makes a ripple.
// The pointer bends the ground, a click sends a burst, scrolling moves the camera.
{
const canvas = document.getElementById("net");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let gl;
try { gl = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" }); }
catch (e) { canvas.remove(); }   // no WebGL or offline: the page keeps its plain dark glow

if (gl) {
  const small = innerWidth < 700, V = THREE.Vector3;
  const rand = (a, b) => a + Math.random() * (b - a);
  const FLOOR = -9, DROPS = 8;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(55, 1, .1, 200);
  const add = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };

  // Ground: dots and wires that share one wave shader
  const uni = { t: { value: 0 }, ptr: { value: new V(0, 0, 0) }, px: { value: 1 }, drops: { value: Array.from({ length: DROPS }, () => new V(0, 0, -99)) } };
  const wave = `uniform float t,px;uniform vec3 ptr;uniform vec3 drops[${DROPS}];varying float h;varying float far;
  void main(){vec3 p=position;float r=0.;
    h=sin(p.x*.22+t*.7)*.55+cos(p.z*.26-t*.5)*.55+sin((p.x+p.z)*.11+t*.35)*.8;
    for(int i=0;i<${DROPS};i++){float a=t-drops[i].z,d=distance(p.xz,drops[i].xy);
      if(a>0.&&a<4.)r+=sin((d-a*7.)*1.3)*exp(-abs(d-a*7.)*.45)*(1.-a/4.)*2.;}
    h+=r+ptr.z*2.6*exp(-dot(p.xz-ptr.xy,p.xz-ptr.xy)*.035);
    p.y+=h;vec4 m=modelViewMatrix*vec4(p,1.);far=smoothstep(70.,16.,-m.z);
    gl_PointSize=px*(46.+max(h,0.)*26.)/-m.z;gl_Position=projectionMatrix*m;}`;
  const paint = (dot, a) => `varying float h;varying float far;void main(){float k=1.;
    ${dot ? "k=smoothstep(.5,.1,length(gl_PointCoord-.5));" : ""}
    vec3 c=mix(vec3(.08,.34,.5),vec3(.15,.76,1.),smoothstep(-1.,1.,h));c=mix(c,vec3(.69,.55,1.),smoothstep(1.1,2.8,h));
    gl_FragColor=vec4(c,k*far*(${a}+max(h,0.)*.16));}`;
  const NX = small ? 44 : 84, NZ = small ? 40 : 56, gx = i => (i / (NX - 1) - .5) * 110, gz = j => 14 - j / (NZ - 1) * 80;
  const pos = [], idx = [];
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
    const n = j * NX + i; pos.push(gx(i), FLOOR, gz(j));
    if (i < NX - 1) idx.push(n, n + 1);
    if (j < NZ - 1) idx.push(n, n + NX);
  }
  const attr = new THREE.Float32BufferAttribute(pos, 3);
  const dots = new THREE.BufferGeometry().setAttribute("position", attr), grid = new THREE.BufferGeometry().setAttribute("position", attr).setIndex(idx);
  const ground = new THREE.Points(dots, new THREE.ShaderMaterial({ uniforms: uni, vertexShader: wave, fragmentShader: paint(true, .55), ...add }));
  const wires = new THREE.LineSegments(grid, new THREE.ShaderMaterial({ uniforms: uni, vertexShader: wave, fragmentShader: paint(false, .13), ...add }));
  ground.frustumCulled = wires.frustumCulled = false;
  scene.add(ground, wires);

  // Soft glow used for every light in the sky
  const s = document.createElement("canvas"); s.width = s.height = 64;
  const x = s.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "#fff"); g.addColorStop(.18, "rgba(255,255,255,.85)"); g.addColorStop(.4, "rgba(255,255,255,.18)"); g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  const glow = new THREE.CanvasTexture(s);
  const lights = (n, size, opacity = 1) => {
    const o = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ size, map: glow, vertexColors: true, opacity, ...add }));
    o.geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    o.geometry.setAttribute("color", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    o.frustumCulled = false; return o;
  };
  const put = (o, i, p, c, k = 1) => { o.geometry.attributes.position.setXYZ(i, p.x, p.y, p.z); o.geometry.attributes.color.setXYZ(i, c.r * k, c.g * k, c.b * k); };
  const sent = (...o) => o.forEach(m => { m.geometry.attributes.position.needsUpdate = m.geometry.attributes.color.needsUpdate = true; });
  const CY = new THREE.Color("#25c2ff"), VI = new THREE.Color("#a68bff"), HOT = new THREE.Color("#d9f6ff");

  // Services: a cloud with a gap in the middle so your name stays readable
  const N = small ? 46 : 96, cloud = new THREE.Group(), nodes = [];
  while (nodes.length < N) {
    const p = new V(rand(-25, 25), rand(-5, 14), rand(-22, 5));
    if (Math.hypot(p.x / 11, (p.y - 3) / 6) < 1 && p.z > -12) continue;
    nodes.push({ base: p, p: p.clone(), f: rand(0, 6.3), c: nodes.length % 5 ? CY : VI, near: [], heat: 0 });
  }
  const links = [];
  nodes.forEach((a, i) => nodes.map((b, j) => [a.base.distanceTo(b.base), j]).sort((m, n) => m[0] - n[0]).slice(1, 4).forEach(([d, j]) => {
    if (d < 11 && !a.near.includes(j)) { a.near.push(j); nodes[j].near.push(i); links.push([i, j]); }
  }));
  const stars = lights(N, 1.5), lp = new Float32Array(links.length * 6), lc = new Float32Array(links.length * 6);
  const net = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ vertexColors: true, ...add }));
  net.geometry.setAttribute("position", new THREE.BufferAttribute(lp, 3)); net.geometry.setAttribute("color", new THREE.BufferAttribute(lc, 3)); net.frustumCulled = false;

  // Requests, each with a short fading tail
  const REQ = small ? 9 : 20, TAIL = 7, trail = lights(REQ * TAIL, 1.15), reqs = [];
  const linked = nodes.filter(n => n.near.length);
  const route = (q, from) => { q.a = from || linked[Math.random() * linked.length | 0]; q.b = nodes[q.a.near[Math.random() * q.a.near.length | 0]]; q.k = 0; q.hops = 2 + (Math.random() * 4 | 0); q.fall = null; q.past = Array.from({ length: TAIL }, () => q.a.p.clone()); return q; };
  for (let i = 0; i < REQ; i++) reqs.push(route({ c: i % 4 ? CY : VI, v: rand(.7, 1.3) }));
  const dust = lights(small ? 120 : 320, .22, .7);
  for (let i = 0; i < dust.geometry.attributes.position.count; i++) put(dust, i, new V(rand(-45, 45), rand(-8, 24), rand(-45, 10)), i % 6 ? CY : VI, rand(.3, 1));
  cloud.add(stars, net, trail); scene.add(cloud, dust);

  let drop = 0, time = 0;
  const ripple = (px, pz) => uni.drops.value[drop++ % DROPS].set(px, pz, time);

  const step = dt => {
    time += dt; uni.t.value = time;
    nodes.forEach((n, i) => {
      n.p.set(n.base.x + Math.sin(time * .35 + n.f) * .7, n.base.y + Math.sin(time * .5 + n.f * 2) * .6, n.base.z + Math.cos(time * .3 + n.f) * .7);
      n.heat *= Math.exp(-dt * 2.4); put(stars, i, n.p, n.c, .5 + n.heat * 1.3);
    });
    links.forEach(([i, j], k) => [nodes[i], nodes[j]].forEach((n, e) => {
      const o = k * 6 + e * 3, b = .17 + n.heat * .6;
      lp[o] = n.p.x; lp[o + 1] = n.p.y; lp[o + 2] = n.p.z; lc[o] = n.c.r * b; lc[o + 1] = n.c.g * b; lc[o + 2] = n.c.b * b;
    }));
    net.geometry.attributes.position.needsUpdate = net.geometry.attributes.color.needsUpdate = true;
    reqs.forEach((q, i) => {
      const head = q.past.pop();
      if (q.fall) {
        q.speed += dt * 16; q.fall.y -= q.speed * dt; head.copy(q.fall);
        if (q.fall.y < FLOOR) { const w = cloud.localToWorld(q.fall.clone()); ripple(w.x, w.z); route(q); }
      } else {
        q.k += dt * q.v; head.lerpVectors(q.a.p, q.b.p, Math.min(q.k, 1));
        if (q.k >= 1) {
          q.b.heat = 1;
          if (--q.hops > 0) { q.a = q.b; q.b = nodes[q.a.near[Math.random() * q.a.near.length | 0]]; q.k = 0; }
          else { q.fall = q.b.p.clone(); q.speed = 1; }
        }
      }
      if (q.past.length < TAIL) q.past.unshift(head);
      q.past.forEach((p, k) => put(trail, i * TAIL + k, p, k ? q.c : HOT, (1 - k / TAIL) ** 1.6));
    });
    sent(stars, trail);
  };

  // Pointer, click, scroll
  const aim = { x: 0, y: 0 }, now = { x: 0, y: 0, s: 0 }, ray = new THREE.Raycaster(), flat = new THREE.Plane(new V(0, 1, 0), -FLOOR), hit = new V();
  let push = 0;
  const ground3 = e => { ray.setFromCamera({ x: e.clientX / innerWidth * 2 - 1, y: 1 - e.clientY / innerHeight * 2 }, cam); return ray.ray.intersectPlane(flat, hit) && hit.z > -60; };
  addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    aim.x = e.clientX / innerWidth * 2 - 1; aim.y = e.clientY / innerHeight * 2 - 1;
    push = ground3(e) ? 1 : 0; if (push) { uni.ptr.value.x = hit.x; uni.ptr.value.y = hit.z; }
  }, { passive: true });
  addEventListener("pointerdown", e => {
    if (calm || scrollY > innerHeight * .7) return;
    if (ground3(e)) return ripple(hit.x, hit.z);
    const to = n => { const v = cloud.localToWorld(n.p.clone()).project(cam); return Math.hypot(v.x - (e.clientX / innerWidth * 2 - 1), v.y - (1 - e.clientY / innerHeight * 2)); };
    const n = linked.reduce((a, b) => to(b) < to(a) ? b : a); n.heat = 1.6;
    reqs.slice(0, 6).forEach(q => route(q, n));
  });

  const look = dt => {
    const e = 1 - Math.exp(-dt * 3), scr = Math.min(scrollY / innerHeight, 1);
    now.x += (aim.x - now.x) * e; now.y += (aim.y - now.y) * e; now.s += (scr - now.s) * e; uni.ptr.value.z += (push - uni.ptr.value.z) * e;
    cloud.rotation.y = now.x * .1 + Math.sin(time * .08) * .12;
    cam.position.set(now.x * 3.2, 2.5 - now.y * 1.6 - now.s * 4, 21 - now.s * 9);
    cam.lookAt(now.x * 1.2, .5 - now.s * 3.5, -8);
    canvas.style.opacity = 1 - now.s * .72;      // quiet behind the reading sections
  };
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75), w = canvas.clientWidth, h = canvas.clientHeight;
    gl.setPixelRatio(d); gl.setSize(w, h, false); uni.px.value = d * h / 800; cam.aspect = w / h; cam.fov = w < h ? 72 : 55; cam.updateProjectionMatrix();
  };
  size();
  for (let i = 0; i < 150; i++) step(1 / 30);    // open mid-action
  let last = 0;
  const frame = t => { const dt = Math.min((t - last) / 1000, .05); last = t; step(dt); look(dt); gl.render(scene, cam); if (!calm) requestAnimationFrame(frame); };
  requestAnimationFrame(t => { last = t; frame(t); });
  const still = () => { if (calm) { look(1); gl.render(scene, cam); } };
  addEventListener("resize", () => { size(); still(); });
  addEventListener("scroll", still, { passive: true });
}
}
