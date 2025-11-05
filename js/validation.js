export function validasiForm(nama, nim, mataKuliah, nilai) {
 
  if (!nama || !nim || !mataKuliah || !nilai) {
    alert("Semua field harus diisi!");
    return false;
  }
  if (isNaN(nim) || nim.trim() === "") {
    alert("NIM harus berupa angka!");
    return false;
  }
  if (isNaN(nilai) || nilai < 0 || nilai > 100) {
    alert("Nilai harus berupa angka 0 - 100!");
    return false;
  }
  return true;
}
