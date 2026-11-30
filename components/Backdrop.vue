<script setup lang="ts">
// Slowly drifting contour lines behind every page. Drawn with WebGL2; without it the plain page colour stays.
const canvas = ref<HTMLCanvasElement>();
const colorMode = useColorMode();

const FRAG = `#version 300 es
precision highp float;
uniform vec2 r; uniform float t, s, dark;
out vec4 o;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
float fbm(vec2 p) { float v = 0., a = .5; for (int i = 0; i < 4; i++) { v += a * n(p); p = p * 2.03 + 7.1; a *= .5; } return v; }
void main() {
  vec2 uv = gl_FragCoord.xy / r.y;
  uv.y -= s;
  vec2 q = uv * 1.3 + vec2(t * .012, t * -.008);
  float f = fbm(q + .6 * fbm(q * 1.7 - t * .01));
  float k = f * 16.;
  float d = abs(fract(k) - .5) / fwidth(k);
  float line = 1. - smoothstep(0., 1.6, d);
  float major = step(.75, fract(k / 4.));                       // every 4th line a bit stronger
  float mask = .25 + .75 * smoothstep(.3, .6, fbm(uv * .7 + t * .006));  // lines only show in drifting patches
  float glow = smoothstep(.55, .0, length(uv - vec2(r.x / r.y * .78, .82 - s * .3)));
  vec3 col = mix(vec3(.11, .49, .55), vec3(.38, .74, .77), dark);
  float a = line * mask * mix(.22, .5, major) * mix(.75, 1., dark) + glow * mix(.06, .10, dark);
  o = vec4(col * a, a);
}`;

onMounted(() => {
  const c = canvas.value!;
  const gl = c.getContext("webgl2", { premultipliedAlpha: true, antialias: false });
  if (!gl) return;
  const sh = (type: number, src: string) => { const x = gl.createShader(type)!; gl.shaderSource(x, src); gl.compileShader(x); return x; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, "#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}"));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const u = (name: string) => gl.getUniformLocation(prog, name);
  const [ur, ut, us, ud] = ["r", "t", "s", "dark"].map(u);

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const t0 = performance.now();
  let raf = 0;
  function draw(now: number) {
    raf = 0;
    const dpr = Math.min(devicePixelRatio, 1.5);
    const w = Math.round(innerWidth * dpr), hgt = Math.round(innerHeight * dpr);
    if (c.width !== w || c.height !== hgt) { c.width = w; c.height = hgt; gl!.viewport(0, 0, w, hgt); }
    gl!.uniform2f(ur, w, hgt);
    gl!.uniform1f(ut, reduced ? 40 : (now - t0) / 1000);
    gl!.uniform1f(us, (scrollY / innerHeight) * 0.25); // parallax: the field moves slower than the page
    gl!.uniform1f(ud, colorMode.value === "dark" ? 1 : 0);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    if (!reduced) raf = requestAnimationFrame(draw);
  }
  // with reduced motion: one still frame, redrawn only when scroll, size or theme change
  const redraw = () => { if (reduced && !raf) raf = requestAnimationFrame(draw); };
  addEventListener("scroll", redraw, { passive: true });
  addEventListener("resize", redraw, { passive: true });
  const stop = watch(() => colorMode.value, redraw);
  raf = requestAnimationFrame(draw);
  onBeforeUnmount(() => { cancelAnimationFrame(raf); removeEventListener("scroll", redraw); removeEventListener("resize", redraw); stop(); });
});
</script>

<template>
  <canvas ref="canvas" aria-hidden="true" class="fixed inset-0 w-full h-full -z-10 pointer-events-none" />
</template>
