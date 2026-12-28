window.renderPlainOrder = function (root) {
  root.innerHTML = `
    <div class="order-title"><h3>Quick order</h3></div>
    <form class="order-form">
      <div class="entry-fields">
        <label>SKU<input name="sku" placeholder="e.g. CL-104" required></label>
        <label>Quantity<input name="quantity" type="number" min="1" value="1" required></label>
      </div>
      <button class="order-action" type="submit">Add to order <span aria-hidden="true">↗</span></button>
    </form>
    <div class="order-feedback" aria-live="polite"></div>
  `;
  const form = root.querySelector("form");
  const feedback = root.querySelector(".order-feedback");
  const items = new Map();
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const sku = form.elements.sku.value.trim();
    if (!sku) return;
    const quantity = Number(form.elements.quantity.value);
    items.set(sku, (items.get(sku) || 0) + quantity);
    feedback.textContent = `Order · ${[...items].map(([code, count]) => `${count} × ${code}`).join(", ")}`;
  });
};
