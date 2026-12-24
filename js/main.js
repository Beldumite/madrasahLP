/*
 * main.js
 * Berisi interaksi yang dipakai di halaman:
 * 1. Menu seluler (hamburger)
 * 2. Filter galeri (Semua / RA / MDT)
 * 3. Lightbox pratinjau galeri
 */

/* 1. Buka/tutup menu seluler */
function initMenuMobile() {
  const tombol = document.getElementById("tombol-menu");
  const menu = document.getElementById("menu-mobile");
  if (!tombol || !menu) return;

  function tutupMenu() {
    menu.classList.add("hidden");
    tombol.setAttribute("aria-expanded", "false");
    tombol.setAttribute("aria-label", "Buka menu");
  }

  tombol.addEventListener("click", function () {
    const sedangBuka = !menu.classList.contains("hidden");
    if (sedangBuka) {
      tutupMenu();
    } else {
      menu.classList.remove("hidden");
      tombol.setAttribute("aria-expanded", "true");
      tombol.setAttribute("aria-label", "Tutup menu");
    }
  });

  /* Menu otomatis tertutup setelah salah satu tautan diklik */
  menu.querySelectorAll("a").forEach(function (tautan) {
    tautan.addEventListener("click", tutupMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") tutupMenu();
  });
}

/* 2. Filter galeri berdasarkan kategori */
function initFilterGaleri() {
  const tombolFilter = document.querySelectorAll("[data-filter]");
  const itemGaleri = document.querySelectorAll(".item-galeri");
  if (!tombolFilter.length || !itemGaleri.length) return;

  tombolFilter.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
      const kategori = tombol.getAttribute("data-filter");

      tombolFilter.forEach(function (semuaTombol) {
        const aktif = semuaTombol === tombol;
        semuaTombol.setAttribute("aria-pressed", aktif ? "true" : "false");
        semuaTombol.classList.toggle("bg-yayasan-700", aktif);
        semuaTombol.classList.toggle("text-white", aktif);
        semuaTombol.classList.toggle("shadow-sm", aktif);
        semuaTombol.classList.toggle("bg-white", !aktif);
        semuaTombol.classList.toggle("text-yayasan-800", !aktif);
      });

      itemGaleri.forEach(function (item) {
        const cocok = kategori === "semua" || item.getAttribute("data-kategori") === kategori;
        item.classList.toggle("hidden", !cocok);
      });
    });
  });
}

/* 3. Lightbox untuk melihat pratinjau item galeri lebih besar */
function initLightbox() {
  const itemGaleri = document.querySelectorAll(".item-galeri");
  if (!itemGaleri.length) return;

  /* Buat kotak lightbox sekali saja, lalu sisipkan ke akhir halaman */
  const lightbox = document.createElement("div");
  lightbox.id = "lightbox";
  lightbox.className = "fixed inset-0 z-[60] hidden items-center justify-center bg-yayasan-950/80 p-4";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Pratinjau galeri");
  lightbox.innerHTML =
    '<div class="relative w-full max-w-2xl rounded-3xl bg-krem p-4 shadow-2xl sm:p-6">' +
      '<button type="button" id="lightbox-tutup" class="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-yayasan-900 shadow transition hover:bg-yayasan-100" aria-label="Tutup pratinjau">&times;</button>' +
      '<div id="lightbox-media" class="mt-6"></div>' +
      '<div class="mt-4 flex items-start justify-between gap-4 px-1">' +
        '<div>' +
          '<p id="lightbox-kategori" class="text-xs font-bold uppercase tracking-wider text-yayasan-600"></p>' +
          '<h3 id="lightbox-judul" class="mt-1 text-lg font-bold text-yayasan-900"></h3>' +
          '<p id="lightbox-keterangan" class="mt-1 text-sm text-tinta/70"></p>' +
        "</div>" +
        '<div class="flex shrink-0 gap-2">' +
          '<button type="button" id="lightbox-sebelumnya" class="flex h-9 w-9 items-center justify-center rounded-full border border-yayasan-200 bg-white text-yayasan-800 transition hover:bg-yayasan-50" aria-label="Sebelumnya">&#8249;</button>' +
          '<button type="button" id="lightbox-berikutnya" class="flex h-9 w-9 items-center justify-center rounded-full border border-yayasan-200 bg-white text-yayasan-800 transition hover:bg-yayasan-50" aria-label="Berikutnya">&#8250;</button>' +
        "</div>" +
      "</div>" +
    "</div>";
  document.body.appendChild(lightbox);

  const media = document.getElementById("lightbox-media");
  const judul = document.getElementById("lightbox-judul");
  const kategori = document.getElementById("lightbox-kategori");
  const keterangan = document.getElementById("lightbox-keterangan");
  const tombolTutup = document.getElementById("lightbox-tutup");
  const tombolSebelumnya = document.getElementById("lightbox-sebelumnya");
  const tombolBerikutnya = document.getElementById("lightbox-berikutnya");

  let daftarTerlihat = [];
  let indeksSaatIni = 0;
  let pemicuTerakhir = null;

  function tampilkan(indeks) {
    indeksSaatIni = (indeks + daftarTerlihat.length) % daftarTerlihat.length;
    const item = daftarTerlihat[indeksSaatIni];

    /* Salin kotak placeholder dari kartu galeri yang dipilih */
    media.innerHTML = "";
    const salinan = item.querySelector(".img-placeholder").cloneNode(true);
    salinan.classList.add("min-h-[260px]", "rounded-2xl", "text-base");
    media.appendChild(salinan);

    const kat = item.getAttribute("data-kategori");
    kategori.textContent = kat === "ra" ? "RA" : "MDT";
    judul.textContent = item.getAttribute("data-judul") || "";
    keterangan.textContent = item.getAttribute("data-keterangan") || "";
  }

  function buka(item) {
    pemicuTerakhir = item;
    daftarTerlihat = Array.from(document.querySelectorAll(".item-galeri:not(.hidden)"));
    tampilkan(daftarTerlihat.indexOf(item));
    lightbox.classList.remove("hidden");
    lightbox.classList.add("flex");
    document.body.classList.add("overflow-hidden");
    tombolTutup.focus();
  }

  function tutup() {
    lightbox.classList.add("hidden");
    lightbox.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");
    if (pemicuTerakhir) pemicuTerakhir.focus();
  }

  itemGaleri.forEach(function (item) {
    item.addEventListener("click", function () {
      buka(item);
    });
  });

  tombolTutup.addEventListener("click", tutup);
  tombolSebelumnya.addEventListener("click", function () {
    tampilkan(indeksSaatIni - 1);
  });
  tombolBerikutnya.addEventListener("click", function () {
    tampilkan(indeksSaatIni + 1);
  });

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) tutup();
  });

  document.addEventListener("keydown", function (event) {
    if (lightbox.classList.contains("hidden")) return;
    if (event.key === "Escape") tutup();
    if (event.key === "ArrowLeft") tampilkan(indeksSaatIni - 1);
    if (event.key === "ArrowRight") tampilkan(indeksSaatIni + 1);
  });
}

/* Jalankan semua interaksi */
initMenuMobile();
initFilterGaleri();
initLightbox();
