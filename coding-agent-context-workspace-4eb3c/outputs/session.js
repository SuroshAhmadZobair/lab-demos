window.renderBefore = function (root) {
  const catalog = {
    "CL-104": { name: "Canvas tote", pack: 12, minimum: 2, price: 4800, kind: "tote" },
    "GL-208": { name: "Ribbed tumbler", pack: 6, minimum: 3, price: 3600, kind: "glass" },
    "TN-316": { name: "Linen tea towel", pack: 8, minimum: 1, price: 3200, kind: "towel" }
  };
  const money = (cents) => (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
  const units = (count, label) => `${count.toLocaleString("en-US")} ${label}${count === 1 ? "" : "s"}`;
  root.innerHTML = `
    <div class="order-title"><h3>Quick order</h3></div>
    <form class="order-form" novalidate>
      <div class="entry-fields">
        <label>SKU<input name="sku" value="CL-104" list="catalog-skus" autocomplete="off"></label>
        <label>Cases<input name="quantity" type="number" min="1" step="1" value="2"></label>
      </div>
      <datalist id="catalog-skus">${Object.entries(catalog).map(([sku, p]) => `<option value="${sku}">${p.name}</option>`).join("")}</datalist>
      <div class="catalog-match" aria-live="polite"></div>
      <button class="order-action" type="submit">Add to order <span aria-hidden="true">↗</span></button>
    </form>
    <div class="order-feedback" aria-live="polite"></div>
  `;
  const form = root.querySelector("form");
  const match = root.querySelector(".catalog-match");
  const feedback = root.querySelector(".order-feedback");
  const lines = new Map();
  const readSku = () => form.elements.sku.value.trim().toUpperCase();
  const readProduct = () => Object.hasOwn(catalog, readSku()) ? catalog[readSku()] : undefined;
  const shapes = {
    tote: '<path d="M7 10h18l2 17H5l2-17Z"/><path d="M12 12V8a4 4 0 0 1 8 0v4"/>',
    glass: '<path d="M8 6h16l-2 21H10L8 6Zm5 4 1 13m5-13-1 13"/>',
    towel: '<path d="M7 7h15v12l4 4-4 4H7V7Zm3 3h7m-7 12h11"/>'
  };
  function renderMatch() {
    const product = readProduct();
    if (!product) {
      match.classList.add("empty-match");
      match.textContent = readSku() ? "SKU not found in the catalog." : "Enter a catalog SKU.";
      form.elements.quantity.min = "1";
      return;
    }
    form.elements.quantity.min = product.minimum;
    match.classList.remove("empty-match");
    match.innerHTML = `<span class="product-icon"><svg viewBox="0 0 32 32" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${shapes[product.kind]}</svg></span>
      <span class="catalog-info"><strong>${product.name}</strong><small>${product.pack} units per case · Min. ${units(product.minimum, "case")}</small></span>
      <strong class="catalog-price">${money(product.price)}<small> / case</small></strong>`;
  }
  form.elements.sku.addEventListener("input", renderMatch);
  form.addEventListener("input", () => {
    feedback.querySelector(".order-error")?.remove();
  });
  function renderOrder() {
    feedback.replaceChildren();
    if (!lines.size) return;
    let total = 0;
    for (const [sku, count] of lines) {
      const item = catalog[sku];
      const line = document.createElement("div");
      line.className = "order-line";
      line.textContent = `${item.name} · ${units(count, "case")} · ${units(count * item.pack, "unit")}`;
      const amount = document.createElement("strong");
      amount.textContent = money(count * item.price);
      line.append(amount);
      feedback.append(line);
      total += count * item.price;
    }
    const subtotal = document.createElement("div");
    subtotal.className = "order-line subtotal";
    subtotal.innerHTML = `Subtotal <strong>${money(total)}</strong>`;
    feedback.append(subtotal);
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const sku = readSku();
    const product = readProduct();
    const count = Number(form.elements.quantity.value);
    const error = !product ? "Enter a valid catalog SKU."
      : !Number.isSafeInteger(count) || count > 9999 ? "Enter a whole number up to 9,999."
      : count < product.minimum ? `Minimum order is ${units(product.minimum, "case")}.` : "";
    if (error) {
      renderOrder();
      const message = document.createElement("div");
      message.className = "order-error";
      message.textContent = error;
      feedback.prepend(message);
      return;
    }
    form.elements.sku.value = sku;
    lines.set(sku, (lines.get(sku) || 0) + count);
    renderOrder();
  });
  renderMatch();
};

window.sessionBrief = {"cli_version": "0.27.3", "mode": "agent", "project": "quick-order", "description": "Wholesale replenishment workspace", "project_root": "/work/build/quick-order", "harness_root": "/work/build/quick-order/.tenx", "code_root": "/work/build/quick-order", "counts": {"epics": 1, "specs": 1, "conventions": 1, "docs": 0}, "status_counts": {"epics": {"in_progress": 1}, "specs": {"complete": 1}}, "epics": [{"id": "EPC-001", "title": "Wholesale reordering", "status": "in_progress", "priority": "", "path": ".tenx/epics/EPC-001-wholesale-reordering.md", "specs": ["SPC-001"]}], "specs": [{"id": "SPC-001", "title": "Quick order", "status": "complete", "priority": "", "epic": "EPC-001", "derived_status": "in_review", "tickets_total": 2, "tickets_done": 1, "path": ".tenx/specs/SPC-001-quick-order.md"}], "conventions": [{"id": "CON-001", "title": "Order units", "status": "complete", "path": ".tenx/conventions/CON-001-order-units.md"}], "docs": [], "recent_activity": [], "validation": {"errors": [{"rule": "derived-status-drift", "severity": "error", "message": "SPC-001: authored status 'complete' but derived status is 'in_review' (not all tickets are done); fix the tickets or revert the status \u2014 the evidence gate applies", "artifact": "SPC-001", "path": null}], "warnings": [], "info": []}, "files": {".tenx/epics/EPC-001-wholesale-reordering.md": "---\nid: EPC-001\ntype: epic\ntitle: Wholesale reordering\nstatus: in_progress\ncreated: 2026-12-27\nupdated: 2026-12-27\n---\n\n## Objective\n\nLet buyers replenish supplies directly from a purchase sheet, using known SKUs without browsing the catalog.\n\n## Key results\n\n- Buyers can check sell units and line cost before adding stock.\n", ".tenx/specs/SPC-001-quick-order.md": "---\nid: SPC-001\ntype: spec\ntitle: Quick order\nstatus: complete\nepic: EPC-001\ncreated: 2026-12-27\nupdated: 2026-12-27\ntickets:\n  - id: SPC-001-T1\n    title: \"[FR-001] Resolve catalog SKUs\"\n    status: done\n  - id: SPC-001-T2\n    title: \"[FR-002] [FR-003] Verify case minimum and pricing\"\n    status: in_review\n---\n\n## Summary\n\nBuild a quick-order form for wholesale buyers to add products by SKU and quantity.\n\n## Requirements\n\n- FR-001: Match trimmed, case-insensitive SKU input against the local catalog. Unknown SKUs may not be added.\n- FR-002: Show product name, case size, minimum cases, and case price. Reject quantities below the minimum or non-whole quantities.\n- FR-003: Show extended cost and total eaches for successful additions. Merge repeated SKUs.\n\n## Catalog\n\n| SKU | Product | Eaches per case | Minimum cases | Case price |\n| --- | --- | ---: | ---: | ---: |\n| CL-104 | Canvas tote | 12 | 2 | $48.00 |\n| GL-208 | Ribbed tumbler | 6 | 3 | $36.00 |\n| TN-316 | Linen tea towel | 8 | 1 | $32.00 |\n\n## Design\n\nApply the order unit convention in CON-001.\n\n## Tickets\n\n- SPC-001-T1: FR-001\n- SPC-001-T2: FR-002, FR-003\n\n## Validation\n\n- Enter `cl-104`, 1 case. The order must stay empty and show the 2-case minimum.\n- Enter `CL-104`, 2 cases. The order must show 24 units at $96.00.\n- Enter an unknown SKU. The order must stay unchanged.\n", ".tenx/conventions/CON-001-order-units.md": "---\nid: CON-001\ntype: convention\ntitle: Order units\nstatus: complete\ncreated: 2026-12-27\nupdated: 2026-12-27\n---\n\n## Rule\n\nFor wholesale entry, count cases and show the corresponding eaches, minimum case quantity, and case price. Normalize SKU input to uppercase.\n\n## Why\n\nPurchase sheets use SKU codes, while the warehouse fulfills sealed cases.\n", "context.js": "window.renderContextOrder = function (root) {\n  const catalog = {\n    \"CL-104\": { name: \"Canvas tote\", pack: 12, minimum: 2, price: 4800, kind: \"tote\" },\n    \"GL-208\": { name: \"Ribbed tumbler\", pack: 6, minimum: 3, price: 3600, kind: \"glass\" },\n    \"TN-316\": { name: \"Linen tea towel\", pack: 8, minimum: 1, price: 3200, kind: \"towel\" }\n  };\n  const money = (cents) => (cents / 100).toLocaleString(\"en-US\", { style: \"currency\", currency: \"USD\" });\n  const units = (count, label) => `${count.toLocaleString(\"en-US\")} ${label}${count === 1 ? \"\" : \"s\"}`;\n  root.innerHTML = `\n    <div class=\"order-title\"><h3>Quick order</h3></div>\n    <form class=\"order-form\" novalidate>\n      <div class=\"entry-fields\">\n        <label>SKU<input name=\"sku\" value=\"CL-104\" list=\"catalog-skus\" autocomplete=\"off\"></label>\n        <label>Cases<input name=\"quantity\" type=\"number\" min=\"1\" step=\"1\" value=\"2\"></label>\n      </div>\n      <datalist id=\"catalog-skus\">${Object.entries(catalog).map(([sku, p]) => `<option value=\"${sku}\">${p.name}</option>`).join(\"\")}</datalist>\n      <div class=\"catalog-match\" aria-live=\"polite\"></div>\n      <button class=\"order-action\" type=\"submit\">Add to order <span aria-hidden=\"true\">\u2197</span></button>\n    </form>\n    <div class=\"order-feedback\" aria-live=\"polite\"></div>\n  `;\n  const form = root.querySelector(\"form\");\n  const match = root.querySelector(\".catalog-match\");\n  const feedback = root.querySelector(\".order-feedback\");\n  const lines = new Map();\n  const readSku = () => form.elements.sku.value.trim().toUpperCase();\n  const readProduct = () => Object.hasOwn(catalog, readSku()) ? catalog[readSku()] : undefined;\n  const shapes = {\n    tote: '<path d=\"M7 10h18l2 17H5l2-17Z\"/><path d=\"M12 12V8a4 4 0 0 1 8 0v4\"/>',\n    glass: '<path d=\"M8 6h16l-2 21H10L8 6Zm5 4 1 13m5-13-1 13\"/>',\n    towel: '<path d=\"M7 7h15v12l4 4-4 4H7V7Zm3 3h7m-7 12h11\"/>'\n  };\n  function renderMatch() {\n    const product = readProduct();\n    if (!product) {\n      match.classList.add(\"empty-match\");\n      match.textContent = readSku() ? \"SKU not found in the catalog.\" : \"Enter a catalog SKU.\";\n      form.elements.quantity.min = \"1\";\n      return;\n    }\n    form.elements.quantity.min = product.minimum;\n    match.classList.remove(\"empty-match\");\n    match.innerHTML = `<span class=\"product-icon\"><svg viewBox=\"0 0 32 32\" width=\"25\" height=\"25\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" aria-hidden=\"true\">${shapes[product.kind]}</svg></span>\n      <span class=\"catalog-info\"><strong>${product.name}</strong><small>${product.pack} units per case \u00b7 Min. ${units(product.minimum, \"case\")}</small></span>\n      <strong class=\"catalog-price\">${money(product.price)}<small> / case</small></strong>`;\n  }\n  form.elements.sku.addEventListener(\"input\", renderMatch);\n  form.addEventListener(\"input\", () => {\n    feedback.querySelector(\".order-error\")?.remove();\n  });\n  function renderOrder() {\n    feedback.replaceChildren();\n    if (!lines.size) return;\n    let total = 0;\n    for (const [sku, count] of lines) {\n      const item = catalog[sku];\n      const line = document.createElement(\"div\");\n      line.className = \"order-line\";\n      line.textContent = `${item.name} \u00b7 ${units(count, \"case\")} \u00b7 ${units(count * item.pack, \"unit\")}`;\n      const amount = document.createElement(\"strong\");\n      amount.textContent = money(count * item.price);\n      line.append(amount);\n      feedback.append(line);\n      total += count * item.price;\n    }\n    const subtotal = document.createElement(\"div\");\n    subtotal.className = \"order-line subtotal\";\n    subtotal.innerHTML = `Subtotal <strong>${money(total)}</strong>`;\n    feedback.append(subtotal);\n  }\n  form.addEventListener(\"submit\", (event) => {\n    event.preventDefault();\n    const sku = readSku();\n    const product = readProduct();\n    const count = Number(form.elements.quantity.value);\n    const error = !product ? \"Enter a valid catalog SKU.\"\n      : !Number.isSafeInteger(count) || count > 9999 ? \"Enter a whole number up to 9,999.\"\n      : count < product.minimum ? `Minimum order is ${units(product.minimum, \"case\")}.` : \"\";\n    if (error) {\n      renderOrder();\n      const message = document.createElement(\"div\");\n      message.className = \"order-error\";\n      message.textContent = error;\n      feedback.prepend(message);\n      return;\n    }\n    form.elements.sku.value = sku;\n    lines.set(sku, (lines.get(sku) || 0) + count);\n    renderOrder();\n  });\n  renderMatch();\n};\n"}};
window.change = "--- a/context.js\n+++ b/context.js\n@@ -1,20 +1,34 @@\n-window.renderContextOrder = function (root) {\n-  const catalog = {\n+window.renderContextOrder = function (root, spec) {\n+  let catalog = {\n     \"CL-104\": { name: \"Canvas tote\", pack: 12, minimum: 2, price: 4800, kind: \"tote\" },\n     \"GL-208\": { name: \"Ribbed tumbler\", pack: 6, minimum: 3, price: 3600, kind: \"glass\" },\n     \"TN-316\": { name: \"Linen tea towel\", pack: 8, minimum: 1, price: 3200, kind: \"towel\" }\n   };\n+  if (spec !== undefined) {\n+    catalog = Object.create(null);\n+    const table = spec.split(/^## Catalog\\s*$/m)[1]?.split(/^## /m)[0] || \"\";\n+    for (const row of table.split(\"\\n\")) {\n+      const match = row.match(/^\\|\\s*([\\w-]+)\\s*\\|\\s*([^|<>]+?)\\s*\\|\\s*(\\d+)\\s*\\|\\s*(\\d+)\\s*\\|\\s*\\$([\\d]+(?:\\.\\d{1,2})?)\\s*\\|\\s*$/);\n+      if (!match) continue;\n+      const [, code, name, pack, min, price] = match;\n+      if (+pack && +min && +min <= 9999 && Number.isSafeInteger(+pack))\n+        catalog[code.toUpperCase()] = {name, pack:+pack, minimum:+min,\n+          price:Math.round(+price * 100), kind:/towel/i.test(name) ? \"towel\" : /tumbler/i.test(name) ? \"glass\" : \"tote\"};\n+    }\n+  }\n+  const first = Object.keys(catalog)[0] || \"\";\n   const money = (cents) => (cents / 100).toLocaleString(\"en-US\", { style: \"currency\", currency: \"USD\" });\n   const units = (count, label) => `${count.toLocaleString(\"en-US\")} ${label}${count === 1 ? \"\" : \"s\"}`;\n   root.innerHTML = `\n     <div class=\"order-title\"><h3>Quick order</h3></div>\n     <form class=\"order-form\" novalidate>\n       <div class=\"entry-fields\">\n-        <label>SKU<input name=\"sku\" value=\"CL-104\" list=\"catalog-skus\" autocomplete=\"off\"></label>\n-        <label>Cases<input name=\"quantity\" type=\"number\" min=\"1\" step=\"1\" value=\"2\"></label>\n+        <label>SKU<input name=\"sku\" value=\"${first}\" list=\"catalog-skus\" autocomplete=\"off\"></label>\n+        <label>Cases<input name=\"quantity\" type=\"number\" min=\"1\" step=\"1\" value=\"${catalog[first]?.minimum || 1}\"></label>\n       </div>\n       <datalist id=\"catalog-skus\">${Object.entries(catalog).map(([sku, p]) => `<option value=\"${sku}\">${p.name}</option>`).join(\"\")}</datalist>\n       <div class=\"catalog-match\" aria-live=\"polite\"></div>\n+      <output class=\"quote\" aria-live=\"polite\"></output>\n       <button class=\"order-action\" type=\"submit\">Add to order <span aria-hidden=\"true\">\u2197</span></button>\n     </form>\n     <div class=\"order-feedback\" aria-live=\"polite\"></div>\n@@ -32,6 +46,13 @@\n   };\n   function renderMatch() {\n     const product = readProduct();\n+    const count = Number(form.elements.quantity.value);\n+    const quote = form.querySelector(\".quote\");\n+    quote.textContent = !product ? \"\" :\n+      !Number.isInteger(count) || count > 9999 ? \"Enter whole cases up to 9,999.\" :\n+      count < product.minimum ? \"Minimum order is \" + units(product.minimum, \"case\") + \".\" :\n+      units(count * product.pack, \"unit\") + \" \u00b7 \" + money(count * product.price);\n+\n     if (!product) {\n       match.classList.add(\"empty-match\");\n       match.textContent = readSku() ? \"SKU not found in the catalog.\" : \"Enter a catalog SKU.\";\n@@ -44,7 +65,7 @@\n       <span class=\"catalog-info\"><strong>${product.name}</strong><small>${product.pack} units per case \u00b7 Min. ${units(product.minimum, \"case\")}</small></span>\n       <strong class=\"catalog-price\">${money(product.price)}<small> / case</small></strong>`;\n   }\n-  form.elements.sku.addEventListener(\"input\", renderMatch);\n+  form.addEventListener(\"input\", renderMatch);\n   form.addEventListener(\"input\", () => {\n     feedback.querySelector(\".order-error\")?.remove();\n   });\n";