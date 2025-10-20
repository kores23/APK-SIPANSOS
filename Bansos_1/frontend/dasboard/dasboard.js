// Chart.js setup
const ctx = document.getElementById('myChart');
new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
    datasets: [{
      label: 'Pengajuan',
      data: [10, 20, 15, 30, 25, 40],
      borderColor: 'blue',
      backgroundColor: 'rgba(0, 123, 255, 0.3)',
      fill: true,
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: true }
    }
  }
});
