function kirimWA(namaProduk, hargaProduk) {
    // GANTI nomor di bawah dengan nomor WhatsApp toko Anda (Gunakan kode negara, misal 62)
    const nomorHP = "6281234567890"; 
    
    // Mengatur teks pesan otomatis
    const pesan = `Halo admin, saya ingin membeli produk berikut:\n\n*Nama Produk:* ${namaProduk}\n*Harga:* ${hargaProduk}\n\nMohon informasi langkah pembayaran selanjutnya. Terima kasih!`;
    
    // Encode teks agar aman dikirim lewat URL browser
    const URLWhatsApp = `https://whatsapp.com{nomorHP}&text=${encodeURIComponent(pesan)}`;
    
    // Membuka tab baru menuju WhatsApp
    window.open(URLWhatsApp, '_blank');
}
