// Simulasi penyimpanan profil
document.getElementById("formProfil").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Profil berhasil diperbarui!");
});

// Simulasi ubah password
document.getElementById("formPassword").addEventListener("submit", function(e) {
  e.preventDefault();
  const passBaru = document.getElementById("passwordBaru").value;
  const konfirmasi = document.getElementById("konfirmasiPassword").value;

  if (passBaru !== konfirmasi) {
    alert("Password baru dan konfirmasi tidak cocok!");
  } else {
    alert("Password berhasil diubah!");
  }
});
