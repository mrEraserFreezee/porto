// Ambil elemen-elemen DOM
const formTugas = document.getElementById('tambahTugasForm');
const inputTugas = document.getElementById('inputTugas');
const daftarTugas = document.getElementById('daftarTugas');

// Fungsi untuk membuat elemen tugas
function buatTugas(tugasText) {
    const divTugas = document.createElement('div');
    divTugas.classList.add('tugas-item');

    const spanTugasText = document.createElement('span');
    spanTugasText.classList.add('tugas-text');
    spanTugasText.textContent = tugasText;

    const checkIcon = document.createElement('i');
    checkIcon.classList.add('fas', 'fa-check-circle', 'tugas-check');
    checkIcon.addEventListener('click', () => {
        spanTugasText.style.textDecoration = spanTugasText.style.textDecoration === 'line-through' ? '' : 'line-through';
    });

    const hapusIcon = document.createElement('i');
    hapusIcon.classList.add('fas', 'fa-trash', 'tugas-hapus');
    hapusIcon.addEventListener('click', () => {
        divTugas.remove();
        checkKosong();
    });

    // Gabungkan elemen-elemen
    divTugas.appendChild(spanTugasText);
    divTugas.appendChild(checkIcon);
    divTugas.appendChild(hapusIcon);

    // Tambahkan tugas ke dalam daftar
    daftarTugas.appendChild(divTugas);

    // Cek apakah daftar tugas kosong
    checkKosong();
}

// Fungsi untuk memeriksa apakah daftar tugas kosong
function checkKosong() {
    const tugasItems = daftarTugas.querySelectorAll('.tugas-item');
    const kosongMessage = document.querySelector('.kosong');
    if (tugasItems.length === 0) {
        kosongMessage.style.display = 'block';
    } else {
        kosongMessage.style.display = 'none';
    }
}

// Event listener untuk menambah tugas
formTugas.addEventListener('submit', function (e) {
    e.preventDefault();

    const tugasText = inputTugas.value.trim();
    if (tugasText !== '') {
        buatTugas(tugasText);
        inputTugas.value = ''; // Reset input
    }
});
