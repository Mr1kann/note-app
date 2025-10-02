export const customValidationHandler = (event) => {
  event.target.setCustomValidity("");

  if (event.target.validity.valueMissing) {
    event.target.setCustomValidity("Judul wajib diisi.");
    return;
  }

  if (event.target.validity.patternMismatch) {
    event.target.setCustomValidity("Judul hanya boleh berisi huruf dan angka.");
    return;
  }
};
