<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'

const host = ref<HTMLElement | null>(null)
const ready = ref(0)

let dispose = () => {}
let started = false

function setHost(el: unknown) {
  const htmlEl = el as HTMLElement | null
  host.value = htmlEl
  if (!htmlEl || started) return
  started = true
  queueMicrotask(() => {
    htmlEl.dataset.mounted = '1'
    ready.value = 1
    try {
      mountField(htmlEl)
    } catch (error) {
      htmlEl.dataset.error = error instanceof Error ? error.message : String(error)
    }
  })
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value))
}

function smooth(value: number, edge0: number, edge1: number) {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

function makeStipple() {
  const width = 1680
  const height = 480
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  ctx.fillStyle = '#090807'
  ctx.fillRect(0, 0, width, height)
  const gap = 7
  for (let y = 2; y < height; y += gap) {
    for (let x = 2; x < width; x += gap) {
      const nx = x / width
      const ny = y / height
      const edge = smooth(nx, 0, 0.055) * smooth(1 - nx, 0, 0.05)
        * smooth(ny, 0, 0.11) * smooth(1 - ny, 0, 0.1)
      const dx = nx - 0.58
      const dy = ny - 0.46
      const pool = Math.exp(-(dx * dx * 14 + dy * dy * 8))
      const tone = edge * (0.38 + nx * 0.34) * (0.78 + 0.22 * Math.sin(nx * 7.2)) * (1 - pool * 0.62)
      if (tone < 0.05) continue
      const warm = smooth(nx, 0.45, 1)
      const red = Math.round(58 + tone * 150 + warm * 18)
      const green = Math.round(64 + tone * 142)
      const blue = Math.round(52 + tone * 112 - warm * 10)
      ctx.fillStyle = `rgb(${red},${green},${blue})`
      ctx.fillRect(x, y, 2, 2)
    }
  }
  return canvas
}

function mountField(el: HTMLElement) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const cores = navigator.hardwareConcurrency || 8
  const lowPower = coarse || cores <= 4
  const stipple = makeStipple()
  const aspect = stipple.width / stipple.height

  const canvas = document.createElement('canvas')
  canvas.className = 'sh-canvas'
  el.appendChild(canvas)
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    powerPreference: 'high-performance',
  })
  if (!gl) {
    el.dataset.error = 'WebGL2 unavailable'
    return
  }
  gl.getExtension('EXT_color_buffer_float')
  gl.getExtension('OES_texture_float_linear')

  const compile = (vertex: string, fragment: string) => {
    const make = (type: number, source: string) => {
      const shader = gl.createShader(type)
      if (!shader) throw new Error('shader')
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const log = gl.getShaderInfoLog(shader) || 'shader'
        gl.deleteShader(shader)
        throw new Error(log)
      }
      return shader
    }
    const program = gl.createProgram()
    if (!program) throw new Error('program')
    const vs = make(gl.VERTEX_SHADER, vertex)
    const fs = make(gl.FRAGMENT_SHADER, fragment)
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    gl.deleteShader(vs)
    gl.deleteShader(fs)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) || 'link')
    }
    const uniforms: Record<string, WebGLUniformLocation | null> = {}
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS)
    for (let i = 0; i < count; i++) {
      const info = gl.getActiveUniform(program, i)
      if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name)
    }
    return { program, uniforms }
  }

  const noise = `
float hash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p); vec2 f=fract(p); vec2 u=f*f*f*(f*(f*6.0-15.0)+10.0);
  return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),u.x), mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),u.x), u.y); }
vec2 ambientField(vec2 uv, float t){
  vec2 q = uv*vec2(3.2,1.7);
  vec2 a = vec2(vnoise(q+vec2(t*0.11,0.0))-0.5, vnoise(q+vec2(5.2,t*0.08)+3.1)-0.5);
  vec2 q2 = uv*vec2(7.5,4.0) + vec2(-t*0.19, t*0.13);
  vec2 b = vec2(vnoise(q2+1.7)-0.5, vnoise(q2+9.3)-0.5);
  return a + b*0.45;
}
float energyAt(vec2 rectPx, vec2 mouse, float radius, float presence, float wakeEnergy){
  vec2 d = rectPx - mouse;
  float f = exp(-dot(d,d)/(radius*radius))*presence;
  return smoothstep(0.06, 0.5, f*1.15 + wakeEnergy*1.7);
}
`
  const quadVs = `#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUv;
void main(){ vUv = aPos*0.5+0.5; gl_Position = vec4(aPos,0.0,1.0); }
`
  const flow = compile(quadVs, `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uPrev;
uniform vec2 uTexel;
uniform vec2 uMouse;
uniform vec2 uVel;
uniform vec2 uSize;
uniform float uRadius;
uniform float uPresence;
uniform float uDecay;
vec2 decV(vec4 c){ return (c.rg*255.0-128.0)/127.0; }
void main(){
  vec2 v0 = decV(texture(uPrev, vUv));
  vec2 uv = vUv - v0*uTexel*2.5;
  vec4 c = texture(uPrev, uv)*0.52
    + 0.12*(texture(uPrev, uv+vec2(uTexel.x,0.0)) + texture(uPrev, uv-vec2(uTexel.x,0.0))
          + texture(uPrev, uv+vec2(0.0,uTexel.y)) + texture(uPrev, uv-vec2(0.0,uTexel.y)));
  vec2 v = decV(c);
  float p = c.b;
  vec2 d = (vUv-uMouse)*uSize;
  float f = exp(-dot(d,d)/(uRadius*uRadius))*uPresence;
  float sp = clamp(length(uVel)*2.5, 0.0, 1.0);
  v += uVel*f*0.22;
  p = max(p, f*sp);
  v *= uDecay;
  p *= uDecay;
  v = sign(v)*max(abs(v)-1.2/127.0, 0.0);
  p = max(p-1.2/255.0, 0.0);
  v = clamp(v, -1.0, 1.0);
  o = vec4((v*127.0+128.0)/255.0, p, 1.0);
}
`)
  const sim = compile(quadVs, `#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uState;
uniform sampler2D uHome;
uniform sampler2D uFlow;
uniform vec2 uSize;
uniform vec2 uMouse;
uniform float uRadius;
uniform float uPresence;
uniform float uStrength;
uniform float uSpread;
uniform float uTurb;
uniform float uReturn;
uniform float uTime;
uniform float uDt;
${noise}
vec2 curl(vec2 p){
  const float e = 0.35;
  float a = vnoise(p+vec2(0.0,e)) - vnoise(p-vec2(0.0,e));
  float b = vnoise(p+vec2(e,0.0)) - vnoise(p-vec2(e,0.0));
  return vec2(a, -b)/(2.0*e);
}
void main(){
  ivec2 ij = ivec2(gl_FragCoord.xy);
  vec4 hm = texelFetch(uHome, ij, 0);
  if(hm.w <= 0.0){ o = vec4(0.0); return; }
  vec4 st = texelFetch(uState, ij, 0);
  vec2 off = st.xy;
  vec2 vel = st.zw;
  float sd = hm.z;
  float light = 0.45 + sd*1.1;
  vec2 p = hm.xy*uSize + off;
  vec4 fl = texture(uFlow, clamp(p/uSize, 0.0, 1.0));
  vec2 wake = (fl.rg*255.0-128.0)/127.0;
  float pr = fl.b;
  vec2 toM = p - uMouse;
  float r2 = dot(toM,toM);
  float f = exp(-r2/(uRadius*uRadius))*uPresence;
  vec2 n = toM*inversesqrt(r2+1.0);
  float e = clamp(pr*2.0 + f, 0.0, 1.0);
  vec2 acc = vec2(0.0);
  acc += n*f*1.25*uStrength*uSpread*light;
  acc += vec2(-n.y, n.x)*f*1.45*uStrength*uSpread*(0.4+sd);
  acc += (wake*42.0*uSpread*light - vel)*e*0.08;
  vec2 q = p*0.0095 + vec2(uTime*0.35, -uTime*0.2);
  vec2 c = curl(q) + 0.5*curl(q*2.3 + 7.1);
  acc += c*e*1.2*uSpread*uTurb*light;
  float k = (0.006 + 0.02*uReturn)*(0.65+sd*0.7);
  acc -= off*k;
  vel += acc*uDt;
  vel *= pow(mix(0.93, 0.955, e), uDt);
  off += vel*uDt;
  if(dot(off,off) < 0.0004 && dot(vel,vel) < 0.0004){ off = vec2(0.0); vel = vec2(0.0); }
  o = vec4(off, vel);
}
`)
  const picture = compile(quadVs, `#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uImg;
uniform sampler2D uFlow;
uniform vec2 uRes;
uniform float uDpr;
uniform vec4 uRect;
uniform vec3 uBg;
uniform vec3 uImgBg;
uniform vec2 uMouse;
uniform float uPresence;
uniform float uRadius;
uniform float uStrength;
uniform float uTime;
${noise}
void main(){
  vec2 px = vec2(gl_FragCoord.x, uRes.y*uDpr - gl_FragCoord.y)/uDpr;
  vec2 size = uRect.zw;
  vec2 uv = (px-uRect.xy)/size;
  if(uv.x < -0.05 || uv.x > 1.05 || uv.y < -0.12 || uv.y > 1.12){ o = vec4(0.0); return; }
  vec4 fl = texture(uFlow, clamp(uv,0.0,1.0));
  vec2 vel = (fl.rg*255.0-128.0)/127.0;
  vec2 rp = uv*size;
  vec2 toM = rp - uMouse;
  float fall = exp(-dot(toM,toM)/(uRadius*uRadius))*uPresence;
  vec2 disp = -toM*0.22*uStrength*fall - vel*10.0*uStrength;
  vec2 suv = uv + disp/size;
  vec4 tx = texture(uImg, suv);
  vec3 col = tx.rgb;
  vec2 e = smoothstep(vec2(0.0), vec2(0.004,0.01), suv) * smoothstep(vec2(1.0), vec2(0.996,0.99), suv);
  float key = smoothstep(0.012, 0.05, length(col-uImgBg));
  float E = energyAt(rp, uMouse, uRadius, uPresence, fl.b);
  float A = key*e.x*e.y*(1.0-E);
  vec3 mat = col*(uBg/max(uImgBg, vec3(0.001)));
  o = vec4(mat*A, A);
}
`)
  const particles = compile(`#version 300 es
precision highp float;
layout(location=0) in vec2 aCorner;
uniform sampler2D uState;
uniform sampler2D uHome;
uniform sampler2D uCol;
uniform sampler2D uFlow;
uniform int uTexW;
uniform vec4 uRect;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uRadius;
uniform float uPresence;
uniform float uDot;
uniform float uTime;
uniform float uStreak;
out vec2 vLocal;
out float vHalfLen;
out float vR;
out vec3 vCol;
out float vA;
${noise}
void main(){
  int id = gl_InstanceID;
  ivec2 ij = ivec2(id % uTexW, id / uTexW);
  vec4 hm = texelFetch(uHome, ij, 0);
  vec4 st = texelFetch(uState, ij, 0);
  vec4 cl = texelFetch(uCol, ij, 0);
  float wakeE = texture(uFlow, hm.xy).b;
  float E = energyAt(hm.xy*uRect.zw, uMouse, uRadius, uPresence, wakeE);
  float lift = smoothstep(0.35, 2.5, length(st.xy));
  float a = max(E, lift);
  if(a < 0.01 || hm.w <= 0.0){ gl_Position = vec4(2.0); return; }
  vec2 base = uRect.xy + hm.xy*uRect.zw + st.xy;
  vec2 v = st.zw;
  float sp = length(v);
  vec2 dir = sp > 0.001 ? v/sp : vec2(1.0,0.0);
  float r = uDot*hm.w*0.5;
  float len = min(sp*1.25, 18.0)*uStreak;
  vec2 lc = aCorner*vec2(r*1.7 + len*0.5 + 1.0, r + 1.0);
  vec2 center = base - dir*len*0.5;
  vec2 world = center + dir*lc.x + vec2(-dir.y, dir.x)*lc.y;
  vec2 clip = world/uRes*2.0-1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  vLocal = lc;
  vHalfLen = len*0.5;
  vR = r;
  vec3 col = cl.rgb;
  float glint = smoothstep(2.0, 16.0, sp);
  col = mix(col, min(col*1.18 + vec3(0.07,0.075,0.085), vec3(1.0)), glint*0.75);
  vCol = col;
  vA = a;
}
`, `#version 300 es
precision highp float;
in vec2 vLocal;
in float vHalfLen;
in float vR;
in vec3 vCol;
in float vA;
uniform float uDpr;
out vec4 o;
void main(){
  vec2 q = vec2(max(abs(vLocal.x)-vHalfLen, 0.0), vLocal.y);
  float d = length(q) - vR;
  float a = clamp(0.5 - d*uDpr, 0.0, 1.0);
  float tail = vHalfLen > 0.0 ? clamp(0.5 - vLocal.x/(2.0*(vHalfLen+vR)), 0.0, 1.0) : 0.0;
  a *= 1.0 - tail*0.55;
  a *= vA;
  if(a < 0.004) discard;
  o = vec4(vCol*a, a);
}
`)

  const quad = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, quad)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const vao = gl.createVertexArray()
  gl.bindVertexArray(vao)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

  const cols = Math.round((lowPower ? 640 : 1000))
  const rows = Math.max(1, Math.round(cols / aspect))
  const sample = document.createElement('canvas')
  sample.width = cols
  sample.height = rows
  const sctx = sample.getContext('2d', { willReadFrequently: true })
  if (!sctx) throw new Error('sample')
  sctx.drawImage(stipple, 0, 0, cols, rows)
  const pixels = sctx.getImageData(0, 0, cols, rows).data
  const imgBg = [9 / 255, 8 / 255, 7 / 255]
  const home: number[] = []
  const colors: number[] = []
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4
      const r = pixels[i] / 255
      const g = pixels[i + 1] / 255
      const b = pixels[i + 2] / 255
      const dist = Math.hypot(r - imgBg[0], g - imgBg[1], b - imgBg[2])
      if (dist < 0.045) continue
      home.push((x + 0.5) / cols, (y + 0.5) / rows, Math.random(), 0.85 + Math.random() * 0.3)
      colors.push(pixels[i], pixels[i + 1], pixels[i + 2], 255)
    }
  }
  const count = home.length / 4
  const texH = Math.max(1, Math.ceil(count / 1024))
  const homeData = new Float32Array(4 * 1024 * texH)
  homeData.set(home)
  const colorData = new Uint8Array(4 * 1024 * texH)
  colorData.set(colors)

  const makeTex = (internal: number, w: number, h: number, format: number, type: number, data: ArrayBufferView | null, filter: number) => {
    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, type, data)
    return tex
  }

  let stateInternal: number = gl.RGBA32F
  let stateType: number = gl.FLOAT
  const probe = gl.createFramebuffer()
  const probeTex = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, probeTex)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 4, 4, 0, gl.RGBA, gl.FLOAT, null)
  gl.bindFramebuffer(gl.FRAMEBUFFER, probe)
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, probeTex, 0)
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
    stateInternal = gl.RGBA16F
    stateType = gl.HALF_FLOAT
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null)
  gl.deleteTexture(probeTex)
  gl.deleteFramebuffer(probe)

  const homeTex = makeTex(stateInternal, 1024, texH, gl.RGBA, stateType, homeData, gl.NEAREST)
  const colTex = makeTex(gl.RGBA8, 1024, texH, gl.RGBA, gl.UNSIGNED_BYTE, colorData, gl.NEAREST)
  const stateTex = [0, 1].map(() => makeTex(stateInternal, 1024, texH, gl.RGBA, stateType, null, gl.NEAREST))
  const stateFb = stateTex.map((tex) => {
    const fb = gl.createFramebuffer()
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
      throw new Error('Float targets are not available')
    }
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    return fb
  })

  const imgTex = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, imgTex)
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, stipple)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)

  const flowW = 256
  const flowH = Math.max(32, Math.round(flowW / aspect))
  const flowTex = [0, 1].map(() => makeTex(gl.RGBA8, flowW, flowH, gl.RGBA, gl.UNSIGNED_BYTE, null, gl.LINEAR))
  const flowFb = flowTex.map((tex) => {
    const fb = gl.createFramebuffer()
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)
    gl.clearColor(0.5, 0.5, 0, 1)
    gl.clear(gl.COLOR_BUFFER_BIT)
    return fb
  })
  gl.bindFramebuffer(gl.FRAMEBUFFER, null)

  let flowIdx = 0
  let stateIdx = 0
  let cssW = 1
  let cssH = 1
  let dpr = 1
  const rect = { x: 0, y: 0, w: 1, h: 1 }
  const mouse = { x: -9999, y: -9999 }
  const prev = { x: -9999, y: -9999 }
  const target = { x: -9999, y: -9999 }
  const vel = { x: 0, y: 0 }
  let presence = 0
  let presenceTarget = 0
  let flowing = 0
  let burst = 0
  let settle = 1e9
  let time = 0
  let running = false
  let frame = 0
  let last = 0
  const bg = [9 / 255, 8 / 255, 7 / 255]

  const radiusPx = () => 220 * clamp(rect.w / 1400, 0.6, 1.25)

  const fit = () => {
    cssW = Math.max(el.clientWidth, 1)
    cssH = Math.max(el.clientHeight, 1)
    dpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 1.75)
    if (cssW * cssH * dpr * dpr > 4_500_000) dpr = Math.max(1, Math.sqrt(4_500_000 / (cssW * cssH)))
    const nextW = Math.round(cssW * dpr)
    const nextH = Math.round(cssH * dpr)
    if (canvas.width !== nextW || canvas.height !== nextH) {
      canvas.width = nextW
      canvas.height = nextH
    }
    const narrow = cssW < 820
    let w = cssW * (narrow ? 0.94 : 0.86)
    let h = w / aspect
    const maxH = cssH * (narrow ? 0.34 : 0.4)
    if (h > maxH) {
      h = maxH
      w = h * aspect
    }
    rect.w = w
    rect.h = h
    rect.x = (cssW - w) / 2
    rect.y = narrow ? 78 : Math.max(92, cssH * 0.16)
  }

  const clearFlow = () => {
    for (const fb of flowFb) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb)
      gl.viewport(0, 0, flowW, flowH)
      gl.clearColor(0.5, 0.5, 0, 1)
      gl.clear(gl.COLOR_BUFFER_BIT)
    }
  }
  const clearState = () => {
    for (const fb of stateFb) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb)
      gl.viewport(0, 0, 1024, texH)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
  }

  const draw = (active: boolean) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.disable(gl.BLEND)
    gl.bindVertexArray(vao)
    gl.useProgram(picture.program)
    const u = picture.uniforms
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, imgTex)
    gl.uniform1i(u.uImg, 0)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, flowTex[flowIdx])
    gl.uniform1i(u.uFlow, 1)
    gl.uniform2f(u.uRes, cssW, cssH)
    gl.uniform1f(u.uDpr, dpr)
    gl.uniform4f(u.uRect, rect.x, rect.y, rect.w, rect.h)
    gl.uniform3f(u.uBg, bg[0], bg[1], bg[2])
    gl.uniform3f(u.uImgBg, imgBg[0], imgBg[1], imgBg[2])
    gl.uniform2f(u.uMouse, mouse.x - rect.x, mouse.y - rect.y)
    gl.uniform1f(u.uPresence, Math.max(presence, burst))
    gl.uniform1f(u.uRadius, radiusPx())
    gl.uniform1f(u.uStrength, reduce ? 0.5 : 1)
    gl.uniform1f(u.uTime, time)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    if (!active || count === 0) return
    const p = particles.uniforms
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.useProgram(particles.program)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, stateTex[stateIdx])
    gl.uniform1i(p.uState, 0)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, homeTex)
    gl.uniform1i(p.uHome, 1)
    gl.activeTexture(gl.TEXTURE2)
    gl.bindTexture(gl.TEXTURE_2D, colTex)
    gl.uniform1i(p.uCol, 2)
    gl.activeTexture(gl.TEXTURE3)
    gl.bindTexture(gl.TEXTURE_2D, flowTex[flowIdx])
    gl.uniform1i(p.uFlow, 3)
    gl.uniform1i(p.uTexW, 1024)
    gl.uniform4f(p.uRect, rect.x, rect.y, rect.w, rect.h)
    gl.uniform2f(p.uRes, cssW, cssH)
    gl.uniform2f(p.uMouse, mouse.x - rect.x, mouse.y - rect.y)
    gl.uniform1f(p.uRadius, radiusPx())
    gl.uniform1f(p.uPresence, Math.max(presence, burst))
    gl.uniform1f(p.uDot, 1.45 * (rect.w / cols))
    gl.uniform1f(p.uTime, time)
    gl.uniform1f(p.uStreak, reduce ? 0 : 1)
    gl.uniform1f(p.uDpr, dpr)
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count)
    gl.disable(gl.BLEND)
  }

  const stepFlow = (dt: number) => {
    const next = 1 - flowIdx
    gl.bindFramebuffer(gl.FRAMEBUFFER, flowFb[next])
    gl.viewport(0, 0, flowW, flowH)
    gl.disable(gl.BLEND)
    gl.useProgram(flow.program)
    gl.bindVertexArray(vao)
    const u = flow.uniforms
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, flowTex[flowIdx])
    gl.uniform1i(u.uPrev, 0)
    gl.uniform2f(u.uTexel, 1 / flowW, 1 / flowH)
    gl.uniform2f(u.uMouse, (mouse.x - rect.x) / rect.w, (mouse.y - rect.y) / rect.h)
    gl.uniform2f(u.uVel, clamp(vel.x / 40, -1, 1), clamp(vel.y / 40, -1, 1))
    gl.uniform2f(u.uSize, rect.w, rect.h)
    gl.uniform1f(u.uRadius, radiusPx())
    gl.uniform1f(u.uPresence, Math.max(presence, burst))
    gl.uniform1f(u.uDecay, Math.pow(0.96, dt))
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    flowIdx = next
  }

  const stepSim = (dt: number) => {
    const next = 1 - stateIdx
    gl.bindFramebuffer(gl.FRAMEBUFFER, stateFb[next])
    gl.viewport(0, 0, 1024, texH)
    gl.disable(gl.BLEND)
    gl.useProgram(sim.program)
    gl.bindVertexArray(vao)
    const u = sim.uniforms
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, stateTex[stateIdx])
    gl.uniform1i(u.uState, 0)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, homeTex)
    gl.uniform1i(u.uHome, 1)
    gl.activeTexture(gl.TEXTURE2)
    gl.bindTexture(gl.TEXTURE_2D, flowTex[flowIdx])
    gl.uniform1i(u.uFlow, 2)
    gl.uniform2f(u.uSize, rect.w, rect.h)
    gl.uniform2f(u.uMouse, mouse.x - rect.x, mouse.y - rect.y)
    gl.uniform1f(u.uRadius, radiusPx())
    gl.uniform1f(u.uPresence, Math.max(presence, burst))
    gl.uniform1f(u.uStrength, (reduce ? 0.5 : 1) * (1 + 1.5 * burst))
    gl.uniform1f(u.uSpread, 1)
    gl.uniform1f(u.uTurb, reduce ? 0.3 : 1)
    gl.uniform1f(u.uReturn, 1)
    gl.uniform1f(u.uTime, time)
    gl.uniform1f(u.uDt, dt)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    stateIdx = next
  }

  const wake = () => {
    if (running || reduce) return
    running = true
    last = performance.now()
    frame = requestAnimationFrame(loop)
  }
  const loop = (now: number) => {
    if (!running) return
    const dt = clamp((now - last) / 16.6667, 0.25, 3)
    last = now
    const follow = 1 - Math.pow(0.78, dt)
    mouse.x += (target.x - mouse.x) * follow
    mouse.y += (target.y - mouse.y) * follow
    vel.x += (clamp((mouse.x - prev.x) / dt, -60, 60) - vel.x) * 0.5
    vel.y += (clamp((mouse.y - prev.y) / dt, -60, 60) - vel.y) * 0.5
    prev.x = mouse.x
    prev.y = mouse.y
    const pin = presenceTarget > presence ? 0.1 : 0.035
    presence += (presenceTarget - presence) * (1 - Math.pow(1 - pin, dt))
    if (presence < 0.001 && presenceTarget === 0) presence = 0
    const fin = presenceTarget > flowing ? 0.05 : 0.018
    flowing += (presenceTarget - flowing) * (1 - Math.pow(1 - fin, dt))
    if (flowing < 0.002 && presenceTarget === 0) flowing = 0
    time += dt * (1 + 1.6 * flowing) / 60
    stepFlow(dt)
    stepSim(dt)
    burst = Math.max(0, burst - 0.1 * dt)
    const hot = presence > 0.001 || burst > 0
    settle = hot ? 0 : settle + dt
    if (!hot && settle >= 270) {
      clearFlow()
      clearState()
      draw(false)
      running = false
      return
    }
    draw(true)
    frame = requestAnimationFrame(loop)
  }

  const onMove = (event: PointerEvent) => {
    const bounds = el.getBoundingClientRect()
    const inside = event.clientX >= bounds.left && event.clientX <= bounds.right
      && event.clientY >= bounds.top && event.clientY <= bounds.bottom
    if (!inside) {
      if (presenceTarget !== 0) {
        presenceTarget = 0
        wake()
      }
      return
    }
    const x = event.clientX - bounds.left
    const y = event.clientY - bounds.top
    if (mouse.x < -9000) {
      mouse.x = prev.x = x
      mouse.y = prev.y = y
    }
    target.x = x
    target.y = y
    presenceTarget = 1
    settle = 0
    wake()
  }
  window.addEventListener('pointermove', onMove, { passive: true })
  const onLeave = () => {
    presenceTarget = 0
    wake()
  }
  window.addEventListener('pointerleave', onLeave)

  const observer = new ResizeObserver(() => {
    fit()
    if (!running) draw(false)
  })
  observer.observe(el)
  fit()
  draw(false)

  dispose = () => {
    running = false
    if (frame) cancelAnimationFrame(frame)
    observer.disconnect()
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerleave', onLeave)
    gl.deleteBuffer(quad)
    gl.deleteVertexArray(vao)
    for (const tex of [...flowTex, ...stateTex, imgTex, homeTex, colTex]) gl.deleteTexture(tex)
    for (const fb of [...flowFb, ...stateFb]) gl.deleteFramebuffer(fb)
    for (const item of [flow, sim, picture, particles]) gl.deleteProgram(item.program)
    canvas.remove()
  }
}

onBeforeUnmount(() => dispose())
</script>

<template>
  <div :ref="setHost" class="cursor-field" aria-hidden="true" :data-ready="ready" />
</template>

<style scoped>
.cursor-field {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}

:deep(.sh-canvas) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
}
</style>
