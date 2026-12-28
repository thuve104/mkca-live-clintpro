"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { PIECES, SCRIPT, squareXZ } from "./game";
import { pieceParts } from "./pieces";

const MOVE = 0.75;
const REST = 1.05;
const MATE_REST = 4.5;
const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const unit = (v: number) => Math.min(1, Math.max(0, v));

/** The live board. Camera and framing match public/images/chess/board.webp, which it fades in over. */
export default function BoardScene({ playing, onPly, onReady }: { playing: boolean; onPly: (ply: number) => void; onReady: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const play = useRef(playing);
  const wakeRef = useRef(() => {});
  const cb = useRef({ onPly, onReady });

  useEffect(() => {
    cb.current = { onPly, onReady };
  }, [onPly, onReady]);
  useEffect(() => {
    play.current = playing;
    wakeRef.current();
  }, [playing]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // No WebGL: the still picture stays.
    }
    const small = window.innerWidth < 1024;
    renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio, 1.5), 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const envMap = pmrem.fromScene(room, 0.03).texture;
    scene.environment = envMap;
    scene.environmentIntensity = 0.62;
    const key = new THREE.DirectionalLight("#fff1dc", 3);
    key.position.set(-7, 12.5, 5.6);
    key.castShadow = true;
    key.shadow.mapSize.setScalar(small ? 1024 : 2048);
    Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 30 });
    key.shadow.bias = -0.0005;
    key.shadow.normalBias = 0.03;
    key.shadow.radius = 6;
    scene.add(key);

    const mat = (color: string, roughness: number) => new THREE.MeshStandardMaterial({ color, roughness });
    const mats = { white: mat("#efe9da", 0.36), black: mat("#111214", 0.34), light: mat("#f1f0ec", 0.4), dark: mat("#17181a", 0.36), frame: mat("#111214", 0.32) };
    const root = new THREE.Group();
    scene.add(root);

    const tile = new THREE.BoxGeometry(1, 0.1, 1);
    const tiles = [mats.light, mats.dark].map((m) => new THREE.InstancedMesh(tile, m, 32));
    const m4 = new THREE.Matrix4();
    const count = [0, 0];
    for (let i = 0; i < 64; i++) {
      const x = i % 8;
      const z = Math.floor(i / 8);
      const c = (x + z) % 2;
      m4.setPosition(x - 3.5, -0.05, z - 3.5);
      tiles[c].setMatrixAt(count[c]++, m4);
    }
    const body = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.75, 9.2), mats.frame);
    body.position.y = -0.387;
    const rim = new THREE.Mesh(new THREE.BoxGeometry(8.9, 0.02, 8.9), mats.light);
    rim.position.y = -0.012;
    for (const o of [...tiles, body, rim]) {
      o.receiveShadow = true;
      root.add(o);
    }

    const markGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    const markMat = new THREE.MeshBasicMaterial({ color: "#ff6347", transparent: true, depthWrite: false });
    const marks = [new THREE.Mesh(markGeo, markMat), new THREE.Mesh(markGeo, markMat)];
    root.add(...marks);

    const parts = pieceParts(small ? 24 : 36, small ? 0.036 : 0.028);
    const pieces = new Map(PIECES.map((p) => {
      const group = new THREE.Group();
      for (const geo of parts[p.kind]) {
        const mesh = new THREE.Mesh(geo, p.white ? mats.white : mats.black);
        mesh.castShadow = mesh.receiveShadow = true;
        group.add(mesh);
      }
      if (p.kind === "knight") group.rotation.y = p.white ? -0.1 : Math.PI - 1.1;
      root.add(group);
      return [p.id, { ...p, group }];
    }));

    /** Poses every piece for a position in the game; 2.5 means halfway through the third ply. */
    const pose = (ply: number) => {
      for (const p of pieces.values()) {
        const [x, z] = squareXZ(p.square);
        p.group.position.set(x, 0, z);
        p.group.scale.setScalar(1);
        p.group.rotation.z = 0;
      }
      SCRIPT.forEach((s, i) => {
        const k = ease(unit(ply - i));
        if (k <= 0) return;
        const [ax, az] = squareXZ(s.from);
        const [bx, bz] = squareXZ(s.to);
        const mover = pieces.get(s.mover)!;
        const lift = mover.kind === "knight" ? 1.4 : s.captured ? 0.8 : 0.2;
        mover.group.position.set(ax + (bx - ax) * k, Math.sin(k * Math.PI) * lift, az + (bz - az) * k);
        if (s.captured) pieces.get(s.captured)!.group.scale.setScalar(Math.max(0.0001, 1 - unit((k - 0.55) / 0.4)));
      });
      const fall = ease(unit(ply - SCRIPT.length)); // After mate the black king is laid down.
      const king = pieces.get("be8")!.group;
      king.rotation.z = fall * 1.45;
      king.position.y += fall * 0.4;
      const cur = SCRIPT[Math.min(SCRIPT.length, Math.max(1, Math.ceil(ply))) - 1];
      [cur.from, cur.to].forEach((sq, i) => marks[i].position.set(squareXZ(sq)[0], 0.004, squareXZ(sq)[1]));
      markMat.opacity = 0.85 * unit(ply * 2);
    };

    const camera = new THREE.PerspectiveCamera(33, 1700 / 1150, 0.1, 60);
    camera.position.set(-9.5, 8.4, 12.6);
    camera.lookAt(0, -0.1, 0);

    const END = SCRIPT.length + 1;
    let ply = 0;
    let wait = 1.6;
    let rewinding = false;
    let onScreen = true;
    let raf = 0;
    let last = 0;
    const mouse = { x: 0, y: 0, cx: 0, cy: 0 };

    const draw = () => {
      root.rotation.set(mouse.cy * 0.05, mouse.cx * 0.16, 0);
      pose(ply);
      renderer.render(scene, camera);
    };
    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      let moved = false;
      if (play.current) {
        if (wait > 0) wait -= dt;
        else if (rewinding) {
          ply = Math.max(0, ply - dt * 9);
          moved = true;
          if (ply === 0) {
            rewinding = false;
            wait = 1.6;
            cb.current.onPly(0);
          }
        } else if (ply >= END) rewinding = true;
        else {
          const goal = Math.floor(ply + 1e-6) + 1;
          if (ply === goal - 1) cb.current.onPly(goal);
          ply += dt / MOVE;
          if (ply > goal - 1e-4) ply = goal; // land exactly, so rounding never skips a move
          moved = true;
          if (ply === goal) wait = goal === END ? MATE_REST : goal === SCRIPT.length ? 0.3 : REST;
        }
      }
      const f = 1 - Math.exp(-dt * 4);
      const dx = mouse.x - mouse.cx;
      const dy = mouse.y - mouse.cy;
      mouse.cx += dx * f;
      mouse.cy += dy * f;
      const tilting = Math.abs(dx) + Math.abs(dy) > 0.002;
      if (moved || tilting) draw();
      if (play.current || tilting) wake();
    };
    const wake = () => {
      if (raf || !onScreen || document.hidden) return;
      if (performance.now() - last > 200) last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    wakeRef.current = wake;

    const resize = new ResizeObserver(() => {
      if (!el.clientWidth) return;
      renderer.setSize(el.clientWidth, el.clientHeight);
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      draw();
    });
    resize.observe(el);
    const seen = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting; // the newest of any batch
      wake();
    });
    seen.observe(el);
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX / window.innerWidth - 0.5;
      mouse.y = e.clientY / window.innerHeight - 0.5;
      wake();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", wake);
    draw();
    cb.current.onReady();
    wake();

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", wake);
      wakeRef.current = () => {};
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose();
      });
      Object.values(mats).forEach((m) => m.dispose());
      markMat.dispose();
      tiles.forEach((t) => t.dispose());
      envMap.dispose();
      room.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="absolute inset-0" aria-hidden="true" />;
}
