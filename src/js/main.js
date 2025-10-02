import { loadNotes, saveNotes } from "./storage.js";
import "./components/index.js";
import { customValidationHandler } from "./custom-validation.js";

document.addEventListener("DOMContentLoaded", () => {
  const noteFormContainer = document.getElementById("noteFormContainer");
  const noteBodyInput = document.getElementById("noteBody");
  const noteTitleInput = document.getElementById("noteTitle");
  const notesContainer = document.querySelector(".notes");
  const form = document.getElementById("noteForm");

  let notes = loadNotes();
  console.log(notes);

  // === Render Notes ===
  function renderNotes(notes) {
    notesContainer.innerHTML = "";
    notes.forEach((note) => {
      const card = document.createElement("note-card");
      card.setAttribute("title", note.title);
      card.setAttribute("body", note.body);
      card.setAttribute("date", note.createdAt);

      notesContainer.appendChild(card);
    });
  }

  renderNotes(notes);

  // === Validasi Judul ===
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

  // === Helper untuk reset pesan error ===
  function resetValidation(input) {
    input.setCustomValidity("");
    const validationId = input.getAttribute("aria-describedby");
    if (validationId) {
      const validationEl = document.getElementById(validationId);
      if (validationEl) validationEl.innerText = "";
    }
  }

  // === Form Action Buttons ===
  function createFormActions() {
    const formActionsDiv = document.createElement("div");
    formActionsDiv.className = "form-actions";
    formActionsDiv.innerHTML = `<button type="submit">Simpan</button>`;
    return formActionsDiv;
  }

  // === Expand / Collapse Form ===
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

    resetValidation(noteTitleInput); // reset error saat form ditutup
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

  // === Submit Form ===
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = noteTitleInput.value.trim();
    const body = noteBodyInput.value.trim();

    if (title || body) {
      const newNote = {
        id: `note-${Date.now()}`,
        title,
        body,
        createdAt: new Date().toISOString(),
        archived: false,
      };

      notes.push(newNote);
      saveNotes(notes);
      renderNotes(notes);
      noteBodyInput.value = "";
      noteTitleInput.value = "";
      collapseForm();
      // alert(`Catatan Disimpan Dengan \nJudul: ${title}`);
    } else {
      alert("Silakan isi judul atau catatan.");
    }
  });
});
