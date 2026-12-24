/*
 * layout.js
 * Berisi data bersama yayasan, navbar, footer, dan tombol WhatsApp.
 * Supaya tampil di semua halaman tanpa fetch(), file ini dipanggil
 * langsung dengan <script src="js/layout.js"></script> di tiap halaman.
 *
 */

const SITE = {
  yayasan: "Yayasan Al-Amsyiriyah",
  ra: "RA. Al-Amsyiriyah",
  mdt: "MDT. Al-Amsyiriyah",
  alamat: "Jl. Lap. Pors I No.37 5, RT.4/RW.4, Serdang, Kec. Kemayoran, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10650",
  alamatpendek: "Jl. Lap. Pors I No.37",
  whatsapp: "+62 812-8864-4491",
  email: "alamsyiriyahofficial@gmail.com" 
};

const NAV = [
  { file: "index.html", label: "Beranda" },
  { file: "tentang.html", label: "Tentang" },
  { file: "ra.html", label: "RA" },
  { file: "mdt.html", label: "MDT" },
  { file: "fasilitas.html", label: "Fasilitas" },
  { file: "galeri.html", label: "Galeri" },
  { file: "kontak.html", label: "Kontak" }
];

/* Nama file halaman yang sedang dibuka */
function halamanSaatIni() {
  const path = window.location.pathname;
  const nama = path.substring(path.lastIndexOf("/") + 1);
  return nama === "" ? "index.html" : nama;
}

/* Membuat tautan WhatsApp. Kosong jika nomor masih berupa placeholder. */
function tautanWhatsApp(pesan) {
  /* Nomor belum diisi jika masih berupa placeholder */
  if (SITE.whatsapp.indexOf("[ISI") !== -1) return "";
  const nomor = SITE.whatsapp.replace(/[^\d]/g, "");
  if (!/^62\d{7,}$/.test(nomor)) return "";
  const teks = pesan || "Assalamu'alaikum, saya ingin bertanya tentang pendaftaran.";
  return "https://wa.me/" + nomor + "?text=" + encodeURIComponent(teks);
}

/* Kelas untuk tautan navigasi, aktif sesuai halaman */
function kelasNav(item, aktif) {
  const dasar = "block rounded-xl px-3 py-2 text-sm font-semibold transition";
  return aktif
    ? dasar + " bg-yayasan-100 text-yayasan-800"
    : dasar + " text-tinta/80 hover:bg-yayasan-50 hover:text-yayasan-700";
}

/* Susun navbar + top bar + menu mobile */
function buatHeader() {
  const halaman = halamanSaatIni();
  const linkDesktop = NAV.map(function (item) {
    const aktif = item.file === halaman;
    return (
      '<a href="' + item.file + '" class="' + kelasNav(item, aktif) + '"' +
      (aktif ? ' aria-current="page"' : "") + ">" + item.label + "</a>"
    );
  }).join("");

  const linkMobile = NAV.concat([{ file: "pendaftaran.html", label: "Pendaftaran" }])
    .map(function (item) {
      const aktif = item.file === halaman;
      return (
        '<a href="' + item.file + '" class="' + kelasNav(item, aktif) + '"' +
        (aktif ? ' aria-current="page"' : "") + ">" + item.label + "</a>"
      );
    }).join("");

  return (
    '<div class="bg-yayasan-800 text-yayasan-50 text-xs">' +
      '<div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">' +
        '<span class="flex items-center gap-2">' +
          '<svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/></svg>' +
          '<span data-teks="alamatpendek">' + SITE.alamat + "</span>" +
        "</span>" +
        '<span class="flex items-center gap-3">' +
          '<a href="#" data-wa class="underline-offset-2 hover:underline"><span data-teks="whatsapp">' + SITE.whatsapp + "</span></a>" +
          '<span class="hidden sm:inline text-yayasan-300">|</span>' +
          '<a href="mailto:' + SITE.email + '" class="hidden sm:inline underline-offset-2 hover:underline"><span data-teks="email">' + SITE.email + "</span></a>" +
        "</span>" +
      "</div>" +
    "</div>" +

    '<header class="sticky top-0 z-40 border-b border-yayasan-100 bg-krem/95 backdrop-blur">' +
      '<div class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">' +
        '<a href="index.html" class="flex items-center gap-3">' +
        // Logo
          '<span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-yayasan-700 text-kuning-300 shadow-sm" aria-hidden="true">' +
            '<img src="/images/logo.jpg" alt="" class="h-full w-full object-cover rounded-2xl" />' +
            //'<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8L12 3z"/></svg>' +
          "</span>" +
        //
          '<span class="leading-tight">' +
            '<span class="block text-sm font-bold text-yayasan-900 sm:text-base" data-teks="yayasan">' + SITE.yayasan + "</span>" +
            '<span class="block text-[11px] font-medium tracking-wide text-yayasan-600">RA &amp; MDT</span>' +
          "</span>" +
        "</a>" +

        '<nav class="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">' +
          linkDesktop +
          '<a href="pendaftaran.html" class="ml-2 rounded-xl bg-kuning-400 px-4 py-2 text-sm font-bold text-yayasan-900 shadow-sm transition hover:bg-kuning-500"' +
          (halaman === "pendaftaran.html" ? ' aria-current="page"' : "") + ">Daftar Sekarang</a>" +
        "</nav>" +

        '<button id="tombol-menu" type="button" class="inline-flex items-center justify-center rounded-xl border border-yayasan-200 p-2.5 text-yayasan-800 lg:hidden" aria-controls="menu-mobile" aria-expanded="false" aria-label="Buka menu">' +
          '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"/></svg>' +
        "</button>" +
      "</div>" +

      '<nav id="menu-mobile" class="hidden border-t border-yayasan-100 bg-krem px-4 py-3 lg:hidden" aria-label="Navigasi seluler">' +
        '<div class="mx-auto flex max-w-6xl flex-col gap-1">' + linkMobile +
          '<a href="#" data-wa class="mt-2 rounded-xl bg-yayasan-700 px-3 py-2.5 text-center text-sm font-bold text-white">Hubungi WhatsApp</a>' +
        "</div>" +
      "</nav>" +
    "</header>"
  );
}

/* Susun footer */
function buatFooter() {
  return (
    '<footer class="mt-16 bg-yayasan-900 text-yayasan-100">' +
      '<div class="mx-auto max-w-6xl px-4 py-12 sm:px-6">' +
        '<div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">' +
          "<div>" +
            '<div class="flex items-center gap-3">' +
              '<span class="flex h-11 w-11 items-center justify-center rounded-2xl bg-yayasan-700 text-kuning-300" aria-hidden="true">' +
                '<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8L12 3z"/></svg>' +
              "</span>" +
              '<span class="font-bold text-white" data-teks="yayasan">' + SITE.yayasan + "</span>" +
            "</div>" +
            '<p class="mt-4 text-sm leading-relaxed text-yayasan-200">' +
              'Satu gedung bersama untuk <span data-teks="ra">' + SITE.ra + "</span> dan " +
              '<span data-teks="mdt">' + SITE.mdt + "</span>. " +
              "[ISI: deskripsi singkat yayasan]" +
            "</p>" +
          "</div>" +

          "<div>" +
            '<h2 class="text-sm font-bold uppercase tracking-wider text-kuning-300">Tautan Cepat</h2>' +
            '<ul class="mt-4 space-y-2 text-sm">' +
              '<li><a href="tentang.html" class="hover:text-white hover:underline">Tentang Yayasan</a></li>' +
              '<li><a href="ra.html" class="hover:text-white hover:underline">Program RA</a></li>' +
              '<li><a href="mdt.html" class="hover:text-white hover:underline">Program MDT</a></li>' +
              '<li><a href="fasilitas.html" class="hover:text-white hover:underline">Fasilitas</a></li>' +
              '<li><a href="galeri.html" class="hover:text-white hover:underline">Galeri</a></li>' +
              '<li><a href="pendaftaran.html" class="hover:text-white hover:underline">Pendaftaran</a></li>' +
              '<li><a href="kontak.html" class="hover:text-white hover:underline">Kontak</a></li>' +
            "</ul>" +
          "</div>" +

          "<div>" +
            '<h2 class="text-sm font-bold uppercase tracking-wider text-kuning-300">Hubungi Kami</h2>' +
            '<ul class="mt-4 space-y-3 text-sm text-yayasan-200">' +
              '<li class="flex gap-2"><span aria-hidden="true">&bull;</span><span data-teks="alamat">' + SITE.alamat + "</span></li>" +
              '<li class="flex gap-2"><span aria-hidden="true">&bull;</span><a href="#" data-wa class="hover:text-white hover:underline" data-pesan="Assalamu\'alaikum, saya ingin bertanya tentang informasi yayasan."><span data-teks="whatsapp">' + SITE.whatsapp + "</span></a></li>" +
              '<li class="flex gap-2"><span aria-hidden="true">&bull;</span><a href="mailto:' + SITE.email + '" class="break-all hover:text-white hover:underline"><span data-teks="email">' + SITE.email + "</span></a></li>" +
            "</ul>" +
            '<a href="#" data-wa class="mt-5 inline-flex items-center gap-2 rounded-xl bg-kuning-400 px-4 py-2.5 text-sm font-bold text-yayasan-900 transition hover:bg-kuning-500">' +
              '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5.1-1.3A10 10 0 102 2zm5.5 14.1c-.2.6-1.2 1.2-1.7 1.3-.5.1-1 .1-1.6-.1a11 11 0 01-5.4-4.7c-.4-.7-1-1.8-1-2.7 0-.9.5-1.4.7-1.6.2-.2.4-.3.6-.3h.5c.2 0 .4-.1.6.5l.8 1.9c.1.2.1.4 0 .6l-.4.5c-.2.2-.3.4-.1.7.2.4.8 1.3 1.8 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.6-.1l.8-.9c.2-.3.4-.2.6-.1l1.8.9c.3.1.5.2.6.3.1.2.1.6-.1 1.2z"/></svg>' +
              "Chat WhatsApp" +
            "</a>" +
          "</div>" +
        "</div>" +

        '<div class="mt-10 border-t border-yayasan-800 pt-6 text-center text-xs text-yayasan-300">' +
          '<span data-teks="yayasan">' + SITE.yayasan + '</span> &middot; [ISI: tahun] &middot; [ISI: keterangan hak cipta]' +
        "</div>" +
      "</div>" +
    "</footer>" +

    /* Tombol WhatsApp mengambang di semua halaman */
    '<a id="tombol-wa" href="#" data-wa data-pesan="Assalamu\'alaikum, saya ingin mengetahui informasi pendaftaran di yayasan." ' +
      'class="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-yayasan-600 px-4 py-3 text-sm font-bold text-white shadow-lg ring-2 ring-white transition hover:bg-yayasan-700" aria-label="Hubungi via WhatsApp">' +
      '<svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5.1-1.3A10 10 0 102 2zm5.5 14.1c-.2.6-1.2 1.2-1.7 1.3-.5.1-1 .1-1.6-.1a11 11 0 01-5.4-4.7c-.4-.7-1-1.8-1-2.7 0-.9.5-1.4.7-1.6.2-.2.4-.3.6-.3h.5c.2 0 .4-.1.6.5l.8 1.9c.1.2.1.4 0 .6l-.4.5c-.2.2-.3.4-.1.7.2.4.8 1.3 1.8 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.6-.1l.8-.9c.2-.3.4-.2.6-.1l1.8.9c.3.1.5.2.6.3.1.2.1.6-.1 1.2z"/></svg>' +
      '<span class="hidden sm:inline">WhatsApp</span>' +
    "</a>"
  );
}

/* Isi teks bersama di dalam halaman yang memakai data-teks="..." */
function isiTeksBersama() {
  document.querySelectorAll("[data-teks]").forEach(function (el) {
    const kunci = el.getAttribute("data-teks");
    if (Object.prototype.hasOwnProperty.call(SITE, kunci)) {
      el.textContent = SITE[kunci];
    }
  });
}

/* Pasang tautan WhatsApp pada semua elemen bertanda data-wa */
function pasangTautanWhatsApp() {
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    const tautan = tautanWhatsApp(el.getAttribute("data-pesan"));
    if (tautan) {
      el.setAttribute("href", tautan);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    } else {
      el.addEventListener("click", function (event) {
        event.preventDefault();
        alert("Nomor WhatsApp belum diisi. Silakan ganti SITE.whatsapp di js/layout.js dengan nomor yang diawali 62.");
      });
    }
  });
}

/* Jalankan setelah elemen placeholder ada di halaman */
(function initLayout() {
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");
  if (header) header.innerHTML = buatHeader();
  if (footer) footer.innerHTML = buatFooter();
  isiTeksBersama();
  pasangTautanWhatsApp();
})();
