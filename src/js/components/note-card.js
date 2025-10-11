import NotesApi from "../data/notes-api.js";
import Swal from "sweetalert2";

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
        box-shadow: 0 1px 2px rgba(60, 64, 67, 0.3),
                    0 2px 6px 2px rgba(60, 64, 67, 0.15);
        transition: transform 0.2s ease, box-shadow 0.2s ease;
        display: flex;
        flex-direction: column;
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

      .action {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .archive-btn {
        background-color: #3a3b3c;
        color: #e8eaed;
        border: none;
        padding: 6px 12px;
        border-radius: 6px;
        cursor: pointer;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 5px;
        transition: background-color 0.2s ease;
      }

      .archive-btn:hover {
        background-color: #5f6368;
      }

      svg {
        vertical-align: middle;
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
    const id = this.dataset.id;

    this._shadowRoot.innerHTML = "";
    this._updateStyle();
    this._shadowRoot.appendChild(this._style);

    this._shadowRoot.innerHTML += `
      <div class="note-card">
        <h3 class="note-title">${title}</h3>
        <p class="note-body">${body}</p>
        <div class="action">
          <small class="note-date">${new Date(
            createdAt
          ).toLocaleDateString()}</small>
          <button class="archive-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 512 512">
              <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"
                d="M80 152v256a40.12 40.12 0 0 0 40 40h272a40.12 40.12 0 0 0 40-40V152" />
              <rect width="416" height="80" x="48" y="64" fill="none" stroke="currentColor"
                stroke-linejoin="round" stroke-width="32" rx="28" ry="28" />
              <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                stroke-width="32" d="m320 304l-64 64l-64-64m64 41.89V224" />
            </svg>
            Archive
          </button>
        </div>
      </div>
    `;

    const archiveButton = this._shadowRoot.querySelector(".archive-btn");
    archiveButton.addEventListener("click", async () => {
      if (!id) return;

      const confirm = await Swal.fire({
        title: "Pindahkan ke Arsip?",
        text: "Catatan ini akan dipindahkan ke daftar arsip.",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Ya, Arsipkan",
        cancelButtonText: "Batal",
        background: "#202124",
        color: "#dee0e3",
        confirmButtonColor: "#5f6368",
        cancelButtonColor: "#8a8d91",
      });

      if (confirm.isConfirmed) {
        NotesApi.archiveNote(id)
          .then(() => {
            this._shadowRoot.host.style.transition = "opacity 0.3s";
            this._shadowRoot.host.style.opacity = "0";
            setTimeout(() => this.remove(), 300);
          })
          .catch(() => {});
      }
    });
  }
}

customElements.define("note-card", NoteCard);
