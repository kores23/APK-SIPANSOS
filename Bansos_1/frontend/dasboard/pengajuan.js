document.getElementById("formPengajuan").addEventListener("submit", function(e) {
  e.preventDefault();

  // Ambil nilai dari form
  const nama = document.getElementById("nama").value;
  const nik = document.getElementById("nik").value;
  const alamat = document.getElementById("alamat").value;
  const jenis = document.getElementById("jenis").value;
  const penghasilan = document.getElementById("penghasilan").value;
  const alasan = document.getElementById("alasan").value;

  // Buat tanggal otomatis
  const today = new Date();
  const tanggal = today.toLocaleDateString("id-ID");

  // Tambahkan ke tabel riwayat
  const tbody = document.querySelector("#riwayatTable tbody");
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${nama}</td>
    <td>${nik}</td>
    <td>${jenis}</td>
    <td>${tanggal}</td>
    <td><span style="color: orange;">Menunggu</span></td>
  `;
  tbody.appendChild(tr);

  // Reset form
  this.reset();
});
