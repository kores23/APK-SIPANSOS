function lihatDetail(nama, jenis, status, tanggal) {
  document.getElementById("detailNama").textContent = nama;
  document.getElementById("detailJenis").textContent = jenis;
  document.getElementById("detailStatus").textContent = status;
  document.getElementById("detailTanggal").textContent = tanggal;
  document.getElementById("detailModal").style.display = "block";
}

function tutupModal() {
  document.getElementById("detailModal").style.display = "none";
}

window.onclick = function(event) {
  const modal = document.getElementById("detailModal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
}
