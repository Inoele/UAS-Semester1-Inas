let peserta = JSON.parse(localStorage.getItem("peserta")) || [];
const kuota = 50;

const form = document.getElementById("formPendaftaran");
const listPeserta = document.getElementById("listPeserta");
const jumlah = document.getElementById("jumlah");
const pesan = document.getElementById("pesan");
const btn = document.getElementById("btnDaftar");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    // tombol loading
    btn.textContent = "Menyimpan...";
    btn.classList.add("loading");

    if (peserta.length >= kuota) {
        tampilError("Kuota sudah penuh!");
        return;
    }

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const hp = document.getElementById("hp").value.trim();
    const kategori = document.getElementById("kategori").value;

    if (nama === "" || email === "" || hp === "" || kategori === "") {
        tampilError("Semua data wajib diisi!");
        return;
    }

    if (!email.includes("@")) {
        tampilError("Email harus mengandung @");
        return;
    }

    if (!/^[0-9]+$/.test(hp)) {
        tampilError("Nomor HP harus angka saja!");
        return;
    }

    peserta.push({ nama, email, hp, kategori });
    localStorage.setItem("peserta", JSON.stringify(peserta));

    tampilkanPeserta();

    pesan.textContent = "Pendaftaran berhasil!";
    pesan.style.color = "green";
    confetti({
    particleCount: 120,
    spread: 70,
    origin: { y: 0.6 }
});

    btn.textContent = "Daftar Sekarang!";
    btn.classList.remove("loading");

    form.reset();
});

function tampilkanPeserta() {
    listPeserta.innerHTML = "";

    peserta.forEach(function(p, index) {
        const li = document.createElement("li");
        li.textContent = (index + 1) + ". " + p.nama + " - " + p.email + " - " + p.hp + " - " + p.kategori;
        listPeserta.appendChild(li);
    });

    jumlah.textContent = peserta.length;
    const progress = document.getElementById("progressBar");
const persen = (peserta.length / kuota) * 100;
progress.style.width = persen + "%";
    jumlah.classList.add("counter");
    setTimeout(() => jumlah.classList.remove("counter"), 500);
}

function tampilError(text) {
    pesan.textContent = text;
    pesan.style.color = "red";

    pesan.classList.add("shake");
    setTimeout(() => pesan.classList.remove("shake"), 400);

    btn.textContent = "Daftar Sekarang!";
    btn.classList.remove("loading");
}

tampilkanPeserta();

const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");
});