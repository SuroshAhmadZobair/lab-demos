const {
  Cam, clamp, disposer, facing, fit, mk, open, place, pointer, poly, prism, proj,
  put, register, rings, rrect, seg, solid, spring, stepS, tdone, tset, tval, tween,
} = HL;

const W = 137;
const D = 94;
const HEIGHTS = [0, 45, 98];
const LABELS = ["Floor plan", "Room mesh", "Point cloud"];
const REVEAL = [[-5, 10, 6], [-3, 2, 15], [0, 0, 14]];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const scale = 1.38;
  const camera = Cam(45, 0.5, scale);
  fit(camera, [[0, 0, 142], [W, D, -19], [0, D, 20], [W, 0, 20]], 200, 159);
  const P = proj(camera);
  const front = facing(camera);
  const stageScale = scale * Math.sqrt(0.75);
  const guides = mk("path", { class: "nf dash lo" }, svg);

  function block(group, bounds, bottom, top, radius = 3) {
    const [rim, inset] = rings(...bounds, radius, 0.9);
    const shape = solid(group);
    put(shape, prism(P, front, rim, inset, bottom, top));
    return shape;
  }

  function line(group, points, style = "nf") {
    return mk("path", { d: open(points.map((p) => P(...p))), class: style }, group);
  }

  function plan(group) {
    line(group, [[66, 83, 0], [10, 83, 0], [10, 10, 0], [126, 10, 0], [126, 83, 0], [89, 83, 0]], "nf sil");
    line(group, [[65, 86, 0], [7, 86, 0], [7, 7, 0], [129, 7, 0], [129, 86, 0], [89, 86, 0]], "nf");
    line(group, [[83, 10, 0], [83, 48, 0], [126, 48, 0]], "nf sil");
    line(group, [[86, 11, 0], [86, 45, 0], [125, 45, 0]], "nf");
    const sweep = Array.from({ length: 10 }, (_, i) => {
      const a = i / 9 * Math.PI / 2;
      return [66 + 23 * Math.sin(a), 83 - 23 * Math.cos(a), 0];
    });
    line(group, [[66, 83, 0], ...sweep], "nf");
    line(group, [[44, 7, 0], [92, 7, 0]], "nf lo");
    const rug = rrect(23, 24, 55, 62, 4, 5);
    mk("path", { d: poly(rug.map(({u,v}) => P(u, v, 0))), class: "nf dash" }, group);
  }

  function room(group) {
    block(group, [0, 0, W, 4], 0, 25, 2);
    block(group, [0, 4, 4, D], 0, 25, 2);
    const windowRing = rrect(39, 8, 97, 21, 2, 5);
    mk("path", { d: poly(windowRing.map(({u,v}) => P(u, 4, v))), class: "nf sil" }, group);
    line(group, [[68, 4, 8], [68, 4, 21]]);
    block(group, [83, 4, 86, 48], 0, 16, 1.5);
    block(group, [86, 45, 126, 48], 0, 16, 1.5);
    block(group, [13, 30, 39, 63], 2, 8, 5);
    block(group, [13, 30, 18, 63], 8, 13, 2.5);
    block(group, [50, 37, 69, 57], 1, 5, 4);
  }

  function cloud(group) {
    for (let x = 6; x <= 132; x += 7) {
      for (let y = 5; y <= 89; y += 7) {
        if ((x * 7 + y * 11) % 19 < 6) continue;
        const wall = x < 12 || y < 12 || (x > 79 && x < 91 && y < 49);
        const j = Math.sin(x * 13 + y * 9);
        const z = wall ? 8 + ((x + y * 3) % 14) : (j + 1) * 1.4;
        const dot = mk("circle", {
          r: wall ? 1.05 : 0.73,
          class: wall || (x * y) % 9 < 3 ? "dot m" : "dot off",
        }, group);
        place(dot, P(x + j * 2, y + j, z));
      }
    }
  }

  const layers = [plan, room, cloud].map((draw, index) => {
    const group = mk("g", {}, svg);
    const rim = block(group, [0, 0, W, D], -4, 0, 5);
    draw(group);
    return { group, rim, tween: tween(0), last: null, index };
  });

  const spread = spring(0);
  let picked = -1;
  let previousGuides = "";
  let pointerX = 0;
  let strength = value;

  const B = register(stage, (dt, now) => {
    let moving = stepS(spread, dt);
    const offsets = layers.map((layer) => {
      const { group, tween: lift, index } = layer;
      const z = HEIGHTS[index] + tval(lift, now) + spread.x * (index - 1);
      const offset = Math.round(z * stageScale * 100) / 100;
      if (layer.last !== offset) {
        group.setAttribute("transform", "translate(0 " + (-offset) + ")");
        layer.last = offset;
      }
      moving = !tdone(lift, now) || moving;
      return z;
    });
    const trace = [[0, D], [W, 0], [W, D]].map(([x, y]) =>
      seg(P(x, y, offsets[0] - 3), P(x, y, offsets[2]))
    ).join("");
    if (trace !== previousGuides) {
      guides.setAttribute("d", trace);
      previousGuides = trace;
    }
    return moving;
  });
  bag.add(B.unregister);

  function select(index, x) {
    pointerX = x;
    spread.t = index < 0 ? 0 : strength * clamp((x - 69) / 263, 0, 1);
    if (picked !== index) {
      const from = index < 0 ? picked : index;
      picked = index;
      const now = performance.now();
      layers.forEach(({ rim, tween: lift, index: i }) => {
        tset(lift, REVEAL[picked]?.[i] ?? 0, now, Math.abs(i - from) * 42);
        rim.sil.classList.toggle("hi", i === (picked < 0 ? 1 : picked));
      });
      read.textContent = LABELS[picked] ?? "rest";
    }
    B.wake();
  }

  layers[1].rim.sil.classList.add("hi");
  read.textContent = "rest";
  const centers = HEIGHTS.map((z, i) => P(W / 2, D / 2, z + [0, 10, 7][i])[1]);
  const move = ([x, y]) => {
    if (x < 65 || x > 335 || y < 28 || y > 297) return select(-1, x);
    const distances = centers.map((center) => Math.abs(center - y));
    select(distances.indexOf(Math.min(...distances)), x);
  };
  bag.add(pointer(stage, { move, leave: () => select(-1, 0) }));
  bag.add(() => svg.replaceChildren());

  return {
    set(next) {
      strength = next;
      select(picked, pointerX);
    },
    destroy: bag.dispose,
  };
}

hairline({
  name: "room-scan",
  means: "A room scan in three layers. The pointer lifts each layer and spreads the stack.",
  rules: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  range: [2, 8, 15],
  tour: [[240, 78], [280, 145], [275, 229], null],
  mount,
});
