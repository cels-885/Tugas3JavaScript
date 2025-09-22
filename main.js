let produkToko = [
  { id: 1, nama: "Laptop", harga: 7000000, stok: 5 },
  { id: 2, nama: "Mouse", harga: 200000, stok: 10 },
  { id: 3, nama: "Keyboard", harga: 350000, stok: 7 },
];

function tampilkanProduk() {
  document.write("<h3>Daftar Produk:</h3>");
  document.write("<table border='1' cellpadding='5' cellspacing='0'>");
  document.write(
    "<tr><th>ID</th><th>Nama</th><th>Harga</th><th>Stok</th></tr>"
  );
  produkToko.forEach((produk) => {
    document.write(
      `<tr>
             <td>${produk.id}</td>
             <td>${produk.nama}</td>
             <td>Rp${produk.harga}</td>
             <td>${produk.stok}</td>
           </tr>`
    );
  });
  document.write("</table><br>");
}

function tambahProduk(nama, harga, stok) {
  let idBaru =
    produkToko.length > 0 ? produkToko[produkToko.length - 1].id + 1 : 1;
  let produkBaru = {
    id: idBaru,
    nama: nama,
    harga: harga,
    stok: stok,
  };
  produkToko.push(produkBaru);
}

function hapusProduk(id) {
    let index = produkToko.findIndex((produk) => produk.id === id);
    if (index !== -1) {
        produkToko.splice(index, 1);
    }
}

tampilkanProduk();

tambahProduk("Headphone", 450000, 9);
document.write("<p>berikut data setelah di tambah headphone</p>")
tampilkanProduk();

hapusProduk(3);
document.write("<p>berikut setelah data ke 3 di hapus</p>")
tampilkanProduk();
