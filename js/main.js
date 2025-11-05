import { tambahDataMahasiswa } from "./dataService.js";
import { validasiForm } from "./validation.js";

document.getElementById("formNilai").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const nim = document.getElementById("nim").value.trim();
  const mataKuliah = document.getElementById("mataKuliah").value;
  const nilai = document.getElementById("nilai").value.trim();

  if (!validasiForm(nama, nim, mataKuliah, nilai)) return;

  await tambahDataMahasiswa({ nama, nim, mataKuliah, nilai });
  alert("Data berhasil disimpan!");
  e.target.reset();
});
