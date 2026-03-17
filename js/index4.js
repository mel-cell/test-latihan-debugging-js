const produk = [
  { nama: "Laptop", kategori: "Elektronik", harga: 8000000 },
  { nama: "HP", kategori: "Elektronik", harga: 3000000 },
  { nama: "Baju", kategori: "Fashion", harga: 150000 },
  { nama: "Sepatu", kategori: "Fashion", harga: 300000 },
]

function totalPerKategori(produk) {
  const hasil = {}
  for (let i = 0; i < produk.length; i++) {
    const kat = produk[i].kategori
    if (hasil[kat] === undefined) {
      hasil[kat] = 0
    }
    hasil[kat] += produk[i].harga
  }
  return hasil
}

console.log(totalPerKategori(produk))
// ```

// **Output yang seharusnya:**
// ```
// { Elektronik: 11000000, Fashion: 450000 }