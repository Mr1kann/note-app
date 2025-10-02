class NoteCard extends HTMLElement {
  constructor() {
    super();
    this._shadowRoot = this.attachShadow({ mode: "open" });
    this._style = document.createElement("style");
  }

  _updateStyle() {
    this._style.textContent = `
      :host {
        display: block;
      }

      .note-card {
        background-color: var(--main);
        border: 1px solid var(--borColor);
        border-radius: 8px;
        padding: 15px;
        box-shadow: 0 1px 2px 0 rgba(60, 64, 67, 0.3),
                    0 2px 6px 2px rgba(60, 64, 67, 0.15);
        transition: transform 0.2s ease, box-shadow 0.2s ease;
        display: flex;
        flex-direction: column;
        word-wrap: break-word;
      }

      .note-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
      }

      .note-title {
        font-size: 18px;
        font-weight: bold;
        margin-bottom: 8px;
      }

      .note-body {
        font-size: 14px;
        line-height: 1.4;
        white-space: pre-wrap;
      }

      .note-date {
        margin-top: 10px;
        font-size: 12px;
        color: var(--textPL);
      }
    `;
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const title = this.getAttribute("title") || "";
    const body = this.getAttribute("body") || "";
    const createdAt = this.getAttribute("date") || "";

    this._shadowRoot.innerHTML = "";
    this._updateStyle();
    this._shadowRoot.appendChild(this._style);

    this._shadowRoot.innerHTML += `
      <div class="note-card">
        <h3 class="note-title">${title}</h3>
        <p class="note-body">${body}</p>
        <small class="note-date">${new Date(createdAt).toLocaleDateString()}</small>
      </div>
    `;
  }
}

customElements.define("note-card", NoteCard);
