const nilai = [85, 92, 78, 95, 60, 88]

function cariMinMax(nilai) {
  if (nilai.length === 0) {
    return "nilai kosong"
  }
  let max = nilai[0]
  let min = nilai[0]

  for (let i = 0; i < nilai.length; i++) {
    if (nilai[i] > max) {
      max = nilai[i]
    }
    if (nilai[i] < min) {
      min = nilai[i]
    }
  }
  
  return {
    tertinggi: max,
    terendah: min
  }
}

const hasil = cariMinMax(nilai)
console.log("Tertinggi: " + hasil.tertinggi)
console.log("Terendah: " + hasil.terendah)
// ```

// **Output yang salah:**
// ```
// Tertinggi: 95
// Terendah: 0
// ```

// **Output yang seharusnya:**
// ```
// Tertinggi: 95
// Terendah: 60