import { useEffect, useRef } from 'react';
import { sky } from '../lib/sky';
import { reducedMotion } from '../lib/motion';

const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

const FRAGMENT = `
precision highp float;
uniform vec2 uView; uniform float uScale; uniform float uTime;
uniform vec3 uSun;            // island centre x, y and half length, in CSS pixels
uniform vec3 uTop, uMid, uLow, uGlow;
uniform float uStars, uRing, uRadius, uPulse;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 7.1; a *= .5; } return v; }
vec3 screen(vec3 a, vec3 b){ return 1. - (1. - a) * (1. - clamp(b, 0., 1.)); }

void main(){
  vec2 p = gl_FragCoord.xy / uScale; p.y = uView.y - p.y;
  float v = p.y / uView.y;
  vec3 c = mix(uTop, uMid, smoothstep(0., .58, v));
  c = mix(c, uLow, smoothstep(.42, 1., v));

  // High, wind-drawn cirrus: the ice that makes a halo possible.
  vec2 q = p / uView.y; q = vec2(q.x * .94 + q.y * .34, q.y * .94 - q.x * .34);
  float n = fbm(vec2(q.x * 1.5 + uTime * .012, q.y * 6.) + 1.6 * fbm(q * 2.2 + uTime * .008));
  float ice = smoothstep(.55, 1.15, n);
  c = mix(c, uGlow, ice * .42 * (1. - uStars * .86));

  float R = uRadius * min(uView.x * 1.15, uView.y);
  vec2 s = p - uSun.xy;
  float seg = uSun.z * .35;
  float d = length(vec2(max(abs(s.x) - seg, 0.), s.y)) / R;

  // Ring: crisp warm inner edge, soft cold outer fall-off, darker sky inside.
  c *= 1. - .1 * uRing * (1. - smoothstep(.72, 1., d));
  vec3 x = vec3(d) - vec3(.978, 1., 1.024);
  vec3 ring = smoothstep(vec3(-.05), vec3(.012), x) * exp(-max(x, 0.) * 6.5);
  c = screen(c, ring * uGlow * uRing * (.42 + .6 * n));

  // Sun dogs, on the ring, level with the sun.
  float side = (abs(s.x) - seg) / R - 1.02;
  float dog = exp(-pow(s.y / (R * .1), 2.)) * (side < 0. ? exp(-pow(side * 26., 2.)) : exp(-side * 6.));
  c = screen(c, dog * mix(vec3(1., .74, .52), uGlow, smoothstep(-.02, .09, side)) * uRing * .62);

  // Light spilling around the island itself.
  float edge = length(vec2(max(abs(s.x) - uSun.z, 0.), s.y)) / R;
  c = screen(c, uGlow * uRing * (.95 * exp(-edge * 7.) + .3 * exp(-edge * 2.4)));

  c = screen(c, uGlow * .5 * (1. - uPulse) * exp(-pow((edge - uPulse * 2.6) * 7., 2.)));

  vec2 g = p / 26.; vec2 id = floor(g); float h = hash(id);
  float star = smoothstep(.09, .0, length(fract(g) - .5 - .35 * (vec2(hash(id + 3.), hash(id + 9.)) - .5)));
  c += star * step(.93, h) * uStars * (.45 + .55 * sin(uTime * 1.3 + h * 400.)) * (1. - v * .7);

  c += (hash(gl_FragCoord.xy + fract(uTime)) - .5) / 128.;
  gl_FragColor = vec4(c, 1.);
}`;

function createProgram(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return program;
}

function start(canvas, gl, program, islandRef) {
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const u = Object.fromEntries(
    ['View', 'Scale', 'Time', 'Sun', 'Top', 'Mid', 'Low', 'Glow', 'Stars', 'Ring', 'Radius', 'Pulse']
      .map((name) => [name, gl.getUniformLocation(program, `u${name}`)]),
  );
  const still = reducedMotion();
  let quality = 0.6;
  let slow = 0;
  let last = performance.now();
  let frame;
  let lastKey = '';

  const resize = () => {
    canvas.width = Math.round(window.innerWidth * quality);
    canvas.height = Math.round(window.innerHeight * quality);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.View, window.innerWidth, window.innerHeight);
    gl.uniform1f(u.Scale, quality);
    lastKey = '';
  };

  const draw = (now) => {
    frame = requestAnimationFrame(draw);
    const dt = Math.min(now - last, 100) / 1000;
    last = now;
    // Weak GPU: trade resolution for fluidity. The sky is soft enough to hide it.
    slow = dt > 0.026 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 40 && quality > 0.25) { quality -= 0.15; slow = 0; resize(); }

    const ease = still ? 1 : 1 - Math.exp(-dt * 2.6);
    sky.current = sky.current.map((value, i) => value + (sky.target[i] - value) * ease);
    sky.pulse = still ? 1 : Math.min(1, sky.pulse + dt / 1.1);

    const box = islandRef.current.getBoundingClientRect();
    const c = sky.current;
    if (still) {
      const key = [box.x, box.y, box.width, box.height, sky.halo, ...c].join();
      if (key === lastKey) return;
      lastKey = key;
    }
    gl.uniform1f(u.Time, still ? 0 : now / 1000);
    gl.uniform3f(u.Sun, box.x + box.width / 2, box.y + box.height / 2, box.width / 2);
    gl.uniform3f(u.Top, c[0], c[1], c[2]);
    gl.uniform3f(u.Mid, c[3], c[4], c[5]);
    gl.uniform3f(u.Low, c[6], c[7], c[8]);
    gl.uniform3f(u.Glow, c[9], c[10], c[11]);
    gl.uniform1f(u.Stars, c[12]);
    gl.uniform1f(u.Ring, c[13] * sky.halo);
    gl.uniform1f(u.Radius, c[14]);
    gl.uniform1f(u.Pulse, sky.pulse);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  resize();
  window.addEventListener('resize', resize);
  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
  };
}

/** Full-screen sky whose light source always sits behind the island. */
export default function Sky({ islandRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) return undefined; // the CSS gradient on body remains

    // Compiling takes long on some GPUs: do it after the first paint, off the main thread if possible.
    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    let program;
    let stop = () => {};
    let waiting = setTimeout(function build() {
      program ??= createProgram(gl);
      if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
        waiting = setTimeout(build, 30);
      } else if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
        stop = start(canvas, gl, program, islandRef);
        canvas.style.opacity = 1;
      }
    }, 60);
    return () => { clearTimeout(waiting); stop(); };
  }, [islandRef]);

  return <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 -z-10 h-full w-full opacity-0 transition-opacity duration-1000" />;
}
