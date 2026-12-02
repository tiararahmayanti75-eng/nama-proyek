const tombol = document.getElementById('btn-test');
const tombolReset = document.getElementById('btn-reset');
const teksStatus = document.getElementById('status');
const teksCounter = document.getElementById('counter');

const KEY_KLIK = 'jumlahKlikProyek';
const KEY_WAKTU = 'waktuKlikTerakhir';

let jumlahKlik = Number(localStorage.getItem(KEY_KLIK)) || 0;
let waktuTerakhir = localStorage.getItem(KEY_WAKTU) || '';

function renderTampilan() {
    teksCounter.textContent = `Jumlah klik: ${jumlahKlik}`;

    if (jumlahKlik > 0 && waktuTerakhir) {
        teksStatus.textContent = `Terakhir diklik pada pukul ${waktuTerakhir}.`;
        tombol.textContent = 'Klik Lagi';
    } else {
        teksStatus.textContent = 'Repository Git dan GitHub sudah siap digunakan.';
        tombol.textContent = 'Klik untuk Uji JavaScript';
    }
}

tombol.addEventListener('click', () => {
    jumlahKlik += 1;
    waktuTerakhir = new Date().toLocaleTimeString('id-ID');

    localStorage.setItem(KEY_KLIK, String(jumlahKlik));
    localStorage.setItem(KEY_WAKTU, waktuTerakhir);

    renderTampilan();
});

tombolReset.addEventListener('click', () => {
    jumlahKlik = 0;
    waktuTerakhir = '';

    localStorage.removeItem(KEY_KLIK);
    localStorage.removeItem(KEY_WAKTU);

    renderTampilan();
});

renderTampilan();