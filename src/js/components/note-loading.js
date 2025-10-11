class LoadingIndicator extends HTMLElement {
  constructor() {
    super();
    this._shadowRoot = this.attachShadow({ mode: "open" });
    this._style = document.createElement("style");
  }

  connectedCallback() {
    this.render();
  }

  _setStyle() {
    this._style.textContent = `
      .loading {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        min-height: 150px;
      }

      .spinner {
        border: 4px solid rgba(255, 255, 255, 0.2);
        border-top: 4px solid #fff;
        border-radius: 50%;
        width: 35px;
        height: 35px;
        animation: spin 0.8s linear infinite;
      }

      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `;
  }

  render() {
    this._shadowRoot.innerHTML = "";
    this._setStyle();

    this._shadowRoot.appendChild(this._style);
    this._shadowRoot.innerHTML += `
      <div class="loading">
        <div class="spinner"></div>
      </div>
    `;
  }
}

customElements.define("loading-indicator", LoadingIndicator);
