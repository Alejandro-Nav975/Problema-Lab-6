class CardComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  render() {
  const style = document.createElement("style");
  style.textContent = `
    .card {
      padding: 1rem;
      border-radius: 1rem;
      color: white;
      min-height: 100px;
      background-color: var(--card-background-color, #c9ab81);
    }
  `;

  this.shadowRoot.innerHTML = `
    <div class="card">
      <slot></slot>
    </div>
  `;
  this.shadowRoot.appendChild(style);
}

}

customElements.define('card-component', CardComponent);
