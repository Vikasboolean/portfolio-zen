import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { prefersReducedMotion } from './gsap';

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

// Glossy liquid-metal ribbons sweeping in from both edges, lit with a lime environment.
const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform vec2 uRes;
  uniform float uTime;
  uniform float uScroll;
  uniform float uEntry;
  uniform vec2 uMouse;

  const vec3 LIME = vec3(0.65, 1.0, 0.24);

  float center(float y, float side, float phase, float t) {
    float s = uScroll;
    float base = side * (0.88 + 0.35 * (1.0 - uEntry) + 0.45 * s);
    float sweep = side * y * (-0.32 - 0.25 * s);
    float wave = 0.16 * sin(y * 1.7 + t * 0.35 + phase)
               + 0.07 * sin(y * 3.3 - t * 0.27 + phase * 1.7);
    return base + sweep + side * wave + uMouse.x * 0.04;
  }

  float width(float y, float phase, float t, float w0) {
    return w0 * (1.0 + 0.32 * sin(y * 2.1 + t * 0.22 + phase) + 0.25 * uScroll);
  }

  vec3 shade(vec3 n, float y, float t) {
    vec3 v = vec3(0.0, 0.0, 1.0);
    vec3 r = reflect(-v, n);
    vec3 col = vec3(0.025, 0.035, 0.025);
    col += mix(vec3(0.01), vec3(0.14, 0.15, 0.14), smoothstep(-0.6, 1.0, r.y)) * 0.8;
    float bands = pow(0.5 + 0.5 * sin(r.x * 4.0 + r.y * 2.6 + t * 0.35 + y * 1.3), 7.0);
    col += LIME * bands * 0.55;
    vec3 l = normalize(vec3(-0.45, 0.7, 0.6));
    float spec = pow(max(dot(reflect(-l, n), v), 0.0), 55.0);
    col += vec3(0.92, 1.0, 0.86) * spec * 0.85;
    float fres = pow(1.0 - clamp(n.z, 0.0, 1.0), 3.5);
    col += LIME * fres * 0.95;
    return col;
  }

  void ribbon(inout vec3 col, vec2 p, float side, float phase, float w0, float t) {
    float cx = center(p.y, side, phase, t);
    float w = width(p.y, phase, t, w0);
    float d = (p.x - cx) / w;

    float shadow = smoothstep(2.2, 0.9, abs(d - side * 0.35));
    col *= 1.0 - 0.55 * shadow;

    float cxUp = center(p.y + 0.01, side, phase, t);
    float slope = (cxUp - cx) / 0.01;
    float dc = clamp(d, -0.999, 0.999);
    vec3 n = normalize(vec3(dc, -dc * slope, sqrt(1.0 - dc * dc)));
    float aa = 1.5 / (uRes.y * w);
    float mask = 1.0 - smoothstep(1.0 - aa, 1.0, abs(d));
    col = mix(col, shade(n, p.y, t), mask);
  }

  void main() {
    float aspect = uRes.x / uRes.y;
    vec2 p = (vUv - 0.5) * 2.0;
    p.x *= aspect;
    p.y += uMouse.y * 0.03;
    float t = uTime;
    float edge = max(aspect, 1.0);

    vec3 col = vec3(0.035, 0.04, 0.035);
    float glow = exp(-dot(p - vec2(0.0, 0.25), p - vec2(0.0, 0.25)) * 0.9);
    col += LIME * glow * 0.06;
    col *= 1.0 - 0.35 * smoothstep(0.6, 1.8, length(p / vec2(edge, 1.0)));

    vec2 q = vec2(p.x / edge, p.y);
    ribbon(col, q, -1.0, 0.0, 0.30, t);
    ribbon(col, q, -1.0, 2.4, 0.13, t * 1.2);
    ribbon(col, q, 1.0, 1.3, 0.28, t);
    ribbon(col, q, 1.0, 4.1, 0.12, t * 1.15);

    float vignette = smoothstep(1.6, 0.4, length(vUv - 0.5) * 1.6);
    col *= mix(0.55, 1.0, vignette);
    col = pow(col, vec3(0.95));
    gl_FragColor = vec4(col, 1.0);
  }
`;

export const HeroBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.domElement.className = 'absolute inset-0 h-full w-full';
    container.appendChild(renderer.domElement);

    const uniforms = {
      uRes: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uEntry: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    };
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms });
    const geometry = new THREE.PlaneGeometry(2, 2);
    scene.add(new THREE.Mesh(geometry, material));

    const reduced = prefersReducedMotion();
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = container;
      renderer.setSize(w, h, false);
      uniforms.uRes.value.set(w, h);
      if (reduced) renderer.render(scene, camera);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const mouseTarget = new THREE.Vector2();
    const onPointer = (e: PointerEvent) => {
      mouseTarget.set(e.clientX / window.innerWidth - 0.5, 0.5 - e.clientY / window.innerHeight);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(container);

    const clock = new THREE.Clock();
    let frame = 0;
    const render = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const scroll = Math.min(window.scrollY / Math.max(container.clientHeight, 1), 1);
      uniforms.uEntry.value += (1 - uniforms.uEntry.value) * Math.min(dt * 1.6, 1);
      uniforms.uScroll.value += (scroll - uniforms.uScroll.value) * Math.min(dt * 6, 1);
      uniforms.uMouse.value.lerp(mouseTarget, Math.min(dt * 3, 1));
      uniforms.uTime.value += dt;
      renderer.render(scene, camera);
    };

    if (reduced) {
      uniforms.uEntry.value = 1;
      uniforms.uTime.value = 4;
      renderer.render(scene, camera);
    } else {
      const loop = () => {
        frame = requestAnimationFrame(loop);
        if (visible && !document.hidden) render();
        else clock.getDelta();
      };
      loop();
    }

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointer);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0" aria-hidden="true" data-hero-background />;
};
