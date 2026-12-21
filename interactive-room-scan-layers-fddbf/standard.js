(() => {
  const view = document.querySelector('#standard');
  const svgNS = 'http://www.w3.org/2000/svg';
  function draw(tag, attrs, parent = view) {
    const node = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    parent.append(node);
    return node;
  }

  function project(x, y, z) {
    return [178 + (x - y) * 1.03, 178 + (x + y) * 0.515 - z * 1.20];
  }

  function trace(points, parent, closed = false, extra = {}) {
    return draw(closed ? 'polygon' : 'polyline', {
      points: points.map((point) => project(...point).join(',')).join(' '),
      fill: 'none',
      ...extra
    }, parent);
  }

  const width = 137;
  const depth = 94;
  for (const z of [0, 45, 98]) {
    const layer = draw('g', {class: 'standard-layer'});
    trace([[0, 0, z], [width, 0, z], [width, depth, z], [0, depth, z]], layer, true);
    if (z === 0) {
      trace([[10, 83, z], [10, 10, z], [126, 10, z], [126, 83, z], [89, 83, z]], layer);
      trace([[65, 83, z], [10, 83, z]], layer);
      trace([[83, 10, z], [83, 48, z], [126, 48, z]], layer);
      trace([[65, 83, z], [65, 64, z], [77, 67, z], [85, 74, z], [89, 83, z]], layer);
    } else if (z === 45) {
      trace([[0, depth, z], [0, depth, z + 24], [0, 0, z + 24], [0, 0, z]], layer);
      trace([[0, 0, z + 24], [width, 0, z + 24], [width, 0, z]], layer);
      trace([[42, 0, z + 7], [42, 0, z + 18], [95, 0, z + 18], [95, 0, z + 7]], layer, true);
      trace([[12, 31, z], [38, 31, z], [38, 63, z], [12, 63, z]], layer, true);
      trace([[85, 12, z], [85, 47, z], [118, 47, z]], layer);
    } else {
      const points = draw('g', {class: 'standard-points'}, layer);
      for (let x = 5; x < width; x += 8) {
        for (let y = 5; y < depth; y += 8) {
          if ((x * 3 + y * 5) % 17 < 5) continue;
          const [cx, cy] = project(x, y, z + (Math.sin(x + y) + 1) * 3);
          draw('circle', {cx, cy, r: 0.8}, points);
        }
      }
    }
  }
})();
