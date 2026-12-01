$(document).ready(function () {
  // 1. Carousel Hero
  $("#slider-hero").owlCarousel({
    loop: true,
    nav: true,
    autoplay: true,
    autoplayTimeout: 6000,
    autoplayHoverPause: true,
    items: 1,
    dots: false,
    margin: 0,
    navText: [
      "<i class='fas fa-angle-left'></i>",
      "<i class='fas fa-angle-right'></i>",
    ],
    navContainer: "#slider-hero-nav",
  });

  // 2. Carousel Tenaga Pendidik (Responsif)
  $("#tenaga-pendidik-slider").owlCarousel({
    loop: true,
    nav: true,
    items: 4,
    dots: false,
    margin: 20,
    navText: [
      "<i class='fas fa-angle-left'></i>",
      "<i class='fas fa-angle-right'></i>",
    ],
    navContainer: "#slider-tools-1",
    responsive: {
      0: { items: 1 },
      576: { items: 2 },
      992: { items: 4 },
    },
  });

  // 3. Data Konten Modal Profil, Tata Tertib, Pengumuman, Agenda, Kalender & Ekskul
  const infoContent = {
    sambutan: {
      title: "Sambutan Lengkap Kepala Sekolah SMP ALFAJRI",
      body: `
        <p><strong>Assalamu’alaikum Warahmatullahi Wabarakatuh,</strong></p>
        <p>Segala puji bagi Allah SWT yang telah melimpahkan rahmat serta karunia-Nya kepada kita semua. Shalawat serta salam semoga senantiasa tercurah kepada junjungan kita Nabi Muhammad SAW.</p>
        <p>SMP ALFAJRI di bawah naungan <strong>Yayasan Rohani Asikah</strong> hadir sebagai wujud komitmen kami dalam menyediakan pendidikan menengah pertama yang memadukan penguatan akhlakul karimah, literasi Al-Qur'an, serta penguasaan teknologi digital.</p>
        <p>Kami mengajak seluruh orang tua dan masyarakat untuk bersinergi membimbing putra-putri kita menjadi generasi yang tangguh, berilmu, dan bermanfaat bagi agama, bangsa, dan negara.</p>
        <p class="mb-0"><strong>Wassalamu’alaikum Warahmatullahi Wabarakatuh.</strong><br><em>Kepala Pengelola SMP ALFAJRI — Alan Hamdani, S.Pd., Gr.</em></p>
      `,
    },
    sejarah: {
      title: "Sejarah Singkat SMP ALFAJRI",
      body: `
        <p><strong>SMP ALFAJRI</strong> didirikan oleh <strong>Yayasan Rohani Asikah</strong> di Cidokom, Cisarua, Kabupaten Bogor, Jawa Barat, dengan tujuan memperluas akses pendidikan berkualitas yang berlandaskan nilai-nilai keislaman.</p>
        <p>Sejak awal berdirinya, sekolah ini terus bertransformasi mengikuti perkembangan kurikulum nasional dan digitalisasi pembelajaran—termasuk penerapan asesmen berbasis digital serta program pembinaan tahfidz Juz 30 bagi seluruh peserta didik.</p>
      `,
    },
    visimisi: {
      title: "Visi & Misi SMP ALFAJRI",
      body: `
        <h6 class="font-weight-bold text-hijau">Visi Sekolah</h6>
        <p class="p-3 bg-light border-left border-warning"><em>"Terwujudnya Peserta Didik yang Berakhlak Mulia, Berkarakter Qur'ani, Unggul dalam Prestasi, Disiplin, dan Adaptif terhadap Teknologi."</em></p>
        <h6 class="font-weight-bold text-hijau mt-3">Misi Sekolah</h6>
        <ul>
          <li>Menanamkan nilai-nilai keimanan, ketakwaan, dan pembiasaan ibadah harian (shalat berjamaah &amp; tadarus).</li>
          <li>Menyelenggarakan pembelajaran aktif, kreatif, dan berbasis literasi digital.</li>
          <li>Mengembangkan minat dan bakat siswa melalui kegiatan ekstrakurikuler olahraga, seni, dan kepemimpinan.</li>
          <li>Membangun budaya disiplin, sopan santun, dan kepedulian terhadap lingkungan sekolah.</li>
        </ul>
      `,
    },
    program: {
      title: "Program Unggulan SMP ALFAJRI",
      body: `
        <ul>
          <li><strong>Pembiasaan Qur'ani &amp; Tahfidz Juz 30:</strong> Bimbingan rutin membaca dan menghafal Al-Qur'an hingga wisuda/syukuran Khatam Juz 30.</li>
          <li><strong>Asesmen &amp; Literasi Digital:</strong> Pembiasaan ujian dan pembelajaran berbasis perangkat digital (Laptop/Smartphone) secara terarah dan terawasi.</li>
          <li><strong>Penguatan Karakter &amp; Kedisiplinan:</strong> Pembinaan adab kepada guru, orang tua, dan sesama teman.</li>
        </ul>
      `,
    },
    aturan: {
      title: "Aturan & Tata Tertib Sekolah",
      body: `
        <ol>
          <li>Siswa hadir di sekolah paling lambat 15 menit sebelum bel pukul <strong>12.45 WIB</strong> untuk mengikuti pembiasaan.</li>
          <li>Siswa yang terlambat wajib mengisi buku keterlambatan, dan tidak diperkenankan masuk kelas tanpa surat izin guru.</li>
          <li>Jika absen karena sakit atau keperluan penting, orang tua/wali wajib memberikan surat keterangan tertulis atau menghubungi pihak sekolah sebelum pukul 12.00 WIB.</li>
          <li>Mengenakan seragam sekolah rapi dan sesuai jadwal harian yang ditetapkan.</li>
          <li>Siswa dilarang memakai perhiasan berlebihan, tata rias (makeup) mencolok, atau mewarnai rambut dengan warna non-alami.</li>
          <li>Rambut siswa laki-laki harus rapi (tidak menyentuh kerah baju dan tidak menutupi telinga/mata).</li>
          <li>Rok perempuan tidak diatas mata kaki.</li>
          <li>Menjaga kebersihan kelas, fasilitas sekolah, dan ketertiban selama kegiatan belajar berlangsung.</li>
          <li>Penggunaan HP/Gadget di lingkungan sekolah hanya diperbolehkan saat jam pembelajaran digital atau asesmen atas izin guru.</li>
          <li>Menjunjung tinggi sopan santun kepada guru, staf, dan sesama siswa.</li>
          <li>Dilarang keras membawa senjata tajam, narkoba, rokok/vape, serta konten pornografi.</li>
          <li>Dilarang melakukan perundungan (bullying), perjudian, kekerasan fisik, maupun verbal.</li>
        </ol>
      `,
    },
    pembinaan: {
      title: "Solusi Edukatif & Pembinaan Karakter",
      body: `
        <p>SMP ALFAJRI menerapkan pendekatan <strong>disiplin positif dan edukatif</strong> dalam membina peserta didik:</p>
        <ul>
          <li><strong>Pendampingan Wali Kelas &amp; BK:</strong> Konseling personal bagi siswa yang mengalami kendala akademik maupun kehadiran.</li>
          <li><strong>Sinergi Orang Tua:</strong> Komunikasi aktif antara pihak sekolah dan wali murid dalam memantau perkembangan karakter anak.</li>
          <li><strong>Tugas Edukatif:</strong> Pembinaan berbasis literasi, hafalan, dan tanggung jawab sosial sebagai pengganti hukuman fisik.</li>
        </ul>
      `,
    },
    pengumuman: {
      title: "Pengumuman Resmi Sekolah",
      body: `
        <div class="alert alert-warning">
          <strong>1. Pembukaan PPDB TA 2027/2028:</strong> Pendaftaran peserta didik baru telah dibuka secara online maupun offline di sekretariat SMP ALFAJRI.
        </div>
        <div class="alert alert-info mb-0">
          <strong>2. Ketentuan Perangkat Asesmen Digital:</strong> Siswa diharap memastikan baterai perangkat dalam kondisi penuh sebelum mengikuti Asesmen Sumatif di sekolah.
        </div>
      `,
    },
    agenda: {
      title: "Agenda Kegiatan Sekolah",
      body: `
        <ul class="list-group">
          <li class="list-group-item d-flex justify-content-between align-items-center">
            Asesmen Sumatif Akhir Semester Ganjil <span class="badge badge-success">Desember 2026</span>
          </li>
          <li class="list-group-item d-flex justify-content-between align-items-center">
            PPDB TA 2027/2028 <span class="badge badge-success">Maret - Juni 2027</span>
          </li>
        </ul>
      `,
    },
    kalender: {
      title: "Kalender Akademik TA 2026/2027",
      body: `
        <table class="table table-striped table-sm">
          <thead class="bg-hijau text-white">
            <tr><th>Bulan</th><th>Kegiatan Akademik</th></tr>
          </thead>
          <tbody>
            <tr><td>Juli 2026</td><td>Awal Tahun Ajaran &amp; MPLS Siswa Baru</td></tr>
            <tr><td>Agustus 2026</td><td>Peringatan HUT ke-81 Kemerdekaan RI</td></tr>
            <tr><td>September 2026</td><td>Syukuran Khatam Juz 30 &amp; ASTS Ganjil Digital</td></tr>
            <tr><td>Desember 2026</td><td>Asesmen Sumatif Akhir Semester (ASAS) &amp; Pembagian Rapor</td></tr>
            <tr><td>Januari – Juni 2027</td><td>Semester Genap, Ujian Sekolah Kelas IX &amp; PPDB 2027/2028</td></tr>
          </tbody>
        </table>
      `,
    },
    video: {
      title: "Galeri Video Kegiatan SMP ALFAJRI",
      body: `
        <p>Saksikan berbagai liputan kegiatan siswa, wisuda tahfidz, dan kreasi seni SMP ALFAJRI melalui kanal YouTube resmi kami:</p>
        <div class="text-center p-4 bg-light rounded">
          <i class="fab fa-youtube fa-3x text-danger mb-2"></i>
          <h5>YouTube Resmi: Yayasan Rohani Asikah (@alfajri_yra1421)</h5>
          <a href="https://youtube.com/@alfajri_yra1421?si=hYWe39XLDmEMPKuJ" target="_blank" class="btn btn-danger mt-2">Buka Kanal YouTube</a>
        </div>
      `,
    },
    "ekskul-futsal": {
      title: "Ekstrakurikuler Futsal Putra/Putri",
      body: `<p><strong>Jadwal Latihan:</strong> Setiap Sabtu, Pukul 08.00 – 10.30 WIB<br><strong>Lokasi:</strong> Lapangan Olahraga Diva<br><strong>Fokus Pembinaan:</strong> Teknik dasar futsal, fisik, strategi pertandingan, dan sportivitas.</p>`,
    },
    "ekskul-marawis": {
      title: "Ekstrakurikuler Marawis",
      body: `<p><strong>Jadwal Latihan:</strong> setiap Jumat, setelah selesai KBM 15.00-16.00 <br><strong>Target:</strong> Melatih kepekaan antar-pemain agar tempo tetap stabil (tidak terburu-buru) serta mengatur dinamika keras-lembutnya pukulan sesuai alur lagu.`,
    },
    "ekskul-tradisional": {
      title: "Ekstrakurikuler Panahan & Sumpitan",
      body: `<p><strong>Jadwal Latihan:</strong> Setiap Senin, Pukul 13.30 – 15.00 WIB<br><strong>Materi:</strong> Melatih kuda-kuda (stance), teknik menarik busur (drawing), membidik (aiming), hingga teknik mengatur kapasitas napas dan tekanan tiupan pada sumpitan untuk mencapai akurasi sasaran.</p>`,
    },
  };

  // 4. Data Lengkap Berita untuk Modal "Baca Selengkapnya"
  const newsDetails = [
    {
      title:
        "SMP Al-Fajri Melaksanakan Ujian Akhir Semester (UAS) / Asesmen Sumatif Akhir Semester (ASAS) Tahun Ajaran 2026/2027",
      date: "30 November – 04 Desember 2026 | Kabupaten Bogor, Jawa Barat",
      img: "assets/img/asas.webp",
      text: `<p>— SMP Al-Fajri di bawah naungan Yayasan Rohani Asikah secara resmi mulai melaksanakan Ujian Akhir Semester (UAS) atau Asesmen Sumatif Akhir Semester (ASAS) pada Senin, 30 November 2026. Kegiatan evaluasi pembelajaran ini dijadwalkan berlangsung selama lima hari penuh hingga Jumat, 4 Desember 2026.</p>`,
    },
    {
      title: "Asesmen Sumatif Tengah Semester (Ganjil) Berbasis Digital",
      date: "28 September – 02 Oktober 2026 | Kabupaten Bogor, Jawa Barat",
      img: "assets/img/sts.webp",
      text: `<p>SMP Al-Fajri resmi melaksanakan Asesmen Sumatif Tengah Semester (Ganjil) berbasis digital yang berlangsung mulai Senin, 28 September hingga Jumat, 02 Oktober 2026. Pelaksanaan ujian secara digital ini diikuti oleh seluruh siswa dari kelas VII hingga kelas IX.</p>
             <p>Penerapan sistem ujian digital ini bertujuan untuk mempermudah proses evaluasi belajar sekaligus mendukung efisiensi penggunaan kertas (paperless) di lingkungan sekolah. Selama pelaksanaan ujian, para siswa mengerjakan soal menggunakan perangkat masing-masing, seperti laptop atau smartphone, dengan sistem pengawasan ketat dari para guru pengawas.</p>`,
    },
    {
      title: "SMP Al-Fajri Menggelar Acara Syukuran Khatam Al-Qur'an Juz 30",
      date: "3 September 2026 | Kabupaten Bogor, Jawa Barat",
      img: "assets/img/khatam.jpeg",
      text: `<p>SMP Al-Fajri menggelar acara syukuran Khatam Al-Qur'an Juz 30 yang diikuti oleh 6 siswa/i (4 siswi dan 2 siswa). Kegiatan spiritual yang berlangsung khidmat ini menjadi momentum penting dalam mendorong pembentukan karakter Qur'ani dan budaya literasi Al-Qur'an di lingkungan sekolah.</p>
             <p>Pencapaian ini diraih setelah para siswa melalui serangkaian proses setoran hafalan dan bimbingan tajwid rutin yang didampingi langsung oleh guru agama dan pembina tahfidz SMP Al-Fajri.</p>`,
    },
    {
      title: "SMP Al-Fajri Meriahkan Peringatan HUT ke-81 RI",
      date: "17 Agustus 2026 | Kabupaten Bogor, Jawa Barat",
      img: "assets/img/agustus.jpeg",
      text: `<p>SMP Al-Fajri menggelar peringatan Hari Ulang Tahun (HUT) ke-81 Republik Indonesia dengan penuh khidmat dan semarak. Kegiatan diawali dengan upacara pengibaran bendera Merah Putih di halaman sekolah.</p>
             <p>Usai upacara, suasana berubah meriah dengan berbagai perlombaan antar-kelas seperti tarik tambang, balap karung, makan kerupuk, dan lomba bola mini yang mempererat kebersamaan seluruh warga sekolah.</p>`,
    },
    {
      title: "Meriahkan Hari Guru Nasional",
      date: "20 Juni 2026 | Kabupaten Bogor, Jawa Barat",
      img: "assets/img/galeri3.jpeg",
      text: `<p>— Para siswa SMP Al-Fajri menggelar perayaan meriah untuk
                  memperingati Hari Guru pada Selasa (25/11/2025) di lingkungan
                  sekolah. Kegiatan ini diselenggarakan sebagai bentuk rasa
                  terima kasih dan penghormatan atas jasa para guru dalam
                  mendidik siswa.</p>
             <p>Kegiatan berlangsung penuh kehangatan dan
                  ditutup dengan sesi foto bersama antara guru dan siswa di
                  halaman sekolah.</p>`,
    },
  ];

  // Event Klik Menu Info Dinamis
  $(document).on("click", ".open-info-modal", function (e) {
    e.preventDefault();
    const topic = $(this).data("topic");
    if (infoContent[topic]) {
      $("#modalInfoTitle").html(infoContent[topic].title);
      $("#modalInfoBody").html(infoContent[topic].body);
      $("#modalInfoDinamis").modal("show");
    }
  });

  // Event Klik Baca Selengkapnya Berita
  $(document).on("click", ".open-news-modal", function () {
    const idx = $(this).data("news");
    const item = newsDetails[idx];
    if (item) {
      $("#modalInfoTitle").text("Berita Sekolah");
      $("#modalInfoBody").html(`
        <img src="${item.img}" class="img-fluid rounded mb-3 w-100" style="max-height:320px; object-fit:cover;" alt="${item.title}">
        <h5 class="text-hijau font-weight-bold">${item.title}</h5>
        <p class="small text-muted"><i class="far fa-calendar-alt mr-1"></i> ${item.date}</p>
        <hr>
        ${item.text}
      `);
      $("#modalInfoDinamis").modal("show");
    }
  });

  // 5. Filter Kategori Berita
  $(".btn-filter").on("click", function () {
    $(".btn-filter").removeClass("active");
    $(this).addClass("active");
    const filter = $(this).data("filter");

    $(".berita-card").each(function () {
      const cat = $(this).data("category");
      if (filter === "all") {
        if (
          !$(this).hasClass("berita-extra") ||
          $("#btn-toggle-berita").data("expanded")
        ) {
          $(this).removeClass("d-none");
        }
      } else if (cat === filter) {
        $(this).removeClass("d-none");
      } else {
        $(this).addClass("d-none");
      }
    });
  });

  // 6. Toggle Lihat Berita Lainnya
  $("#btn-toggle-berita").on("click", function () {
    const expanded = $(this).data("expanded");
    if (!expanded) {
      $(".berita-extra").removeClass("d-none");
      $(this).text("Sembunyikan Berita Lama").data("expanded", true);
    } else {
      $(".berita-extra").addClass("d-none");
      $(this).text("Lihat Berita Lainnya").data("expanded", false);
    }
  });

  // 7. Fitur Pencarian Langsung (Live Search Modal)
  function jalankanPencarian() {
    const keyword = $("#input-cari").val().trim().toLowerCase();
    if (!keyword) {
      $("#input-cari").focus();
      return;
    }

    let hasilHTML = "";
    let jumlah = 0;

    // Cari di Berita
    newsDetails.forEach((n, i) => {
      if (
        n.title.toLowerCase().includes(keyword) ||
        n.text.toLowerCase().includes(keyword)
      ) {
        jumlah++;
        hasilHTML += `
          <div class="p-3 mb-2 border rounded">
            <span class="badge badge-success mb-1">Berita</span>
            <h6 class="font-weight-bold text-hijau mb-1">${n.title}</h6>
            <button type="button" class="btn btn-sm btn-utama open-news-modal" data-dismiss="modal" data-news="${i}">Buka Berita</button>
          </div>`;
      }
    });

    // Cari di Profil, Tata Tertib, Ekskul, Kalender
    Object.keys(infoContent).forEach((key) => {
      const item = infoContent[key];
      if (
        item.title.toLowerCase().includes(keyword) ||
        item.body.toLowerCase().includes(keyword)
      ) {
        jumlah++;
        hasilHTML += `
          <div class="p-3 mb-2 border rounded">
            <span class="badge badge-warning text-dark mb-1">Informasi Sekolah</span>
            <h6 class="font-weight-bold text-hijau mb-1">${item.title}</h6>
            <button type="button" class="btn btn-sm btn-utama open-info-modal" data-dismiss="modal" data-topic="${key}">Lihat Detail</button>
          </div>`;
      }
    });

    $("#modalInfoTitle").text(
      `Hasil Pencarian: "${$("#input-cari").val()}" (${jumlah} ditemukan)`,
    );
    $("#modalInfoBody").html(
      jumlah > 0
        ? hasilHTML
        : `<p class="text-center text-muted my-4">Tidak ditemukan informasi dengan kata kunci <strong>"${$("#input-cari").val()}"</strong>. Coba kata kunci lain seperti <em>PPDB, Tahfidz, Futsal, Kalender,</em> atau <em>Visi</em>.</p>`,
    );
    $("#modalInfoDinamis").modal("show");
  }

  $("#tombol-cari").on("click", jalankanPencarian);
  $("#input-cari").on("keypress", function (e) {
    if (e.which === 13) {
      e.preventDefault();
      jalankanPencarian();
    }
  });

  // 8. Checklist Kesiapan Berkas PPDB Interaktif
  $(".ppdb-check").on("change", function () {
    const total = $(".ppdb-check").length;
    const checked = $(".ppdb-check:checked").length;
    const pct = Math.round((checked / total) * 100);
    $("#ppdb-progress-bar")
      .css("width", pct + "%")
      .text(pct + "% Siap");

    if (pct === 100) {
      $("#ppdb-status-text").html(
        "<strong class='text-success'>Semua berkas siap! Silakan klik tombol 'Isi Formulir PPDB Online'.</strong>",
      );
    } else {
      $("#ppdb-status-text").text(
        `Sudah ${checked} dari ${total} dokumen siap.`,
      );
    }
  });

  // 9. Galeri Lightbox
  $(".galeri-box").on("click", function () {
    const src = $(this).data("img");
    const caption = $(this).data("caption");
    $("#lightboxImage").attr("src", src);
    $("#lightboxCaption").text(caption);
    $("#modalLightbox").modal("show");
  });

  // 10. Kirim Pesan Kontak ke WhatsApp Admin
  $("#form-kontak-wa").on("submit", function (e) {
    e.preventDefault();
    const nama = $("#wa-nama").val().trim();
    const pesan = $("#wa-pesan").val().trim();
    const text = `Assalamu'alaikum Admin SMP ALFAJRI,%0ASaya *${encodeURIComponent(nama)}*.%0A${encodeURIComponent(pesan)}`;
    window.open(`https://wa.me/6289633361992?text=${text}`, "_blank");
  });
});
