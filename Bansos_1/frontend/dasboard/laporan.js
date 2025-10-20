// Data untuk grafik laporan
const ctx = document.getElementById("laporanChart").getContext("2d");
const laporanChart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["Januari", "Februari", "Maret"],
    datasets: [
      {
        label: "Pengajuan",
        data: [120, 150, 180],
        backgroundColor: "#3498db"
      },
      {
        label: "Disetujui",
        data: [90, 100, 140],
        backgroundColor: "#2ecc71"
      },
      {
        label: "Ditolak",
        data: [30, 50, 40],
        backgroundColor: "#e74c3c"
      },
      {
        label: "Disalurkan",
        data: [85, 95, 130],
        backgroundColor: "#f1c40f"
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: "top"
      },
      title: {
        display: true,
        text: "Statistik Laporan Bansos"
      }
    }
  }
});
