// Data dummy
const dataPengajuan = [
  { nama: "Anita Rumbobiar", nik: "1234567890123456", alamat: "Jl. Percetakan No 1", jenis: "BLT", status: "pending", tanggal: "12-09-2025" },
  { nama: "Antoneta Bonggoibo", nik: "1234567890654321", alamat: "Jl. Papua Indah No. 5", jenis: "PKH", status: "pending", tanggal: "10-09-2025" },
  { nama: "Joko Seum", nik: "1234567890432109", alamat: "Jl. S. Ciliwung", jenis: "Bantuan Sembako", status: "approved", tanggal: "08-09-2025" }
];

function renderTable() {
  const tbody = document.getElementById("data-verifikasi");
  tbody.innerHTML = "";
  dataPengajuan.forEach((item, index) => {
    tbody.innerHTML += `
      <tr>
        <td><a href="#" onclick="lihatDetail(${index})">${item.nama}</a></td>
        <td>${item.nik}</td>
        <td>${item.jenis}</td>
        <td><span class="status ${item.status}">${item.status}</span></td>
        <td>
          ${item.status === "pending" ? `
            <button class="btn-action btn-approve" onclick="setujui(${index})">Setujui</button>
            <button class="btn-action btn-reject" onclick="tolak(${index})">Tolak</button>
          ` : "-"}
        </td>
      </tr>
    `;
  });
}

// Aksi tombol
function setujui(index) {
  dataPengajuan[index].status = "approved";
  renderTable();
}

function tolak(index) {
  dataPengajuan[index].status = "rejected";
  renderTable();
}

// Modal detail
function lihatDetail(index) {
  const data = dataPengajuan[index];
  document.getElementById("detail-nama").innerText = data.nama;
  document.getElementById("detail-nik").innerText = data.nik;
  document.getElementById("detail-alamat").innerText = data.alamat;
  document.getElementById("detail-jenis").innerText = data.jenis;
  document.getElementById("detail-status").innerText = data.status;
  document.getElementById("detail-tanggal").innerText = data.tanggal;

  document.getElementById("detailModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("detailModal").style.display = "none";
}

// Render pertama kali
renderTable();
