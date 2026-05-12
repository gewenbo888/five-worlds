"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useLang } from "./LangContext";
import { COPY, t } from "@/lib/i18n";

export default function HeroCosmos() {
  const { lang } = useLang();
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const w = mount.clientWidth;
    const h = mount.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x07070a, 0.0009);

    const camera = new THREE.PerspectiveCamera(55, w / h, 1, 4000);
    camera.position.set(0, 0, 600);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Star field — drift slowly
    const STAR_COUNT = 2400;
    const positions = new Float32Array(STAR_COUNT * 3);
    const colors = new Float32Array(STAR_COUNT * 3);
    const sizes = new Float32Array(STAR_COUNT);
    const palette = [
      new THREE.Color("#ece4d3"),
      new THREE.Color("#c9a24b"),
      new THREE.Color("#6ea8c8"),
      new THREE.Color("#b48ad9"),
      new THREE.Color("#5fbfa9"),
      new THREE.Color("#d4a25a"),
    ];
    for (let i = 0; i < STAR_COUNT; i++) {
      const r = 1400 * Math.cbrt(Math.random());
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi) - 200;
      const c = palette[(Math.random() * palette.length) | 0];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
      sizes[i] = Math.random() < 0.05 ? 2.6 : Math.random() * 1.4 + 0.3;
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geom.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uDpr: { value: dpr } },
      vertexShader: /* glsl */ `
        attribute float aSize;
        varying vec3 vColor;
        uniform float uTime;
        uniform float uDpr;
        void main() {
          vColor = color;
          vec3 p = position;
          // Gentle parallax twist
          float a = uTime * 0.02;
          float cs = cos(a), sn = sin(a);
          p.xz = mat2(cs, -sn, sn, cs) * p.xz;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uDpr * (300.0 / -mv.z);
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          float a = smoothstep(0.5, 0.0, d);
          a *= a;
          gl_FragColor = vec4(vColor, a);
        }
      `,
      vertexColors: true,
    });
    const points = new THREE.Points(geom, mat);
    scene.add(points);

    // Four orbiting nodes — one per world — at the center, drawn faintly
    const worldColors = ["#6ea8c8", "#b48ad9", "#5fbfa9", "#d4a25a"];
    const nodes: THREE.Mesh[] = [];
    worldColors.forEach((col, i) => {
      const m = new THREE.Mesh(
        new THREE.RingGeometry(34 + i * 22, 35.4 + i * 22, 96),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(col), transparent: true, opacity: 0.25, side: THREE.DoubleSide })
      );
      m.rotation.x = Math.PI / 2 + (i - 1.5) * 0.18;
      m.rotation.y = i * 0.5;
      scene.add(m);
      nodes.push(m);
    });

    let raf = 0;
    const start = performance.now();
    let mouseX = 0, mouseY = 0;
    const onMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) - 0.5;
      mouseY = (e.clientY / window.innerHeight) - 0.5;
    };
    window.addEventListener("mousemove", onMove);

    function frame() {
      const t = (performance.now() - start) / 1000;
      mat.uniforms.uTime.value = t;
      camera.position.x += (mouseX * 80 - camera.position.x) * 0.02;
      camera.position.y += (-mouseY * 60 - camera.position.y) * 0.02;
      camera.lookAt(0, 0, -200);
      nodes.forEach((n, i) => {
        n.rotation.z += 0.0008 + i * 0.0003;
      });
      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    const onResize = () => {
      const w2 = mount.clientWidth;
      const h2 = mount.clientHeight;
      camera.aspect = w2 / h2;
      camera.updateProjectionMatrix();
      renderer.setSize(w2, h2);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      mount.removeChild(renderer.domElement);
      geom.dispose();
      mat.dispose();
      nodes.forEach((n) => { n.geometry.dispose(); (n.material as THREE.Material).dispose(); });
      renderer.dispose();
    };
  }, []);

  return (
    <section id="top" className="relative w-full" style={{ height: "100vh", minHeight: 720 }}>
      <div ref={mountRef} className="absolute inset-0" />
      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(7,7,10,0.85) 90%)",
        }}
      />
      <div className="relative z-10 h-full max-w-wide mx-auto px-6 md:px-12 flex flex-col">
        <div className="flex-1" />
        <div className="max-w-3xl">
          <div className="eyebrow mb-6">{t(COPY.heroEyebrow, lang)}</div>
          <h1
            className="font-display"
            style={{
              fontSize: "clamp(48px, 7.5vw, 112px)",
              fontWeight: 200,
              lineHeight: 0.98,
              letterSpacing: "-0.035em",
              color: "var(--ink)",
            }}
          >
            {lang === "en" ? (
              <>
                Five <em style={{ color: "var(--gold-bright)", fontStyle: "italic" }}>Worlds</em>
              </>
            ) : (
              <span className="font-cjk">五 世 界</span>
            )}
          </h1>
          <p
            className="mt-8 font-display italic"
            style={{
              fontSize: "clamp(18px, 2vw, 26px)",
              fontWeight: 300,
              color: "var(--ink-dim)",
              maxWidth: "44ch",
              lineHeight: 1.45,
            }}
          >
            {t(COPY.tagline, lang)}
          </p>
          <p className="mt-6 max-w-prose" style={{ color: "var(--ink-dim)", fontSize: 17 }}>
            {t(COPY.heroLede, lang)}
          </p>
          <div className="mt-10 flex items-center gap-4 text-[10px] font-mono uppercase tracking-[0.28em]" style={{ color: "var(--ink-faint)" }}>
            <span style={{ display: "inline-block", width: 24, height: 1, background: "var(--ink-faint)" }} />
            <span>{t(COPY.scrollHint, lang)}</span>
          </div>
        </div>
        <div className="flex-[0.6]" />
      </div>
    </section>
  );
}
