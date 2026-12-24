Folder untuk foto yayasan, RA, MDT, gedung, dan kegiatan.

Cara mengganti placeholder gambar:
1. Taruh foto di folder images/ (misalnya: images/ra-kelas.jpg).
2. Di file HTML yang ingin diganti, hapus blok <div class="img-placeholder ..."> ... </div>
   lalu ganti dengan:
   <img src="images/ra-kelas.jpg" alt="Keterangan foto" class="h-48 w-full rounded-2xl object-cover">
3. Sesuaikan tinggi (h-48, h-64, h-80) dengan kebutuhan tampilan.

Semua teks [ISI: ...] dan [GAMBAR: ...] masih berupa placeholder
yang perlu diisi dengan data dan foto sebenarnya.
