const keranjang = [
  { nama: "Laptop", harga: 8000000, qty: 1 },
  { nama: "Mouse", harga: 150000, qty: 1 },
  { nama: "Keyboard", harga: 350000, qty: 1 },
]

function hitungTotal(keranjang) {
  let total = 0
  for (let i = 0; i < keranjang.length; i++) {
    total += keranjang[i].harga * keranjang[i].qty
  }
  return total
}

const totalSebelumDiskon = hitungTotal(keranjang)
const diskon = (totalSebelumDiskon * 10) / 100;
const totalSetelahDiskon = totalSebelumDiskon - diskon;

console.log("Total belanja: Rp" + totalSetelahDiskon.toLocaleString('id-ID'))
console.log(keranjang.length - 1)
// ```

// **Output yang salah:**
// ```
// TypeError / hasil diskon tidak benar
// ```

// **Output yang seharusnya:**
// ```
// Total belanja: Rp7,650,000