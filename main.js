let produkToko = [
  { id: 1, nama: "Laptop", harga: 7000000, stok: 5 },
  { id: 2, nama: "Mouse", harga: 200000, stok: 10 },
  { id: 3, nama: "Keyboard", harga: 350000, stok: 7 },
];

function tambahProduk(nama, harga, stok) {
    let idBaru = produkToko.length > 0 ? produkToko[produkToko.length - 1].id + 1 : 1;
    let produkBaru = {
        id: idBaru,
        nama: nama,
        harga: harga,
        stok: stok
    };
    produkToko.push(produkBaru)
    document.write(`<p>Produk <b>${nama}</b> berhasil ditambahkan! </p>`)
}

function hapusProduk(id) {
    
}

function tampilkanProduk() {
    document.write("<h3>Daftar Produk: </h3>");
    document.write("<table>");
    document.write("<tr><th>ID</th><th>Nama</th><th>Harga</th><th>Stok</th></tr>");
    produkToko.forEach((produk) => {
        document.write(
            `<tr>
                <td>${produk.id}</td>
                <td>${produk.nama}</td>
                <td>${produk.harga}</td>
                <td>${produk.stok}</td>
            </tr>`
        )
    })
    document.write("</table> <br>");

}

tampilkanProduk();