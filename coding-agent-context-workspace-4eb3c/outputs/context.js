window.renderContextOrder = function (root, spec) {
  let catalog = {
    "CL-104": { name: "Canvas tote", pack: 12, minimum: 2, price: 4800, kind: "tote" },
    "GL-208": { name: "Ribbed tumbler", pack: 6, minimum: 3, price: 3600, kind: "glass" },
    "TN-316": { name: "Linen tea towel", pack: 8, minimum: 1, price: 3200, kind: "towel" }
  };
  if (spec !== undefined) {
    catalog = Object.create(null);
    const table = spec.split(/^## Catalog\s*$/m)[1]?.split(/^## /m)[0] || "";
    for (const row of table.split("\n")) {
      const match = row.match(/^\|\s*([\w-]+)\s*\|\s*([^|<>]+?)\s*\|\s*(\d+)\s*\|\s*(\d+)\s*\|\s*\$([\d]+(?:\.\d{1,2})?)\s*\|\s*$/);
      if (!match) continue;
      const [, code, name, pack, min, price] = match;
      if (+pack && +min && +min <= 9999 && Number.isSafeInteger(+pack))
        catalog[code.toUpperCase()] = {name, pack:+pack, minimum:+min,
          price:Math.round(+price * 100), kind:/towel/i.test(name) ? "towel" : /tumbler/i.test(name) ? "glass" : "tote"};
    }
  }
  const first = Object.keys(catalog)[0] || "";
  const money = (cents) => (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
  const units = (count, label) => `${count.toLocaleString("en-US")} ${label}${count === 1 ? "" : "s"}`;
  root.innerHTML = `
    <div class="order-title"><h3>Quick order</h3></div>
    <form class="order-form" novalidate>
      <div class="entry-fields">
        <label>SKU<input name="sku" value="${first}" list="catalog-skus" autocomplete="off"></label>
        <label>Cases<input name="quantity" type="number" min="1" step="1" value="${catalog[first]?.minimum || 1}"></label>
      </div>
      <datalist id="catalog-skus">${Object.entries(catalog).map(([sku, p]) => `<option value="${sku}">${p.name}</option>`).join("")}</datalist>
      <div class="catalog-match" aria-live="polite"></div>
      <output class="quote" aria-live="polite"></output>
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
    const count = Number(form.elements.quantity.value);
    const quote = form.querySelector(".quote");
    quote.textContent = !product ? "" :
      !Number.isInteger(count) || count > 9999 ? "Enter whole cases up to 9,999." :
      count < product.minimum ? "Minimum order is " + units(product.minimum, "case") + "." :
      units(count * product.pack, "unit") + " · " + money(count * product.price);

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
  form.addEventListener("input", renderMatch);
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
