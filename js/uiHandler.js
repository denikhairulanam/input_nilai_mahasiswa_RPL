export function isiTabelData(tbody, data) {
  tbody.innerHTML = "";
  data.forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.no}</td>
      <td>${item.nama}</td>
      <td>${item.nim}</td>
      <td>${item.mataKuliah}</td>
      <td>${item.nilai}</td>
    `;
    tbody.appendChild(row);
  });
}
