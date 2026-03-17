const siswa = [
  { nama: "Brian", tugas: 80, uts: 75, uas: 90 },
  { nama: "Melvin", tugas: 70, uts: 85, uas: 80 },
]

// Buatlah fungsi hitungNilaiAkhir yang menerima array objek data siswa, lalu kembalikan array baru berisi nama siswa dan nilai akhir mereka.

function hitungNilaiAkhir(siswa) {
    return siswa.map((siswa)=> {
        const nilaiAkhir = siswa.tugas * 0.3 + siswa.uts * 0.3 + siswa.uas * 0.4 
        return {
            nama: siswa.nama,
            nilaiAkhir: nilaiAkhir
        }
    })
}

console.log(hitungNilaiAkhir(siswa))