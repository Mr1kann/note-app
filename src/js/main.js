import NotesApi from "./data/notes-api.js";
import "./components/index.js";
import { customValidationHandler } from "./custom-validation.js";
import "../css/style.css";

document.addEventListener("DOMContentLoaded", () => {
  const noteFormContainer = document.getElementById("noteFormContainer");
  const noteBodyInput = document.getElementById("noteBody");
  const noteTitleInput = document.getElementById("noteTitle");
  const notesContainer = document.querySelector(".notes");
  const form = document.getElementById("noteForm");

  function renderNotes() {
    const loadingEl = document.querySelector("loading-indicator");

    loadingEl.hidden = false;
    notesContainer.innerHTML = "";

    NotesApi.getNotes()
      .then((notes) => {
        loadingEl.hidden = true;

        if (notes.length === 0) {
          notesContainer.innerHTML = "<p>Tidak ada catatan.</p>";
          return;
        }

        notes.forEach((note) => {
          const card = document.createElement("note-card");
          card.setAttribute("title", note.title);
          card.setAttribute("body", note.body);
          card.setAttribute("date", note.createdAt);
          card.dataset.id = note.id;
          notesContainer.appendChild(card);
        });
      })
      .catch(() => {
        loadingEl.hidden = true;
        notesContainer.innerHTML = "<p>Gagal memuat data.</p>";
      });
  }

  renderNotes(notes);

  noteTitleInput.addEventListener("change", customValidationHandler);
  noteTitleInput.addEventListener("blur", (event) => {
    const { validity, validationMessage } = event.target;
    const connectedValidationId = event.target.getAttribute("aria-describedby");
    const connectedValidationEl = connectedValidationId
      ? document.getElementById(connectedValidationId)
      : null;

    if (connectedValidationEl) {
      connectedValidationEl.innerText = !validity.valid
        ? validationMessage
        : "";
    }
  });

  function resetValidation(input) {
    input.setCustomValidity("");
    const validationId = input.getAttribute("aria-describedby");
    if (validationId) {
      const validationEl = document.getElementById(validationId);
      if (validationEl) validationEl.innerText = "";
    }
  }

  function createFormActions() {
    const formActionsDiv = document.createElement("div");
    formActionsDiv.className = "form-actions";
    formActionsDiv.innerHTML = `<button type="submit">Simpan</button>`;
    return formActionsDiv;
  }

  function extendForm() {
    if (!noteFormContainer.classList.contains("extended")) {
      noteFormContainer.classList.add("extended");
      noteTitleInput.classList.remove("hidden");

      if (!form.querySelector(".form-actions")) {
        form.appendChild(createFormActions());
      }
    }
  }

  function collapseForm() {
    noteFormContainer.classList.remove("extended");
    noteTitleInput.classList.add("hidden");

    const actions = form.querySelector(".form-actions");
    if (actions) actions.remove();

    resetValidation(noteTitleInput);
  }

  noteBodyInput.addEventListener("focus", extendForm);
  noteTitleInput.addEventListener("focus", extendForm);

  document.addEventListener("click", (event) => {
    const isClickInside = noteFormContainer.contains(event.target);

    if (!isClickInside) {
      const isBodyEmpty = noteBodyInput.value.trim() === "";
      const isTitleEmpty = noteTitleInput.value.trim() === "";

      if (isBodyEmpty && isTitleEmpty) {
        collapseForm();
      }
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = noteTitleInput.value.trim();
    const body = noteBodyInput.value.trim();

    if (!title && !body) {
      alert("Silakan isi judul atau catatan.");
      return;
    }

    NotesApi.addNote({ title, body })
      .then(() => {
         alert("Catatan berhasil disimpan!");
        noteTitleInput.value = "";
        noteBodyInput.value = "";
        renderNotes();
      })
      .catch(() => alert("Gagal menyimpan catatan."));
  });
});
