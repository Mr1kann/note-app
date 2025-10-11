import Swal from "sweetalert2";

const DarkSwal = Swal.mixin({
  background: "#202124",
  color: "#dee0e3",
  confirmButtonColor: "#5f6368",
  cancelButtonColor: "#8a8d91",
  buttonsStyling: true,
});

const BASE_URL = "https://notes-api.dicoding.dev/v2";

const NotesApi = {
  getNotes() {
    return fetch(`${BASE_URL}/notes`)
      .then((res) => res.json().then((data) => ({ res, data })))
      .then(({ res, data }) => {
        if (!res.ok)
          throw new Error(data.message || "Gagal mengambil catatan aktif");
        return data.data;
      })
      .catch((err) => {
        console.error("❌ Gagal fetch notes:", err);
        DarkSwal.fire({
          icon: "error",
          title: "Gagal Memuat Data",
          text:
            err.message || "Terjadi kesalahan saat mengambil catatan aktif.",
        });
        return [];
      });
  },

  addNote({ title, body }) {
    return fetch(`${BASE_URL}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body }),
    })
      .then((res) => res.json().then((data) => ({ res, data })))
      .then(({ res, data }) => {
        if (!res.ok) throw new Error(data.message || "Gagal menambahkan note");

        DarkSwal.fire({
          icon: "success",
          title: "Catatan berhasil disimpan!",
          showConfirmButton: false,
          timer: 1500,
        });

        return data.data;
      })
      .catch((err) => {
        console.error("❌ Gagal menambahkan note:", err);
        DarkSwal.fire({
          icon: "error",
          title: "Gagal Menyimpan Catatan",
          text: err.message || "Terjadi kesalahan saat menambahkan catatan.",
        });
        throw err;
      });
  },

  archiveNote(id) {
    return fetch(`${BASE_URL}/notes/${id}/archive`, { method: "POST" })
      .then((res) => res.json().then((data) => ({ res, data })))
      .then(({ res, data }) => {
        if (!res.ok) throw new Error(data.message || "Gagal mengarsipkan note");

        DarkSwal.fire({
          icon: "success",
          title: "Catatan diarsipkan!",
          showConfirmButton: false,
          timer: 1200,
        });

        return data;
      })
      .catch((err) => {
        console.error("❌ Gagal archive note:", err);
        DarkSwal.fire({
          icon: "error",
          title: "Gagal Mengarsipkan Catatan",
          text: err.message || "Terjadi kesalahan saat mengarsipkan catatan.",
        });
        throw err;
      });
  },
};

export default NotesApi;
