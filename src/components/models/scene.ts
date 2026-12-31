import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type ModelKind = "phone" | "reel" | "camera" | "clapper";

export interface SceneOptions {
  kind: ModelKind;
  still: boolean;
  /** Clips the phone plays, one after another. */
  clips?: { video: string; thumbnail: string }[];
  /** Posters that float behind the phone. */
  posters?: string[];
}

interface Model {
  group: THREE.Group;
  /** Space the model needs, so it fits any screen shape. */
  size: [number, number];
  /** Resting angle. */
  pose: [number, number];
  update?: (time: number, entered: number) => void;
  play?: () => void;
  pause?: () => void;
  dispose?: () => void;
}

const RED = 0xc8102e;
const BEIGE = 0xe8dcc8;

const body = () =>
  new THREE.MeshPhysicalMaterial({
    color: 0x161514,
    roughness: 0.42,
    metalness: 0.35,
    clearcoat: 0.6,
    clearcoatRoughness: 0.3,
  });
const metal = (color = 0x8d877d) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.28, metalness: 0.95 });
const red = () =>
  new THREE.MeshPhysicalMaterial({
    color: RED,
    roughness: 0.38,
    clearcoat: 0.7,
    clearcoatRoughness: 0.2,
  });

function mesh(
  geometry: THREE.BufferGeometry,
  material: THREE.Material | THREE.Material[],
  x = 0,
  y = 0,
  z = 0
) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  return m;
}

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}

/** Flat rounded panel whose picture fills it edge to edge. */
function panel(w: number, h: number, r: number) {
  const g = new THREE.ShapeGeometry(roundedRect(w, h, r), 16);
  const p = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  }
  return g;
}

/** Crop a picture to a panel, like CSS object-fit: cover. */
function cover(texture: THREE.Texture, picture: number, target: number) {
  if (picture > target) {
    texture.repeat.set(target / picture, 1);
    texture.offset.set((1 - target / picture) / 2, 0);
  } else {
    texture.repeat.set(1, picture / target);
    texture.offset.set(0, (1 - picture / target) / 2);
  }
}

function drawn(
  w: number,
  h: number,
  draw: (c: CanvasRenderingContext2D) => void
) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext("2d");
  if (c) draw(c);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function load(url: string, done: (t: THREE.Texture) => void) {
  new THREE.TextureLoader().load(url, (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    done(t);
  });
}

function buildPhone({ clips = [], posters = [], still }: SceneOptions): Model {
  const group = new THREE.Group();
  const W = 1.62;
  const H = 3.16;
  const phone = new THREE.Group();
  group.add(phone);

  const shell = new THREE.ExtrudeGeometry(roundedRect(W, H, 0.27), {
    depth: 0.12,
    bevelEnabled: true,
    bevelSize: 0.03,
    bevelThickness: 0.03,
    bevelSegments: 6,
    curveSegments: 24,
  });
  shell.translate(0, 0, -0.12);
  phone.add(mesh(shell, metal(0x3b3835)));
  phone.add(
    mesh(
      panel(W, H, 0.27),
      new THREE.MeshBasicMaterial({ color: 0x050505 }),
      0,
      0,
      0.032
    )
  );

  const screenW = W - 0.1;
  const screenH = H - 0.1;
  const screen = new THREE.MeshBasicMaterial({
    color: 0x111111,
    toneMapped: false,
  });
  phone.add(mesh(panel(screenW, screenH, 0.22), screen, 0, 0, 0.036));
  const island = panel(0.42, 0.11, 0.055);
  phone.add(
    mesh(island, new THREE.MeshBasicMaterial({ color: 0x000000 }), 0, 1.39, 0.04)
  );
  // Glass: only its reflections are visible.
  phone.add(
    mesh(
      panel(screenW, screenH, 0.22),
      new THREE.MeshPhysicalMaterial({
        color: 0x000000,
        roughness: 0.08,
        transparent: true,
        opacity: 0.1,
        clearcoat: 1,
      }),
      0,
      0,
      0.044
    )
  );
  const button = new RoundedBoxGeometry(0.03, 0.34, 0.06, 2, 0.012);
  phone.add(mesh(button, metal(0x3b3835), W / 2 + 0.035, 0.5, -0.06));

  const show = (t: THREE.Texture, picture: number) => {
    cover(t, picture, screenW / screenH);
    screen.map = t;
    screen.color.set(0xffffff);
    screen.needsUpdate = true;
  };
  if (clips[0]) {
    load(clips[0].thumbnail, (t) => {
      if (!screen.map) show(t, 9 / 16);
    });
  }

  let video: HTMLVideoElement | undefined;
  let clip = 0;
  // Visitors on a data saver see the picture instead of the clips.
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean };
  };
  if (clips.length > 0 && !still && !connection?.saveData) {
    video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.src = clips[0].video;
    const v = video;
    v.addEventListener("ended", () => {
      clip = (clip + 1) % clips.length;
      v.src = clips[clip].video;
      v.play().catch(() => {});
    });
    v.addEventListener(
      "playing",
      () => {
        const t = new THREE.VideoTexture(v);
        t.colorSpace = THREE.SRGBColorSpace;
        show(t, 9 / 16);
      },
      { once: true }
    );
  }

  const cards = posters.slice(0, 2).map((url, i) => {
    const side = i === 0 ? -1 : 1;
    const card = new THREE.Group();
    const ratio = 1414 / 2000;
    const h = 2.05;
    const back = new THREE.ExtrudeGeometry(roundedRect(h * ratio, h, 0.07), {
      depth: 0.03,
      bevelEnabled: false,
    });
    back.translate(0, 0, -0.03);
    card.add(
      mesh(back, new THREE.MeshStandardMaterial({ color: 0x1c1a18, roughness: 0.6 }))
    );
    const face = new THREE.MeshBasicMaterial({
      color: 0x1c1a18,
      toneMapped: false,
    });
    load(url, (t) => {
      face.map = t;
      face.color.set(0xffffff);
      face.needsUpdate = true;
    });
    card.add(mesh(panel(h * ratio, h, 0.07), face, 0, 0, 0.004));
    group.add(card);
    return { card, side };
  });

  return {
    group,
    size: [3.9, 3.8],
    pose: [0.04, -0.3],
    update(time, entered) {
      phone.position.y = Math.sin(time * 0.9) * 0.05;
      // The posters fan out from behind the phone as it arrives.
      for (const { card, side } of cards) {
        card.position.set(
          side * 0.98 * entered,
          side * -0.24 * entered + Math.sin(time * 0.8 + side) * 0.05,
          -0.55 - (side > 0 ? 0.25 : 0)
        );
        card.rotation.z = side * -0.13 * entered;
      }
    },
    play: () => void video?.play().catch(() => {}),
    pause: () => video?.pause(),
    dispose() {
      if (!video) return;
      video.pause();
      video.removeAttribute("src");
      video.load();
    },
  };
}

function buildReel(): Model {
  const group = new THREE.Group();
  const reel = new THREE.Group();
  group.add(reel);

  const disc = new THREE.Shape();
  disc.absarc(0, 0, 1.3, 0, Math.PI * 2);
  const hole = (x: number, y: number, r: number) => {
    const p = new THREE.Path();
    p.absarc(x, y, r, 0, Math.PI * 2, true);
    disc.holes.push(p);
  };
  hole(0, 0, 0.13);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + Math.PI / 2;
    hole(Math.cos(a) * 0.76, Math.sin(a) * 0.76, 0.33);
  }
  const flange = new THREE.ExtrudeGeometry(disc, {
    depth: 0.05,
    bevelEnabled: true,
    bevelSize: 0.018,
    bevelThickness: 0.018,
    bevelSegments: 3,
    curveSegments: 72,
  });
  reel.add(mesh(flange, metal(0xb5aea2), 0, 0, 0.19));
  reel.add(mesh(flange, metal(0xb5aea2), 0, 0, -0.24));

  const film = new THREE.CylinderGeometry(1.12, 1.12, 0.36, 72);
  film.rotateX(Math.PI / 2);
  reel.add(
    mesh(
      film,
      new THREE.MeshPhysicalMaterial({
        color: 0x1a1513,
        roughness: 0.32,
        clearcoat: 0.5,
      })
    )
  );
  const hub = new THREE.CylinderGeometry(0.28, 0.28, 0.6, 48);
  hub.rotateX(Math.PI / 2);
  reel.add(mesh(hub, red()));

  // A strip of film unrolling to the right.
  const strip = drawn(1024, 128, (c) => {
    c.fillStyle = "#171412";
    c.fillRect(0, 0, 1024, 128);
    const tones = ["#c8102e", "#e8dcc8", "#8f8779", "#e8dcc8", "#7a0f20"];
    for (let i = 0; i < 10; i++) {
      c.fillStyle = tones[i % tones.length];
      c.beginPath();
      c.roundRect(i * 102.4 + 6, 28, 90, 72, 6);
      c.fill();
    }
    c.fillStyle = "#e8dcc8";
    for (let i = 0; i < 40; i++) {
      for (const y of [8, 108]) {
        c.beginPath();
        c.roundRect(i * 25.6 + 6, y, 13, 12, 3);
        c.fill();
      }
    }
  });
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -1.12, 0),
    new THREE.Vector3(0.6, -1.13, 0),
    new THREE.Vector3(1.15, -1.0, 0.1),
    new THREE.Vector3(1.6, -1.18, 0.22),
    new THREE.Vector3(2.0, -1.02, 0.3),
  ]);
  const ribbon = new THREE.PlaneGeometry(1, 0.36, 80, 1);
  const rp = ribbon.attributes.position;
  const point = new THREE.Vector3();
  for (let i = 0; i < rp.count; i++) {
    const side = rp.getY(i);
    curve.getPointAt(Math.min(1, Math.max(0, rp.getX(i) + 0.5)), point);
    rp.setXYZ(i, point.x, point.y + side * 0.35, point.z + side * -0.94);
  }
  ribbon.computeVertexNormals();
  group.add(
    mesh(
      ribbon,
      new THREE.MeshStandardMaterial({
        map: strip,
        roughness: 0.4,
        side: THREE.DoubleSide,
      })
    )
  );

  return {
    group,
    size: [3.9, 3],
    pose: [0.16, -0.5],
    update(time, entered) {
      reel.rotation.z = -time * 0.28 - entered * 1.4;
    },
  };
}

function buildCamera(): Model {
  const group = new THREE.Group();
  group.add(mesh(new RoundedBoxGeometry(1.75, 1.1, 0.8, 6, 0.1), body()));
  group.add(
    mesh(new RoundedBoxGeometry(1.77, 0.1, 0.82, 3, 0.04), red(), 0, -0.3, 0)
  );

  // The two film magazines on top.
  const spools = [
    { x: -0.5, r: 0.56 },
    { x: 0.52, r: 0.44 },
  ].map(({ x, r }) => {
    const spool = new THREE.Group();
    const drum = new THREE.CylinderGeometry(r, r, 0.42, 64);
    drum.rotateX(Math.PI / 2);
    spool.add(mesh(drum, body()));
    const rim = new THREE.TorusGeometry(r * 0.93, 0.03, 16, 64);
    spool.add(mesh(rim, metal(), 0, 0, 0.215));
    const cap = new THREE.CylinderGeometry(r * 0.2, r * 0.2, 0.5, 32);
    cap.rotateX(Math.PI / 2);
    spool.add(mesh(cap, metal()));
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const dot = new THREE.CylinderGeometry(r * 0.17, r * 0.17, 0.02, 32);
      dot.rotateX(Math.PI / 2);
      spool.add(
        mesh(dot, metal(BEIGE), Math.cos(a) * r * 0.58, Math.sin(a) * r * 0.58, 0.215)
      );
    }
    spool.position.set(x, 0.5 + r * 0.92, 0);
    group.add(spool);
    return spool;
  });

  // Lens, pointing right.
  const lens = new THREE.Group();
  const ring = (r1: number, r2: number, length: number, x: number, m: THREE.Material) => {
    const g = new THREE.CylinderGeometry(r2, r1, length, 64);
    g.rotateZ(-Math.PI / 2);
    lens.add(mesh(g, m, x, 0, 0));
  };
  ring(0.3, 0.3, 0.24, 0.98, metal());
  ring(0.35, 0.37, 0.3, 1.22, body());
  ring(0.385, 0.385, 0.05, 1.38, red());
  ring(0.37, 0.46, 0.3, 1.54, body());
  const glass = new THREE.SphereGeometry(0.5, 48, 24, 0, Math.PI * 2, 0, 0.9);
  glass.rotateZ(-Math.PI / 2);
  glass.scale(0.5, 1, 1);
  lens.add(
    mesh(
      glass,
      new THREE.MeshPhysicalMaterial({
        color: 0x14060a,
        roughness: 0.04,
        metalness: 0.2,
        clearcoat: 1,
        iridescence: 1,
        iridescenceIOR: 1.7,
      }),
      1.46,
      0,
      0
    )
  );
  lens.position.y = 0.04;
  group.add(lens);

  // Viewfinder, side panel and recording light.
  const finder = new THREE.CylinderGeometry(0.13, 0.17, 0.42, 32);
  finder.rotateZ(Math.PI / 2);
  group.add(mesh(finder, body(), -1.05, 0.26, 0.12));
  group.add(
    mesh(new RoundedBoxGeometry(0.72, 0.44, 0.04, 4, 0.02), metal(0x4a4642), -0.32, 0.12, 0.41)
  );
  const light = new THREE.MeshBasicMaterial({ color: 0xff2b45 });
  group.add(mesh(new THREE.SphereGeometry(0.05, 24, 16), light, 0.58, 0.32, 0.4));

  group.children.forEach((child) => {
    child.position.y -= 0.42;
    child.position.x -= 0.22;
  });

  return {
    group,
    size: [3.6, 3],
    pose: [0.14, -0.55],
    update(time, entered) {
      spools[0].rotation.z = -time * 0.7 - entered * 2;
      spools[1].rotation.z = -time * 0.9 - entered * 2;
      light.color.setHex(time % 1.6 < 1.05 ? 0xff2b45 : 0x4a0c16);
    },
  };
}

function buildClapper(): Model {
  const group = new THREE.Group();
  const stripes = () =>
    drawn(1024, 128, (c) => {
      c.fillStyle = "#141312";
      c.fillRect(0, 0, 1024, 128);
      c.fillStyle = "#e8dcc8";
      for (let x = -128; x < 1100; x += 192) {
        c.beginPath();
        c.moveTo(x, 128);
        c.lineTo(x + 72, 0);
        c.lineTo(x + 168, 0);
        c.lineTo(x + 96, 128);
        c.fill();
      }
    });
  const slate = drawn(1024, 680, (c) => {
    c.fillStyle = "#141312";
    c.fillRect(0, 0, 1024, 680);
    c.strokeStyle = "#e8dcc8";
    c.fillStyle = "#e8dcc8";
    c.lineWidth = 5;
    c.beginPath();
    for (const y of [230, 450]) {
      c.moveTo(50, y);
      c.lineTo(974, y);
    }
    for (const x of [358, 666]) {
      c.moveTo(x, 230);
      c.lineTo(x, 450);
    }
    c.stroke();
    c.font = "700 92px system-ui, sans-serif";
    c.fillText("sandy_editorfrnd", 50, 158);
    c.font = "500 34px system-ui, sans-serif";
    ["SCENE", "TAKE", "ROLL"].forEach((t, i) => c.fillText(t, 66 + i * 308, 282));
    c.font = "700 116px system-ui, sans-serif";
    ["01", "01", "A1"].forEach((t, i) => c.fillText(t, 66 + i * 308, 412));
    c.fillStyle = "#c8102e";
    c.beginPath();
    c.arc(96, 562, 34, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#e8dcc8";
    c.font = "700 76px system-ui, sans-serif";
    c.fillText("REC", 156, 590);
  });

  const face = (w: number, h: number, map: THREE.Texture, y: number, z: number) =>
    mesh(
      panel(w, h, 0.05),
      new THREE.MeshStandardMaterial({ map, roughness: 0.55 }),
      0,
      y,
      z
    );
  group.add(mesh(new RoundedBoxGeometry(2.7, 1.8, 0.14, 4, 0.05), body(), 0, -0.35, 0));
  group.add(face(2.62, 1.72, slate, -0.35, 0.072));
  group.add(mesh(new RoundedBoxGeometry(2.7, 0.32, 0.14, 4, 0.04), body(), 0, 0.74, 0));
  group.add(face(2.64, 0.27, stripes(), 0.74, 0.072));

  // Top stick, hinged at its left end.
  const stick = new THREE.Group();
  stick.position.set(-1.3, 0.94, 0);
  const inner = new THREE.Group();
  inner.position.set(1.3, 0.14, 0);
  inner.add(mesh(new RoundedBoxGeometry(2.7, 0.32, 0.14, 4, 0.04), body()));
  inner.add(face(2.64, 0.27, stripes(), 0, 0.072));
  stick.add(inner);
  group.add(stick);
  const pin = new THREE.CylinderGeometry(0.07, 0.07, 0.2, 32);
  pin.rotateX(Math.PI / 2);
  group.add(mesh(pin, metal(), -1.24, 0.9, 0));

  // Leaves headroom for the open stick.
  for (const child of group.children) child.position.y -= 0.36;

  const OPEN = 0.42;
  return {
    group,
    size: [3.4, 3.9],
    pose: [0.1, -0.42],
    update(time) {
      // Snaps shut once on arrival, then again every nine seconds.
      const t = (time + 7.4) % 9;
      let angle = OPEN;
      if (t > 8.4 && t <= 8.55) angle = OPEN * (1 - ((t - 8.4) / 0.15) ** 2);
      else if (t > 8.55) angle = 0;
      else if (t < 0.7) angle = OPEN * (1 - (1 - t / 0.7) ** 3);
      stick.rotation.z = angle;
    },
  };
}

const BUILDERS: Record<ModelKind, (o: SceneOptions) => Model> = {
  phone: buildPhone,
  reel: buildReel,
  camera: buildCamera,
  clapper: buildClapper,
};

/** Draws a model into the host element. Returns its clean-up. */
export function mountScene(host: HTMLElement, options: SceneOptions) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  // Phones draw fewer pixels, to stay smooth and save battery.
  const touch = matchMedia("(pointer: coarse)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, touch ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.75;
  const key = new THREE.DirectionalLight(0xfff1de, 2.4);
  key.position.set(3, 4, 5);
  const rim = new THREE.DirectionalLight(0xff5468, 1.6);
  rim.position.set(-4, 1.5, -2);
  scene.add(key, rim);

  const model = BUILDERS[options.kind](options);
  scene.add(model.group);

  // Soft shadow that stays on the ground while the model floats above it.
  const blob = drawn(256, 256, (c) => {
    const g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, "rgba(17,17,17,0.42)");
    g.addColorStop(0.5, "rgba(17,17,17,0.14)");
    g.addColorStop(1, "rgba(17,17,17,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
  });
  const shadow = mesh(
    new THREE.PlaneGeometry(model.size[0] * 0.72, 0.26),
    new THREE.MeshBasicMaterial({
      map: blob,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    }),
    0,
    -model.size[1] / 2 + 0.02,
    -0.8
  );
  scene.add(shadow);

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  const fit = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.position.z =
      Math.max(model.size[1] / 2 / half, model.size[0] / 2 / half / camera.aspect) + 0.7;
    camera.updateProjectionMatrix();
    if (options.still) draw();
  };

  const pointer = { x: 0, y: 0 };
  const look = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };

  let time = 0;
  let entered = options.still ? 1 : 0;
  const draw = () => {
    const box = host.getBoundingClientRect();
    // Scrolling turns the model a little, so it feels alive on touch too.
    const scroll = options.still
      ? 0
      : (box.top + box.height / 2) / window.innerHeight - 0.5;
    const ease = 1 - (1 - entered) ** 3;
    model.group.rotation.x = model.pose[0] + look.y * 0.12 + scroll * 0.22;
    model.group.rotation.y =
      model.pose[1] + look.x * 0.28 + scroll * 0.35 + (1 - ease) * -0.9;
    model.group.position.y = (1 - ease) * -0.35;
    model.update?.(time, ease);
    renderer.render(scene, camera);
  };

  const clock = { last: 0 };
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - clock.last) / 1000);
    clock.last = now;
    time += dt;
    entered = Math.min(1, entered + dt / 1.1);
    const k = 1 - Math.exp(-dt * 5);
    look.x += (pointer.x - look.x) * k;
    look.y += (pointer.y - look.y) * k;
    draw();
  };

  // Only runs while the model is on screen and the tab is open.
  let onScreen = false;
  const sync = () => {
    const run = onScreen && !document.hidden && !options.still;
    clock.last = performance.now();
    renderer.setAnimationLoop(run ? tick : null);
    if (run) model.play?.();
    else model.pause?.();
  };
  const seen = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    sync();
  });
  const resized = new ResizeObserver(fit);

  fit();
  draw();
  resized.observe(host);
  // Still pictures redraw as their textures arrive.
  if (options.still) THREE.DefaultLoadingManager.onLoad = draw;
  else {
    seen.observe(host);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pointermove", onPointer, { passive: true });
  }

  return () => {
    renderer.setAnimationLoop(null);
    seen.disconnect();
    resized.disconnect();
    document.removeEventListener("visibilitychange", sync);
    window.removeEventListener("pointermove", onPointer);
    model.dispose?.();
    scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      o.geometry.dispose();
      for (const m of [o.material].flat()) {
        m.map?.dispose();
        m.dispose();
      }
    });
    room.dispose();
    environment.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  };
}
