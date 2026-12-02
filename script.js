const tombol = document.getElementById('btn-test');
const teksStatus = document.getElementById('status');

tombol.addEventListener('click', () => {
    teksStatus.textContent = 'Mantap! HTML, CSS, dan JavaScript sudah terhubung.';
    tombol.textContent = 'Berhasil!';
});