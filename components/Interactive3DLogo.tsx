"use client";

import { useEffect, useRef } from "react";

type Props = {
  size?: number;
  className?: string;
  modelPath?: string;
  autoSpin?: boolean;
};

type Geometry = {
  vertices: Float32Array;
  normals: Float32Array;
  count: number;
};

const VERT = `
attribute vec3 aPosition;
attribute vec3 aNormal;
uniform mat4 uMvp;
uniform mat4 uModel;
varying vec3 vNormal;
varying vec3 vPos;
void main(){
  vec4 world = uModel * vec4(aPosition, 1.0);
  vPos = world.xyz;
  vNormal = mat3(uModel) * aNormal;
  gl_Position = uMvp * vec4(aPosition, 1.0);
}`;

const FRAG = `
precision mediump float;
varying vec3 vNormal;
varying vec3 vPos;
void main(){
  vec3 n = normalize(vNormal);
  vec3 lightA = normalize(vec3(0.35, 0.85, 0.55));
  vec3 lightB = normalize(vec3(-0.65, 0.25, 0.75));
  float diff = max(dot(n, lightA), 0.0) * 0.85 + max(dot(n, lightB), 0.0) * 0.35;
  float rim = pow(1.0 - max(dot(n, normalize(vec3(0.0, 0.0, 1.0))), 0.0), 2.0);
  vec3 base = vec3(0.78, 0.03, 0.12);
  vec3 dark = vec3(0.06, 0.00, 0.02);
  vec3 color = mix(dark, base, 0.38 + diff) + rim * vec3(1.0, 0.12, 0.22);
  gl_FragColor = vec4(color, 1.0);
}`;

function shader(gl: WebGLRenderingContext, type: number, source: string) {
  const s = gl.createShader(type);
  if (!s) throw new Error("Shader yaratilmadi");
  gl.shaderSource(s, source);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "Shader xatosi");
  return s;
}

function program(gl: WebGLRenderingContext) {
  const p = gl.createProgram();
  if (!p) throw new Error("Program yaratilmadi");
  gl.attachShader(p, shader(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(p, shader(gl, gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "Program xatosi");
  return p;
}

function parseStl(buffer: ArrayBuffer): Geometry {
  const view = new DataView(buffer);
  const triCount = view.getUint32(80, true);
  const expected = 84 + triCount * 50;
  const vertices: number[] = [];
  const normals: number[] = [];

  if (expected === buffer.byteLength) {
    let offset = 84;
    for (let i = 0; i < triCount; i++) {
      const nx = view.getFloat32(offset, true); offset += 4;
      const ny = view.getFloat32(offset, true); offset += 4;
      const nz = view.getFloat32(offset, true); offset += 4;
      for (let v = 0; v < 3; v++) {
        vertices.push(view.getFloat32(offset, true), view.getFloat32(offset + 4, true), view.getFloat32(offset + 8, true));
        normals.push(nx, ny, nz);
        offset += 12;
      }
      offset += 2;
    }
  } else {
    const text = new TextDecoder().decode(buffer);
    const lines = text.split(/\n+/);
    let current = [0, 0, 1];
    for (const line of lines) {
      const normal = line.trim().match(/^facet\s+normal\s+([\d.Ee+-]+)\s+([\d.Ee+-]+)\s+([\d.Ee+-]+)/);
      if (normal) current = [Number(normal[1]), Number(normal[2]), Number(normal[3])];
      const vertex = line.trim().match(/^vertex\s+([\d.Ee+-]+)\s+([\d.Ee+-]+)\s+([\d.Ee+-]+)/);
      if (vertex) {
        vertices.push(Number(vertex[1]), Number(vertex[2]), Number(vertex[3]));
        normals.push(current[0], current[1], current[2]);
      }
    }
  }

  let minX = Infinity, minY = Infinity, minZ = Infinity, maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
  for (let i = 0; i < vertices.length; i += 3) {
    minX = Math.min(minX, vertices[i]); maxX = Math.max(maxX, vertices[i]);
    minY = Math.min(minY, vertices[i + 1]); maxY = Math.max(maxY, vertices[i + 1]);
    minZ = Math.min(minZ, vertices[i + 2]); maxZ = Math.max(maxZ, vertices[i + 2]);
  }
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2, cz = (minZ + maxZ) / 2;
  const scale = 2.45 / Math.max(maxX - minX, maxY - minY, maxZ - minZ);
  for (let i = 0; i < vertices.length; i += 3) {
    vertices[i] = (vertices[i] - cx) * scale;
    vertices[i + 1] = (vertices[i + 1] - cy) * scale;
    vertices[i + 2] = (vertices[i + 2] - cz) * scale;
  }
  return { vertices: new Float32Array(vertices), normals: new Float32Array(normals), count: vertices.length / 3 };
}

function identity() { return new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]); }
function multiply(a: Float32Array, b: Float32Array) {
  const out = new Float32Array(16);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) out[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
  return out;
}
function perspective(fovy: number, aspect: number, near: number, far: number) {
  const f = 1 / Math.tan(fovy / 2); const nf = 1 / (near - far);
  return new Float32Array([f/aspect,0,0,0, 0,f,0,0, 0,0,(far+near)*nf,-1, 0,0,2*far*near*nf,0]);
}
function translate(m: Float32Array, z: number) { const t = identity(); t[14] = z; return multiply(m, t); }
function rotateX(m: Float32Array, a: number) { const c = Math.cos(a), s = Math.sin(a); return multiply(m, new Float32Array([1,0,0,0, 0,c,s,0, 0,-s,c,0, 0,0,0,1])); }
function rotateY(m: Float32Array, a: number) { const c = Math.cos(a), s = Math.sin(a); return multiply(m, new Float32Array([c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1])); }

export default function Interactive3DLogo({ size = 96, className = "", modelPath = "/logo.stl", autoSpin = true }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotation = useRef({ x: -0.32, y: 0 });
  const drag = useRef({ active: false, x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { alpha: true, antialias: true });
    if (!canvas || !gl) return;

    let raf = 0;
    let alive = true;
    const p = program(gl);
    const aPosition = gl.getAttribLocation(p, "aPosition");
    const aNormal = gl.getAttribLocation(p, "aNormal");
    const uMvp = gl.getUniformLocation(p, "uMvp");
    const uModel = gl.getUniformLocation(p, "uModel");
    const pos = gl.createBuffer();
    const nor = gl.createBuffer();
    let geo: Geometry | null = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    fetch(modelPath).then(r => r.arrayBuffer()).then(buffer => {
      if (!alive) return;
      geo = parseStl(buffer);
      gl.bindBuffer(gl.ARRAY_BUFFER, pos); gl.bufferData(gl.ARRAY_BUFFER, geo.vertices, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, nor); gl.bufferData(gl.ARRAY_BUFFER, geo.normals, gl.STATIC_DRAW);
    }).catch(() => undefined);

    const render = () => {
      resize();
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (geo) {
        if (autoSpin && !drag.current.active) rotation.current.y += 0.012;
        gl.enable(gl.DEPTH_TEST);
        gl.enable(gl.CULL_FACE);
        gl.useProgram(p);
        let model = identity();
        model = rotateX(model, rotation.current.x);
        model = rotateY(model, rotation.current.y);
        const proj = perspective(Math.PI / 4, canvas.width / canvas.height, 0.1, 100);
        const view = translate(identity(), -4.6);
        const mvp = multiply(proj, multiply(view, model));
        gl.uniformMatrix4fv(uModel, false, model);
        gl.uniformMatrix4fv(uMvp, false, mvp);
        gl.bindBuffer(gl.ARRAY_BUFFER, pos);
        gl.enableVertexAttribArray(aPosition);
        gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, nor);
        gl.enableVertexAttribArray(aNormal);
        gl.vertexAttribPointer(aNormal, 3, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.TRIANGLES, 0, geo.count);
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => { alive = false; cancelAnimationFrame(raf); };
  }, [modelPath, autoSpin]);

  const down = (x: number, y: number) => { drag.current = { active: true, x, y }; };
  const move = (x: number, y: number) => {
    if (!drag.current.active) return;
    const dx = x - drag.current.x;
    const dy = y - drag.current.y;
    rotation.current.y += dx * 0.012;
    rotation.current.x += dy * 0.012;
    drag.current.x = x;
    drag.current.y = y;
  };
  const up = () => { drag.current.active = false; };

  return (
    <div className={`interactive-3d-logo ${className}`} style={{ width: size, height: size }}>
      <canvas
        ref={canvasRef}
        aria-label="Alliance Sec 3D logo"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); down(e.clientX, e.clientY); }}
        onPointerMove={(e) => move(e.clientX, e.clientY)}
        onPointerUp={up}
        onPointerCancel={up}
      />
    </div>
  );
}
