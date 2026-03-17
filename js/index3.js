const siswa = [
  { nama: "Brian", nilai: 85 },
  { nama: "Melvin", nilai: 60 },
  { nama: "Andi", nilai: 78 },
  { nama: "Siti", nilai: 45 },
  { nama: "Rara", nilai: 90 },
]

function filterLulus(siswa) {
  const lulus = []
  for (let i = 0; i < siswa.length; i++) {
    if (siswa[i].nilai >= 75) {
      lulus.push(siswa[i].nama)
    }
  }
  return lulus
  console.log(lulus)
}

const hasil = filterLulus(siswa)
console.log("Siswa lulus: " + hasil.join(", "))
// ```

// **Output yang salah:**
// ```
// SyntaxError / output tidak sesuai
// ```

// **Output yang seharusnya:**
// ```
// Siswa lulus: Brian, Andi, Rara