const tombol = document.getElementById('btn-test');
const teksStatus = document.getElementById('status');
const teksCounter = document.getElementById('counter');

let jumlahKlik = 0;

tombol.addEventListener('click', () => {
    jumlahKlik += 1;
    const jamSekarang = new Date().toLocaleTimeString('id-ID');

    teksStatus.textContent = `Terakhir diklik pada pukul ${jamSekarang}.`;
    teksCounter.textContent = `Jumlah klik: ${jumlahKlik}`;
    tombol.textContent = 'Klik Lagi';
});