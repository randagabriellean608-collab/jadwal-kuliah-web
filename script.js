let list = document.getElementById("list");

// Ambil data saat pertama kali load
document.addEventListener("DOMContentLoaded", tampilkanData);

function tambahJadwal() {
  let nama = document.getElementById("nama").value;
  let hari = document.getElementById("hari").value;
  let jam = document.getElementById("jam").value;
  let ruangan = document.getElementById("ruangan").value;

  if (!nama || !hari || !jam || !ruangan) {
    alert("Isi semua data!");
    return;
  }

  let jadwal = {
    nama,
    hari,
    jam,
    ruangan
  };

  let data = ambilData();
  data.push(jadwal);
  simpanData(data);

  tampilkanData();
  resetInput();
}

function hapusJadwal(index) {
  let data = ambilData();
  data.splice(index, 1);
  simpanData(data);
  tampilkanData();
}

function ambilData() {
  return JSON.parse(localStorage.getItem("jadwal")) || [];
}

function simpanData(data) {
  localStorage.setItem("jadwal", JSON.stringify(data));
}

function tampilkanData() {
  list.innerHTML = "";
  let data = ambilData();

  data.forEach((item, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      ${item.nama} (${item.hari}, ${item.jam}, Ruang ${item.ruangan})
      <button onclick="hapusJadwal(${index})">X</button>
    `;
    list.appendChild(li);
  });
}

function resetInput() {
  document.getElementById("nama").value = "";
  document.getElementById("hari").value = "";
  document.getElementById("jam").value = "";
  document.getElementById("ruangan").value = "";
}