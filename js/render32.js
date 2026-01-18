// js/render32.js
const TIPE_HALAMAN = 'fase_grup_32';

function buildFaseGrup() {
    const container = document.getElementById('bracket32-content');
    if (!container) return;

    // DETEKSI ADMIN: Mengecek apakah di URL ada ?role=panitiaM7
    const params = new URLSearchParams(window.location.search);
    const cekAdmin = params.get('role') === 'panitiaM7';

    let html = "";
    const hurufGrup = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

    hurufGrup.forEach(grup => {
        html += `
            <div class="group-card">
                <div class="group-header">GRUP ${grup}</div>
                <table class="group-table">
                    <thead>
                        <tr>
                            <th>TIM</th>
                            <th style="width: 70px; text-align: center;">PTS</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${[1, 2, 3, 4].map(i => `
                            <tr id="row-${grup}-${i}">
                                <td>
                                    <input type="text" id="name-${grup}-${i}" placeholder="Nama Tim" ${!cekAdmin ? 'readonly' : ''}>
                                </td>
                                <td>
                                    <input type="number" class="score-input pts" id="pts-${grup}-${i}" 
                                    oninput="updateWarna('${grup}')" ${!cekAdmin ? 'readonly' : ''}>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    });
    container.innerHTML = html;
    
    // Munculkan/Sembunyikan tombol simpan berdasarkan status admin
    const areaSimpan = document.getElementById('admin-only');
    if (areaSimpan) areaSimpan.style.display = cekAdmin ? 'block' : 'none';
}

function updateWarna(grup) {
    let tim = [];
    for (let i = 1; i <= 4; i++) {
        let ptsValue = parseInt(document.getElementById(`pts-${grup}-${i}`).value) || 0;
        tim.push({ id: i, pts: ptsValue });
    }

    // Sortir tim berdasarkan poin untuk menentukan peringkat sementara
    let sorted = [...tim].sort((a, b) => b.pts - a.pts);

    // Reset warna semua baris di grup ini
    tim.forEach(t => {
        document.getElementById(`row-${grup}-${t.id}`).className = "";
    });

    const p1 = sorted[0].pts;
    const p2 = sorted[1].pts;
    const p3 = sorted[2].pts;
    const p4 = sorted[3].pts;

    tim.forEach(t => {
        const row = document.getElementById(`row-${grup}-${t.id}`);
        const rank = sorted.findIndex(s => s.id === t.id);

        if (rank < 2) { // Zona 2 Teratas (Kandidat Hijau)
            if (rank === 1 && t.pts === p3 && t.pts !== 0) {
                row.classList.add("color-draw"); // Poin sama dengan peringkat 3 (Abu-abu)
            } else if (t.pts > 0) {
                row.classList.add("color-win"); // Posisi aman (Hijau)
            }
        } else { // Zona 2 Terbawah (Kandidat Merah)
            if (rank === 2 && t.pts === p2 && t.pts !== 0) {
                row.classList.add("color-draw"); // Poin sama dengan peringkat 2 (Abu-abu)
            } else if (t.pts >= 0) {
                row.classList.add("color-lose"); // Posisi tidak aman (Merah)
            }
        }
    });
}

function simpanKeCloud() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('role') !== 'panitiaM7') return alert("Maaf, Anda tidak memiliki akses edit!");

    const allData = {};
    const hurufGrup = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

    hurufGrup.forEach(grup => {
        for (let i = 1; i <= 4; i++) {
            const id = `${grup}-${i}`;
            allData[id] = {
                nama: document.getElementById(`name-${id}`).value,
                pts: document.getElementById(`pts-${id}`).value
            };
        }
    });

    db.ref(TIPE_HALAMAN).set(allData)
        .then(() => alert("Data Grup Berhasil Disimpan ke Cloud!"))
        .catch(err => alert("Gagal Simpan: " + err.message));
}

function listenUpdate() {
    db.ref(TIPE_HALAMAN).on('value', (snapshot) => {
        const data = snapshot.val();
        if (!data) return;
        
        Object.keys(data).forEach(id => {
            const elNama = document.getElementById(`name-${id}`);
            const elPts = document.getElementById(`pts-${id}`);
            if (elNama) elNama.value = data[id].nama || "";
            if (elPts) elPts.value = data[id].pts || 0;
        });

        ['A','B','C','D','E','F','G','H'].forEach(g => updateWarna(g));
    });
}

document.addEventListener('DOMContentLoaded', () => {
    buildFaseGrup();
    listenUpdate();
});