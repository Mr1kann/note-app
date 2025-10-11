import notesIcon from "../../img/notes.png"

class NoteHeader extends HTMLElement {
  _shadowRoot = null;
  _style = null;

  constructor() {
    super();
    this._shadowRoot = this.attachShadow({ mode: "open" });
    this._style = document.createElement("style");
  }

  _updateDateTime() {
    const now = new Date();
    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };

    const formattedDate = now.toLocaleDateString("id-ID", options);
    const datetimeElement = this._shadowRoot.getElementById("datetime");
    if (datetimeElement) {
      datetimeElement.textContent = formattedDate;
    }
  }

  _updateStyle() {
    this._style.textContent = `
    .container {
      display: flex;
      justify-content: space-between;
      padding: 1rem;
      border-bottom: 1px solid #5f6368;
      align-items: center;
      font-size: 30px;
    }

    .datetime {
      font-size: 15px;
    }

    .logo {
      display: flex;
      text-align: center;
      justify-content: center;
      align-items: center;
      gap: 10px;
    }

    .logo img {
       width: 40px;
    }

    .logo p {
      margin: 0;
    }

    @media (max-width: 550px) {
      .container {
        font-size: 20px;
      }
      .logo img {
        width: 30px;
      }

  `;
  }

  _emptyContent() {
    this._shadowRoot.innerHTML = "";
  }

  connectedCallback() {
    this.render();
    this._updateDateTime();
    setInterval(() => this._updateDateTime(), 1000);
  }

  render() {
    this._emptyContent();
    this._updateStyle();

    this._shadowRoot.appendChild(this._style);
    this._shadowRoot.innerHTML += `      
      <div class="container">
        <div class="logo">
          <img src="${notesIcon}" alt="Notes Icon" />
          <p>Note</p>
        </div>
        <div class="datetime" id="datetime"></div>
      </div>
    `;
  }
}

customElements.define("note-header", NoteHeader);
