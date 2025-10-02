class NoteFooter extends HTMLElement {
  _shadow = null;
  _style = null;

  constructor() {
    super();

    this._shadowRoot = this.attachShadow({ mode: "open" });
    this._style = document.createElement("style");
  }

  _updateStyle() {
    this._style.textContent = `
      :host {
        display: flex;
        justify-content: center;
        align-items: center;
        position: sticky;
        border-top: 1px solid var(--borColor);
        height: 50px;
        color: var(--text);
      }
    `;
  }

  _emptyContent() {
    this._shadowRoot.innerHTML = "";
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this._emptyContent();
    this._updateStyle();

    this._shadowRoot.appendChild(this._style);
    this._shadowRoot.innerHTML += `
      <div>
        &copy; 2025 David. All Rights Reserve.
      </div>
    `;
  }
}

customElements.define("note-footer", NoteFooter);
