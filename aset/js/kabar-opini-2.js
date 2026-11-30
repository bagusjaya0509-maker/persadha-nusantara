// Tiga opini sikap DPD Persadha Nusantara NTB, gelombang kedua (30 Nov 2026, permintaan pemilik):
// minimal 1.000 kata, data + dasar hukum + ajaran Hindu, dan WAJIB menawarkan jalan keluar.
// Setiap angka diperiksa di halaman sumbernya. Fakta yang tidak ada sumbernya jangan ditambahkan.

const BASE = (typeof document !== 'undefined' && document.documentElement.dataset.base) || globalThis.BASE_SITUS || '/';
const media = (slug, berkas) => `${BASE}aset/img/kabar/${slug}/${berkas}`;
const s = (x) => (typeof x === 'string' ? { insert: x } : x);
const p = (...potong) => [...potong.map(s), { insert: '\n' }];
const h2 = (teks) => [{ insert: teks }, { insert: '\n', attributes: { header: 2 } }];
const li = (...potong) => [...potong.map(s), { insert: '\n', attributes: { list: 'bullet' } }];
const no = (...potong) => [...potong.map(s), { insert: '\n', attributes: { list: 'ordered' } }];
const kutip = (...potong) => [...potong.map(s), { insert: '\n', attributes: { blockquote: true } }];
const tautan = (teks, link) => ({ insert: teks, attributes: { link } });
const miring = (teks) => ({ insert: teks, attributes: { italic: true } });
const tebal = (teks) => ({ insert: teks, attributes: { bold: true } });
const jadi = (...potong) => JSON.stringify(potong.flat());
const wita = (tgl, jam) => Date.parse(`${tgl}T${jam}:00+08:00`);
const sumber = (...daftar) => [h2('Sumber'), ...daftar.map(([teks, url]) => li(tautan(teks, url)))];

const penulis = 'DPD Persadha Nusantara NTB';
const kategori = 'Opini';
const S8 = 'opini-ngaben-butuh-ruang-yang-pasti-di-kota-mataram';
const S9 = 'opini-banjar-harus-lebih-kuat-daripada-narkoba';
const S10 = 'opini-dana-punia-harus-sampai-ke-dapur-umat';
// Isi dengan slug yang fotonya sudah ada di aset/img/kabar/<slug>/ (kredit foto wajib di keteranganSampul).
const ADA_FOTO = new Set([S8, S9, S10]);
const foto = (slug, berkas) => (ADA_FOTO.has(slug) ? media(slug, berkas) : '');
const ket = (slug, teks) => (ADA_FOTO.has(slug) ? teks : '');

export const KABAR_OPINI_2 = [
  // ------------------------------------------------------------------ 8
  {
    slug: S8,
    judul: 'Ngaben Butuh Ruang yang Pasti di Kota Mataram',
    kategori, penulis,
    terbitPada: wita('2026-11-30', '19:00'),
    ringkasan: 'Penelitian di Mataram mencatat pembakaran jenazah yang ditolak dan gamelan ngaben yang diminta berhenti. Persadha Nusantara NTB menawarkan enam langkah, dari kesepakatan kota sampai ngaben massal yang terjadwal.',
    sampul: foto(S8, 'sampul.jpg'),
    sampulKecil: foto(S8, 'sampul-kecil.jpg'),
    keteranganSampul: ket(S8, 'Lembu, wadah pembakaran jenazah, dalam upacara ngaben. Foto ilustrasi, Derry Azwar Rizaldy, via Unsplash.'),
    delta: jadi(
      p('Pada Januari 2022, Jurnal Penelitian Agama Hindu memuat penelitian I Wayan Wirata, akademisi IAHN Gde Pudja Mataram, tentang pelaksanaan ngaben di Kota Mataram. Salah satu catatannya sulit dilupakan. Jenazah sudah dibawa ke kuburan untuk dibakar, lalu seorang oknum kepala sekolah menolak pembakaran itu karena dianggap mengganggu murid. Menurut peneliti, kuburan tersebut sudah ada sebelum sekolahnya berdiri.'),
      p('Penelitian yang sama mencatat tiga hambatan lain. Gamelan angklung diminta berhenti karena dianggap mengganggu salat, padahal jarak ke masjid disebut cukup jauh. Kidung dan wirama lewat pengeras suara dilarang dengan alasan serupa. Di Tanjung Karang, keluarga yang hendak menghanyutkan abu ditolak karena pantainya dipakai menaruh sampan, sehingga upacara berpindah ke Loang Baloq.'),
      p('Kami membaca penelitian itu dengan hati-hati. Metodenya kualitatif. Ia tidak menghitung berapa kali hambatan terjadi dan tidak mewakili sikap seluruh warga kota. Persoalan ini juga tidak boleh dibaca sebagai pertentangan umat Hindu dan umat Islam. Yang kami lihat adalah kekosongan aturan: ketika keluarga yang berduka berhadapan dengan tetangga yang keberatan, tidak ada kesepakatan tertulis yang bisa dipegang kedua pihak.'),

      h2('Kebutuhannya nyata dan bisa dihitung'),
      p('Data Dukcapil akhir 2024 yang dikutip Wikipedia mencatat penduduk Kota Mataram 461.936 jiwa, dan 13,66 persen di antaranya beragama Hindu. Artinya ada sekitar 63 ribu warga Hindu di ibu kota provinsi ini. Setiap keluarga di dalamnya suatu hari akan membutuhkan setra, tempat membakar jenazah, jalur arak-arakan, dan tempat menghanyutkan abu.'),
      p('Pada Desember 2022, Dinas Perumahan dan Kawasan Permukiman Kota Mataram menyebut ada 101 lokasi pemakaman. Sebanyak 83 lokasi adalah pemakaman Muslim, dan 18 lokasi sisanya dibagi untuk umat Kristiani, Hindu, dan lainnya. Kajian dinas itu memperkirakan kota akan kekurangan sekitar 33 hektare lahan pemakaman pada 2031. Dalam pemberitaan yang kami baca, kebutuhan setra tidak disebut tersendiri. Kebutuhan yang tidak dihitung hampir pasti tidak dianggarkan.'),
      p('Soal biaya juga nyata. Pada 7 Desember 2025, 45 sawa diaben bersama di Pura Dalam Karang Jangkong. Penggagasnya, seorang anggota DPRD Kota Mataram, mengatakan masih banyak umat Hindu di Lombok yang belum mampu mengabenkan keluarganya karena biaya, lalu menanggung upacara itu dengan uang pribadi. Kami menghargai kepedulian tersebut. Namun kewajiban sebesar ini tidak sepantasnya bergantung pada kemurahan hati satu orang.'),

      h2('Pemerintah sudah memulai, kini tinggal dilanjutkan'),
      p('Kami perlu jujur mencatat yang sudah baik. Pemerintah Kota Mataram membebaskan lahan 1.500 meter persegi di tepi Pantai Loang Baloq, menambah 700 meter persegi untuk parkir, dan meresmikan tempat Segara Yadnya pada 6 Maret 2024. Wali kota mengakui bahwa sebelumnya umat Hindu tidak memiliki tempat khusus untuk menghanyutkan abu.'),
      p('Pada awal 2024 juga beredar pemberitaan media lokal tentang rencana TPU Hindu di kawasan Mapak, yang sekaligus menjadi tempat pembakaran jenazah. Halaman beritanya kini tidak dapat kami buka, dan kami belum menemukan keterangan resmi tentang kelanjutannya. Kami meminta pemerintah kota menjelaskan statusnya kepada umat.'),
      p('Segara Yadnya membuktikan bahwa kebutuhan umat bisa dijawab bila pemerintah dan umat duduk bersama. Jalur arak-arakan, aturan bunyi, dan status setra yang sudah ada masih memerlukan kepastian yang sama.'),

      h2('Dasar hukumnya'),
      li('UUD 1945 Pasal 28E ayat (1), Pasal 28I ayat (1), dan Pasal 29 ayat (2): kemerdekaan beragama dan beribadat dijamin, dan hak beragama tidak dapat dikurangi dalam keadaan apa pun.'),
      li('UU Nomor 39 Tahun 1999 tentang Hak Asasi Manusia Pasal 22: setiap orang bebas beribadat menurut agamanya, dan negara menjamin kemerdekaan itu.'),
      li('PP Nomor 9 Tahun 1987 Pasal 4: setiap orang mendapat ', tebal('perlakuan yang sama'), ' untuk dimakamkan di tempat pemakaman umum, dan tempatnya dikelompokkan bagi masing-masing pemeluk agama.'),
      li('PP Nomor 9 Tahun 1987 Pasal 9: untuk pembakaran jenazah sesuai dengan agama masing-masing ', tebal('dapat dibangun krematorium yang dikelola pemerintah daerah'), '. Pengelolaannya juga dapat dilakukan badan sosial atau keagamaan berdasarkan peraturan daerah, dan lokasinya ditunjuk oleh bupati atau wali kota.'),
      li('KUHP (UU Nomor 1 Tahun 2023) Pasal 268: merintangi jalan masuk ke pemakaman, pengangkutan jenazah, atau upacara pemakaman diancam pidana denda.'),
      li('KUHP Pasal 303 ayat (3): mengganggu, merintangi, atau membubarkan upacara keagamaan dengan kekerasan atau ancaman kekerasan diancam penjara paling lama lima tahun.'),
      p('Dua pasal terakhir kami sebut agar semua pihak tahu batasnya. Keberatan yang disampaikan baik-baik oleh tetangga tidak termasuk pidana, dan kami tidak ingin urusan duka berakhir di kantor polisi. Kata "dapat" dalam PP Nomor 9 Tahun 1987 pun memberi wewenang, belum memberi kewajiban. Karena itu kami meminta wewenang tersebut dipakai.'),

      h2('Ajaran Hindu: utang yang wajib dibayar'),
      kutip(miring('Ṛṇāni trīṇy apākṛtya mano mokṣe niveśayet.'), ' Setelah melunasi tiga utang, hendaklah ia mengarahkan pikirannya kepada pembebasan. (Manawa Dharmasastra VI.35)'),
      p('Tiga utang itu adalah Tri Rna: utang kepada dewa, kepada resi, dan kepada leluhur. Ngaben adalah cara anak membayar utang kepada orang tuanya. Melalui api, unsur Panca Mahabhuta dikembalikan ke asalnya, sebagaimana Yajurweda XL.15 menyebut badan ini berakhir menjadi abu.'),
      kutip(miring('Vāyur anilam amṛtam athedaṁ bhasmāntaṁ śarīram.'), ' Napas kembali kepada yang abadi, dan badan ini berakhir menjadi abu. (Yajurweda XL.15)'),
      p('Bagi umat Hindu, menghalangi ngaben berarti menahan seorang anak menunaikan kewajiban terakhirnya. Ajaran yang sama juga menuntut kita menyesuaikan diri. Desa, kala, patra mengajarkan agar upacara memperhatikan tempat, waktu, dan keadaan. Gamelan yang dihentikan sejenak ketika azan berkumandang tidak mengurangi kesucian upacara.'),

      h2('Jalan keluar yang kami tawarkan'),
      no(tebal('Kesepakatan Pitra Yadnya tingkat kota. '), 'Wali Kota Mataram, FKUB, PHDI, MUI, dan para camat menyusun satu kesepakatan tertulis yang memuat jalur arak-arakan, jeda bunyi saat azan dan salat, batas pengeras suara, serta jam pembakaran. Kesepakatan berlaku timbal balik bagi semua upacara kematian. Kami mengusulkan naskahnya selesai sebelum Nyepi 2027.'),
      no(tebal('Pemberitahuan satu pintu. '), 'Keluarga cukup mengirim satu surat lewat kelihan banjar kepada lurah, dan lurah yang memberi tahu sekolah, pengurus masjid, dan lingkungan sekitar. Keluarga yang berduka tidak perlu berkeliling meminta persetujuan.'),
      no(tebal('Peta setra dan kepastian tanahnya. '), 'Dinas Perkim, BPN, PHDI, dan pengempon mendata letak, luas, batas, dan status setiap setra, lalu memasukkannya ke rencana tata ruang. Sekolah atau perumahan baru di sebelah setra wajib mengetahui fungsi setra itu sejak izin diterbitkan.'),
      no(tebal('Satu bale pengabuan yang dikelola umat. '), 'Pemerintah kota memastikan status rencana Mapak atau menunjuk lokasi lain, lalu menyiapkan peraturan daerahnya sesuai Pasal 9 PP Nomor 9 Tahun 1987. Pada 2025 Ditjen Bimas Hindu membantu rumah duka atau krematorium di Sorong, Palangkaraya, dan Kolaka Timur, masing-masing Rp200 juta. PHDI dan Bimas Hindu NTB dapat mengajukan Mataram untuk bantuan berikutnya.'),
      no(tebal('Ngaben massal terjadwal. '), 'Kabupaten Buleleng menyalurkan Rp516 juta sepanjang 2026 untuk 516 sawa di delapan desa adat, atau Rp1 juta tiap sawa. Pemerintah kota dapat memulai dengan jumlah lebih kecil setiap tahun, digabung dengan dana punia. Bantuan disalurkan lewat banjar dan diumumkan terbuka agar tidak menjadi alat politik.'),
      no(tebal('Penengah yang siap dipanggil. '), 'Persadha menawarkan bidang hukum dan advokasi sebagai penengah bersama FKUB ketika muncul keberatan. Upaya pertama selalu musyawarah. Jalur hukum ditempuh hanya bila ada kekerasan atau ancaman.'),

      h2('Bagian yang harus dikerjakan umat sendiri'),
      p('Hak yang kami minta datang bersama kewajiban. Banjar perlu mengatur arak-arakan agar jalan tidak tertutup terlalu lama, membersihkan setra setelah upacara, mengecilkan pengeras suara pada jam ibadah, dan mencatat setiap pelaksanaan. Catatan itu penting. Selama hambatan hanya diceritakan dari mulut ke mulut, pemerintah tidak memiliki data untuk bertindak.'),
      p('Mataram menyebut dirinya kota yang maju, religius, dan berbudaya. Ukuran religius itu terlihat pada hari seorang warga meninggal: apakah keluarganya dapat mengantarnya pulang menurut agamanya tanpa rasa takut. Kami mengajak pemerintah kota dan tokoh lintas agama duduk satu meja menyusun jawabannya. Keluarga yang mengalami hambatan dapat ', tautan('melapor lewat layanan pengaduan Persadha', `${BASE}layanan/aduan/`), '.'),
      ...sumber(
        ['I Wayan Wirata (2022), Fenomenologi Pelaksanaan Upacara Ngaben di Kota Mataram, Jurnal Penelitian Agama Hindu, hlm. 89–97', 'https://doi.org/10.37329/jpah.v0i0.1619'],
        ['ANTARA (28 Desember 2022): Kota Mataram kekurangan 33 hektare lahan pemakaman', 'https://mataram.antaranews.com/berita/246165/kota-mataram-kekurangan-33-hektare-lahan-pemakaman'],
        ['ANTARA (Maret 2024): Pemkot Mataram fasilitasi tempat buang abu jenazah umat Hindu', 'https://mataram.antaranews.com/berita/331713/pemkot-mataram-fasilitasi-tempat-buang-abu-jenazah-umat-hindu'],
        ['Jurnal Fokus (Desember 2025): Ngaben massal 45 sawa di Pura Dalam Karang Jangkong', 'https://jurnalfokus.com/2025/12/08/pererat-kebersamaan-hindu-lombok-ngaben-massal-semeton-ical-di-mataram-gratiskan-biaya-kremasi-45-jenazah/'],
        ['Headline (Oktober 2026): Bantuan Bimas Hindu, termasuk rumah duka/krematorium', 'https://www.headline.co.id/152189/bantuan-bimas-hindu-capai-rp1597-miliar-selama-asta-cita'],
        ['Kabar Nusa (2026): Pemkab Buleleng salurkan Rp516 juta untuk ngaben massal', 'https://kabarnusa.com/pemkab-buleleng-kucurkan-bantuan-rp516-juta-untuk-ngaben-massal/'],
        ['Wikipedia: Kota Mataram (data Dukcapil 31 Desember 2024)', 'https://id.wikipedia.org/wiki/Kota_Mataram'],
        ['PP Nomor 9 Tahun 1987 tentang Penyediaan dan Penggunaan Tanah untuk Keperluan Tempat Pemakaman', 'https://peraturan.go.id/files/pp9-1987.pdf'],
        ['KUHP, UU Nomor 1 Tahun 2023 Pasal 303', 'https://pasal.id/peraturan/uu/uu-no-1-tahun-2023/pasal-303'],
        ['KUHP, UU Nomor 1 Tahun 2023 Pasal 268', 'https://pasal.id/peraturan/uu/uu-no-1-tahun-2023/pasal-268'],
      ),
    ),
  },
  // ------------------------------------------------------------------ 9
  {
    slug: S9,
    judul: 'Banjar Harus Lebih Kuat daripada Narkoba',
    kategori, penulis,
    terbitPada: wita('2026-11-30', '18:00'),
    ringkasan: 'Mataram mencatat 54 kasus narkotika dalam tujuh bulan, dan kampung di Cakranegara berulang kali digerebek. Persadha Nusantara NTB menawarkan pararem banjar, pintu rehabilitasi yang aman, dan pekerjaan bagi yang pulih.',
    sampul: foto(S9, 'sampul.jpg'),
    sampulKecil: foto(S9, 'sampul-kecil.jpg'),
    keteranganSampul: ket(S9, 'Candi bentar di ujung jalan. Foto ilustrasi, Sheila C, via Unsplash.'),
    delta: jadi(
      p('Pada 10 April 2025, polisi menggerebek sebuah gang di Karang Bagu, Cakranegara, dan mengamankan 41 orang. Hasil tes urine menunjukkan 26 orang positif menggunakan sabu. Beberapa di antara mereka berstatus pelajar. Sebulan sebelumnya, BNN Provinsi NTB menangkap 14 pemuda di kampung yang sama, dan delapan orang dinyatakan positif. Pada November 2025, BNN Kota Mataram datang lagi dan mengamankan 14 orang.'),
      p('Tiga operasi dalam delapan bulan di satu kampung menunjukkan satu hal: penangkapan saja tidak memutus peredaran. Setelah petugas pulang, pembeli datang lagi.'),
      p('Cakranegara adalah salah satu pusat kehidupan umat Hindu di Lombok. Di sana banjar, pura, dan sekaa teruna hidup berdampingan dengan kampung Muslim dan warga lain. Narkoba tidak memilih agama, dan kami menolak siapa pun yang memakai data ini untuk mencap satu kampung atau satu umat. Polisi sendiri menyebut pengedar dan pembeli di Karang Bagu datang dari berbagai daerah. Kami menulis ini karena anak-anak kami tinggal di sana.'),

      h2('Angka yang tidak boleh dianggap biasa'),
      li('Polresta Mataram mengungkap 54 kasus narkotika dengan 66 tersangka pada Januari sampai Juli 2026. Satu tersangka masih anak. Barang buktinya 293,64 gram sabu, 653,40 gram ganja, dan 286 butir ekstasi.'),
      li('Polres Lombok Tengah menangani 78 kasus dengan 100 tersangka pada Januari sampai November 2026.'),
      li('Pada 25 November 2026, enam orang diamankan di Ampenan bersama lebih dari satu kilogram sabu. Kapolresta menyebut pengungkapan itu berawal dari informasi masyarakat.'),
      li('Pada Juni 2025, BNN Kota Mataram menetapkan Abian Tubuh, Karang Taliwang, dan Dasan Agung sebagai kelurahan rawan. Lebih dari 100 orang menjalani rehabilitasi sepanjang paruh pertama tahun itu, dengan usia 15 sampai 50 tahun. Kelompok terbanyak berusia SMA sampai perguruan tinggi.'),
      li('Pada Februari 2025, Kepala BNN Provinsi NTB menyebut prevalensi narkoba di NTB 1,29 persen, atau sekitar 64 ribu orang yang pernah dan masih memakai.'),
      p('Satu keterangan polisi menjelaskan mengapa barang ini begitu mudah sampai ke tangan remaja. Satu gram sabu dipecah menjadi 15 poket kecil seharga Rp100 ribu. Harga eceran itu terjangkau bahkan bagi pelajar, sedangkan pengedar menerima hingga Rp1,5 juta dari setiap gram. Kepala satuan narkoba saat itu juga menyebut adanya sikap permisif sebagian warga. Kalimat itu pahit, dan harus kita terima sebagai bahan introspeksi.'),

      h2('Mengapa penindakan saja belum cukup'),
      p('Ada tiga celah yang kami lihat. Pertama, keluarga takut melapor. Banyak orang tua mengira melaporkan anaknya yang kecanduan sama dengan menyerahkannya ke penjara. Kedua, warga tidak punya aturan bersama. Tetangga tahu ada transaksi, tetapi tidak tahu harus berbuat apa dan takut sendirian. Ketiga, orang yang selesai rehabilitasi kembali ke gang yang sama, teman yang sama, dan tanpa pekerjaan.'),
      p('Ketiga celah itu berada di wilayah yang paling dikuasai banjar: keluarga, tetangga, dan pergaulan. Polisi bekerja setelah kejahatan terjadi. Banjar dapat bekerja sebelum anak pertama kali mencoba.'),

      h2('Dasar hukum'),
      li('UU Nomor 35 Tahun 2009 tentang Narkotika Pasal 54: pecandu dan korban penyalahgunaan ', tebal('wajib menjalani rehabilitasi medis dan rehabilitasi sosial'), '.'),
      li('Pasal 55: orang tua wajib melaporkan anaknya yang kecanduan dan belum cukup umur kepada puskesmas, rumah sakit, atau lembaga rehabilitasi yang ditunjuk. Pecandu dewasa wajib melapor sendiri atau dilaporkan keluarganya.'),
      li('Pasal 128 ayat (3): pecandu dewasa yang sedang menjalani rehabilitasi medis, sampai dua kali masa perawatan di lembaga yang ditunjuk, ', tebal('tidak dituntut pidana'), '. Sebaliknya, orang tua yang sengaja tidak melapor dapat dipidana denda menurut penyesuaian dalam UU Nomor 1 Tahun 2026.'),
      li('Pasal 104 sampai 107: masyarakat berhak dan bertanggung jawab ikut mencegah, boleh melapor, berhak mendapat jawaban atas laporannya, dan berhak atas perlindungan hukum.'),
      li('Pasal 114 ayat (1) sebagaimana disesuaikan UU Nomor 1 Tahun 2026: penjual dan perantara narkotika golongan I diancam penjara seumur hidup atau paling lama 20 tahun.'),
      li('UUD 1945 Pasal 18B ayat (2): negara mengakui kesatuan masyarakat hukum adat beserta hak tradisionalnya sepanjang sesuai dengan prinsip NKRI. Semangat ini memberi ruang bagi awig-awig dan pararem.'),
      p('Hukum kita membedakan dua orang yang sering disamakan. Pengedar harus ditindak. Orang yang kecanduan harus dipulihkan. Banjar yang memahami perbedaan ini akan berani melapor.'),

      h2('Ajaran Hindu: mabuk adalah kegelapan'),
      p('Kakawin Nitisastra IV.19 menyebut tujuh hal yang membuat manusia mabuk, yang dikenal sebagai Sapta Timira. Salah satunya sura, minuman yang memabukkan. Di dalamnya ada pula yowana, masa muda. Para leluhur sudah tahu bahwa usia muda dan zat yang memabukkan adalah pertemuan yang berbahaya. Manawa Dharmasastra XI.55 bahkan menempatkan minum sura di antara dosa besar atau mahapataka.'),
      kutip(miring('Tri-vidhaṁ narakasyedaṁ dvāraṁ nāśanam ātmanaḥ, kāmaḥ krodhas tathā lobhas tasmād etat trayaṁ tyajet.'), ' Tiga pintu neraka yang menghancurkan diri adalah nafsu, amarah, dan keserakahan. Karena itu, ketiganya harus ditinggalkan. (Bhagawadgita XVI.21)'),
      p('Pemakai masuk lewat pintu nafsu, dan pengedar masuk lewat pintu keserakahan. Namun Hindu tidak menutup jalan pulang bagi orang yang jatuh. Bhagawadgita VI.5 mengajarkan agar manusia mengangkat dirinya dengan dirinya sendiri dan jangan merendahkan dirinya. Karena itu, banjar yang mengucilkan orang yang sedang pulih telah meninggalkan ajaran agamanya sendiri.'),

      h2('Jalan keluar yang kami tawarkan'),
      no(tebal('Pararem anti narkoba di setiap banjar. '), 'Bali sudah memulainya. Pada 2018, Kepala BNN meresmikan 16 desa adat sebagai desa bersih narkoba dalam acara penandatanganan pararem di Gianyar. Pada Juli 2026, BNN Provinsi Bali menyatakan beberapa desa sudah bekerja sama membuat pararem serupa. Persadha menawarkan naskah contoh yang ditinjau BNN dan PHDI. Isinya kewajiban melapor, pendampingan keluarga, larangan menyewakan rumah untuk transaksi, dan sanksi ngayah. Pararem tidak boleh memuat kekerasan, pengusiran, atau mempermalukan orang yang sakit.'),
      no(tebal('Pintu lapor yang aman. '), 'Keluarga dapat datang kepada kelihan banjar, penyuluh agama, atau layanan pengaduan Persadha. Kami membantu menghubungkan mereka dengan lembaga rehabilitasi dan menjaga kerahasiaannya. Informasi tentang pengedar diteruskan kepada polisi atau BNN tanpa membuka nama pelapor.'),
      no(tebal('Rehabilitasi yang berlanjut ke pekerjaan. '), 'Kepala BNN Provinsi NTB pada Februari 2025 menyampaikan bahwa pengguna yang pulih diarahkan ke pelatihan di Balai Latihan Kerja. Kami meminta Pemerintah Kota Mataram menyediakan kuota tetap untuk warga kelurahan rawan, dan mengajak pengusaha Hindu menerima lulusannya bekerja.'),
      no(tebal('Pasraman dan sekaa teruna yang hidup. '), 'Setiap banjar membuka kegiatan sore minimal dua kali seminggu: gamelan, olahraga, dharma gita, atau keterampilan. Anak yang punya tempat pulang setelah sekolah lebih sulit ditarik ke gang.'),
      no(tebal('Penyuluhan bergilir antarbanjar. '), 'Prajaniti Hindu Indonesia NTB dan BNN Kota Mataram sudah memberi contoh di Banjar Karang Seraya, Cakranegara Selatan. Gerakan itu perlu diperluas bersama PHDI, WHDI, Peradah, KMHDI, dan organisasi lintas agama, karena kampung tetangga kami menghadapi musuh yang sama.'),
      no(tebal('Ukuran yang diumumkan. '), 'Kami mengusulkan target satu tahun: sepuluh banjar memiliki pararem, sepuluh banjar memiliki kegiatan sore yang berjalan, dan data jumlah keluarga yang didampingi diumumkan tanpa menyebut nama. Tanpa ukuran, gerakan anti narkoba hanya menjadi spanduk.'),

      h2('Untuk pemerintah dan aparat'),
      p('Warga diminta berani melapor, maka aparat wajib menjaga kepercayaan itu. Setiap laporan harus dijawab, identitas pelapor harus dilindungi, dan bandar besar harus disentuh. Operasi yang berulang kali menjaring pembeli tanpa memutus pemasoknya akan membuat warga lelah. Bila ada oknum aparat yang melindungi peredaran, hukumannya harus lebih terbuka daripada hukuman bagi warga biasa.'),
      p('Banjar lahir agar tidak ada keluarga yang menanggung suka dan duka sendirian. Sekarang duka itu bernama sabu. Kami mengajak setiap kelihan banjar, orang tua, dan anak muda menjadikan kampungnya tempat yang sulit bagi pengedar dan ramah bagi orang yang ingin pulih. Keluarga yang membutuhkan pendampingan dapat ', tautan('menghubungi Persadha lewat layanan pengaduan', `${BASE}layanan/aduan/`), '.'),
      ...sumber(
        ['Lombok Post (12 April 2025): Karang Bagu digerebek, 41 orang diamankan, 26 positif', 'https://lombokpost.jawapos.com/hukrim/2504120028/kampung-rawan-narkoba-karang-bagu-digerebek-41-orang-diamankan-26-positif-pakai-sabu'],
        ['Suara NTB (14 April 2025): Setiap hari lebih dari 50 orang diduga terlibat transaksi narkoba di Karang Bagu', 'https://suarantb.com/2025/04/14/setiap-hari-lebih-dari-50-orang-diduga-terlibat-transaksi-narkoba-di-karang-bagu/'],
        ['detikBali (Maret 2025): 14 pemuda di Mataram ditangkap BNNP NTB, delapan positif sabu', 'https://www.detik.com/bali/hukum-dan-kriminal/d-7826276/14-pemuda-di-mataram-ditangkap-bnnp-ntb-delapan-positif-sabu'],
        ['Radar Lombok (November 2025): Geledah sarang narkoba, BNN amankan 14 pelaku', 'https://radarlombok.co.id/geledah-sarang-narkoba-bnn-amankan-14-pelaku.html'],
        ['ANTARA (2026): Polresta Mataram mengungkap 54 kasus narkotika selama tujuh bulan', 'https://mataram.antaranews.com/berita/563220/polresta-mataram-mengungkap-54-kasus-narkotika-selama-tujuh-bulan'],
        ['Inside Lombok (November 2026): 78 kasus narkoba dan 100 tersangka di Lombok Tengah', 'https://insidelombok.id/daerah/kasus-narkoba-lombok-tengah/'],
        ['Lambe Lombok (November 2026): Enam terduga diamankan di Ampenan dengan sabu lebih dari satu kilogram', 'https://www.lambenyalombok.com/2026/11/kapolresta-mataram-pimpin-penggerebekan_01266925100.html'],
        ['Suara NTB (Juni 2025): BNN tetapkan tiga kelurahan di Kota Mataram rawan narkoba', 'https://suarantb.com/2025/06/26/bnn-tetapkan-tiga-kelurahan-di-kota-mataram-rawan-narkoba/'],
        ['Koran Lombok (Februari 2025): Keterangan Kepala BNN Provinsi NTB', 'https://koranlombok.id/2025/02/23/kepala-bnn-provinsi-beberkan-lima-desa-rawan-peredaran-narkoba-di-ntb/'],
        ['Inside Lombok (2025): Prajaniti NTB sasar anak muda dalam gerakan anti narkoba', 'https://insidelombok.id/mataram/prajaniti-hindu-indonesia-ntb-sasar-anak-muda-dalam-gerakan-anti-narkoba/'],
        ['BNN RI: Bali berlakukan sanksi adat bagi penyalahguna narkoba', 'https://bnn.go.id/bali-berlakukan-sanksi-adat-bagi-penyalahguna-narkoba/'],
        ['Bali Post (Juli 2026): BNNP Bali dorong penerapan sanksi sosial', 'https://www.balipost.com/news/2026/07/25/568959/Peredaran-Narkoba-Masif,BNNP-Bali...html'],
        ['PHDI: Pinandita sepatutnya merdeka dari tujuh kemabukan (Nitisastra IV.19)', 'https://phdi.parisada.or.id/artikel.php?id=pinandita-sepatutnya-merdeka-dari-tujuh-kemabukan'],
        ['UU Nomor 35 Tahun 2009 Pasal 128', 'https://pasal.id/peraturan/uu/uu-no-35-tahun-2009/pasal-128'],
        ['UU Nomor 1 Tahun 2026 tentang Penyesuaian Pidana', 'https://www.peraturan.go.id/files/uu-no-1-tahun-2026.pdf'],
      ),
    ),
  },
  // ------------------------------------------------------------------ 10
  {
    slug: S10,
    judul: 'Dana Punia Harus Sampai ke Dapur Umat',
    kategori, penulis,
    terbitPada: wita('2026-11-30', '17:00'),
    ringkasan: 'Dana punia nasional yang terhimpun tiga tahun baru Rp5,8 miliar, sementara 628.500 warga NTB hidup di bawah garis kemiskinan. Persadha Nusantara NTB menawarkan pengelolaan terbuka dari pura sampai modal usaha umat.',
    sampul: foto(S10, 'sampul.jpg'),
    sampulKecil: foto(S10, 'sampul-kecil.jpg'),
    keteranganSampul: ket(S10, 'Uang sesari di antara sesajen dalam upacara Hindu di Bali. Foto ilustrasi, Eyestetix Studio, via Unsplash.'),
    delta: jadi(
      p('Pada Desember 2025, Badan Dharma Dana Nasional atau BDDN mengadakan evaluasi tiga tahun. Ketuanya, Tri Handoko Seto, menyampaikan angka dengan terus terang: dana punia yang terhimpun selama tiga tahun baru Rp5,8 miliar. Umat Hindu Indonesia berjumlah sekitar 4,8 juta jiwa. Bila dibagi rata, setiap orang hanya menitipkan sekitar Rp400 dalam setahun melalui lembaga itu.'),
      p('Umat Hindu tidak pelit. Setiap piodalan, dana punia mengalir. Setiap ada upacara, banjar bergotong royong. Ketua BDDN sendiri menyebut punia di Bali sangat besar, terutama untuk upacara keagamaan, dan kita di Lombok mengenal kebiasaan yang sama. Yang belum kita miliki adalah saluran yang dipercaya agar sebagian punia itu sampai ke anak yang putus sekolah, pedagang yang kehabisan modal, dan keluarga yang dapurnya tidak mengepul.'),

      h2('Kemiskinan di sekitar kita'),
      p('BPS NTB mencatat 628.500 penduduk miskin pada Maret 2026, atau 11,17 persen. Angka itu turun dari tahun sebelumnya, dan kita patut mensyukurinya. Namun di perdesaan jumlah penduduk miskin justru bertambah sekitar 820 orang dalam enam bulan. Garis kemiskinan NTB sebesar Rp606.951 per orang per bulan. Satu rumah tangga miskin rata-rata beranggotakan empat orang dan membutuhkan sekitar Rp2,44 juta sebulan hanya untuk hidup pada batas paling bawah.'),
      p('Angka yang diberitakan itu tidak dirinci menurut agama, sehingga kami tidak akan mengarang berapa umat Hindu yang miskin. Justru ketiadaan data itulah persoalan pertama. Dukcapil mencatat 133.178 jiwa umat Hindu di NTB pada 2023. Kita tahu jumlah kepalanya, tetapi belum memiliki daftar siapa yang paling membutuhkan. Tanpa daftar itu, bantuan akan jatuh kepada yang paling dikenal.'),

      h2('Mengapa punia belum mengangkat ekonomi umat'),
      p('Sumber yang kami baca menunjuk tiga sebab. Yang pertama adalah penghimpunan yang terpusat. BDDN sudah terbentuk di 19 provinsi, tetapi penerimaannya masih didominasi pusat. BDDN NTB sendiri dikenalkan kepada umat pada 2023 dengan enam pilar, termasuk ekonomi umat dan sumber daya manusia.'),
      p('Yang kedua adalah program. Ketua BDDN menyebut kontribusi untuk penguatan ekonomi umat masih sangat kecil karena belum ada program yang terstruktur. Kementerian Agama melaporkan penyaluran Rp2,73 miliar pada 2025, dengan 49 persen untuk sosial kemanusiaan dan 46 persen untuk investasi. Sosial kemanusiaan menolong orang melewati hari ini. Pemberdayaan ekonomi menolong orang agar tidak meminta lagi tahun depan. Keduanya harus berjalan.'),
      p('Yang ketiga adalah kepercayaan. Umat rela memberi bila melihat hasilnya. Buktinya ada di Lombok Barat. Pada Agustus 2026, Pura Gunung Baleku mengumumkan telah membeli tanah untuk kepentingan pura dan akses jalan dari dana punia yang dikumpulkan bertahap. Pengurusnya membentuk tim, membahasnya bersama pengamong banjar, lalu memutuskan dengan kesepakatan. Sekretaris PHDI Lombok Barat berharap pura lain menirunya. Satu pura membuktikan bahwa punia yang dicatat rapi dapat menjadi aset.'),

      h2('Dasar hukum'),
      li('UUD 1945 Pasal 34 ayat (1) dan (2): fakir miskin dan anak terlantar dipelihara oleh negara, dan negara memberdayakan masyarakat yang lemah. Gerakan punia melengkapi kewajiban itu dan tidak menggantikannya.'),
      li('PP Nomor 60 Tahun 2010 Pasal 1: sumbangan keagamaan yang sifatnya wajib bagi pemeluk agama selain Islam, yang dibayarkan kepada lembaga keagamaan yang dibentuk atau disahkan pemerintah, ', tebal('dapat dikurangkan dari penghasilan bruto'), '.'),
      li('Peraturan Dirjen Pajak Nomor PER-4/PJ/2026: lampirannya memuat Yayasan Badan Dharma Dana Nasional sebagai penerima sumbangan keagamaan wajib Hindu, berdasarkan keputusan Dirjen Bimas Hindu Nomor 113 Tahun 2023.'),
      li('UU Nomor 16 Tahun 2001 jo. UU Nomor 28 Tahun 2004 tentang Yayasan Pasal 52: ikhtisar laporan tahunan yayasan diumumkan di papan pengumuman kantornya. Yayasan yang menerima bantuan Rp500 juta atau lebih dalam satu tahun buku wajib mengumumkan ikhtisar laporan keuangannya di surat kabar dan diaudit akuntan publik.'),
      p('Banyak pegawai dan pengusaha Hindu belum tahu bahwa punia melalui lembaga resmi dapat mengurangi penghasilan kena pajak. Bagi lembaga berbentuk yayasan, keterbukaan laporan adalah perintah undang-undang, sehingga umat berhak menagihnya. Pura dan banjar yang belum berbadan hukum sepatutnya memakai ukuran yang sama.'),

      h2('Ajaran Hindu: rezeki yang dimakan sendiri adalah dosa'),
      kutip(miring('Kevalāgho bhavati kevalādī.'), ' Orang yang makan sendirian hanya memakan dosanya sendiri. (Rgweda X.117.6)'),
      p('Weda mencela orang yang menikmati rezekinya sendirian. Weda juga menunjukkan jalan yang sebaliknya:'),
      kutip(miring('Śatahasta samāhara sahasrahasta saṁ kira.'), ' Kumpulkanlah dengan seratus tangan, bagikanlah dengan seribu tangan. (Atharwaweda III.24.5)'),
      p('Manawa Dharmasastra I.86 menyatakan bahwa pada zaman Kali, dana punia adalah kebajikan yang utama. Sarasamuscaya 262 mengajarkan harta dibagi tiga: untuk dharma, untuk kama atau kebutuhan hidup, dan untuk dikembangkan kembali. Sabha Pandita Parisada kemudian menetapkan Bhisama tentang Dana Punia, dan besaran yang disalurkan lewat BDDN adalah 2,5 persen dari penghasilan.'),
      p('Ajaran itu juga mengatur cara memberi. Bhagawadgita XVII.20 menyebut pemberian yang satwika dilakukan tanpa mengharap balasan, pada tempat dan waktu yang tepat, kepada penerima yang tepat. Sarasamuscaya 271 menyebut penerima itu sang patra, orang yang sepatutnya menerima. Memilih penerima dengan data adalah pelaksanaan ajaran tersebut. Punia yang dibagikan untuk mencari suara telah kehilangan sifat satwikanya.'),

      h2('Jalan keluar yang kami tawarkan'),
      no(tebal('Satu pura, satu laporan. '), 'Setiap pura menempelkan laporan sederhana setiap bulan: saldo awal, punia masuk, pengeluaran, saldo akhir. Persadha menawarkan format satu halaman yang dapat diisi siapa saja. Kami mengusulkan lima pura percontohan di Mataram dan Lombok Barat pada tahun pertama.'),
      no(tebal('QRIS yang tercatat asalnya. '), 'Ditjen Bimas Hindu dan BDDN sudah memperkenalkan QRIS dalam kerja sama September 2025. Pura, kantor, dan banjar di NTB dapat memakainya agar punia kecil pun tercatat dan asal daerahnya jelas.'),
      no(tebal('Kembalikan punia ke NTB. '), 'BDDN merancang 90 persen dana kembali ke provinsi asal, terutama untuk ekonomi umat. Kami meminta rancangan itu segera dijalankan, dan angka yang diterima NTB diumumkan setiap tahun.'),
      no(tebal('Data keluarga penerima. '), 'Kelihan banjar, PHDI, penyuluh agama, dan Persadha menyusun daftar keluarga yang membutuhkan dengan ukuran yang sama. Daftar disimpan tertutup untuk menjaga martabat keluarga, dan hanya jumlahnya yang diumumkan.'),
      no(tebal('Modal bergulir, pelatihan, dan beasiswa. '), 'Bidang sosial ekonomi Persadha menawarkan pembagian awal yang dapat dibahas bersama: 40 persen untuk modal usaha bergulir tanpa bunga, 30 persen untuk beasiswa, 20 persen untuk darurat dan kematian, dan 10 persen untuk pengelolaan serta audit. Modal diberikan bersama pendampingan usaha dan dikembalikan agar dapat dipakai keluarga berikutnya.'),
      no(tebal('Mulai dari yang bergaji tetap. '), 'Dirjen Bimas Hindu menyatakan akan mulai serius menggarap ASN Kementerian Agama. Kami mengusulkan ASN, pegawai swasta, dan pengusaha Hindu di NTB ikut serta secara sukarela, lengkap dengan bukti setor untuk pelaporan pajak.'),

      h2('Hitungan yang masuk akal'),
      p('Berikut simulasi kami. Bila 10.000 umat Hindu di NTB menyisihkan Rp25.000 sebulan, setahun terkumpul Rp3 miliar. Jumlah itu lebih dari separuh seluruh punia nasional yang dihimpun BDDN selama tiga tahun. Dengan pembagian di atas, tersedia Rp1,2 miliar untuk modal usaha. Bila satu keluarga menerima Rp5 juta, ada 240 keluarga yang dapat memulai usaha pada tahun pertama. Ini baru simulasi, dan hasil nyatanya bergantung pada kepercayaan umat.'),
      p('Kepercayaan itu harus dibangun oleh pengurus, termasuk kami. Persadha Nusantara NTB siap membuka diri untuk diperiksa bila ikut mengelola program apa pun, dan tidak akan memungut punia atas nama lembaga lain. Pura yang indah adalah kebanggaan umat. Dapur yang mengepul dan anak yang tetap sekolah adalah yadnya yang sama mulianya. Pengurus pura yang ingin menjadi percontohan dapat ', tautan('menyampaikan minatnya lewat layanan aspirasi', `${BASE}layanan/aspirasi/`), '.'),
      ...sumber(
        ['Atnews (13 Desember 2025): Dana punia Rp5,8 miliar terkumpul, BDDN akui potensi umat Hindu belum tergarap', 'https://atnews.id/portal/news/27856'],
        ['Suara NTB (6 Agustus 2026): Kemiskinan NTB turun, 628 ribu orang masih di bawah garis miskin', 'https://suarantb.com/2026/08/06/kemiskinan-ntb-turun-628-ribu-orang-masih-hidup-di-bawah-garis-miskin/'],
        ['Inilah.com: Provinsi dengan umat Hindu terbanyak di Indonesia (data Dukcapil 2023)', 'https://www.inilah.com/provinsi-dengan-umat-hindu-terbanyak-di-indonesia'],
        ['Headline (Oktober 2026): Penyaluran dana BDDN dan bantuan Bimas Hindu', 'https://www.headline.co.id/152189/bantuan-bimas-hindu-capai-rp1597-miliar-selama-asta-cita'],
        ['Lambe Lombok (Agustus 2026): Dana punia transparan, Pura Gunung Baleku miliki aset tanah', 'https://www.lambenyalombok.com/2026/08/dana-punia-dikelola-transparan-pura.html'],
        ['Inside Lombok (2023): Sosialisasi BDDN NTB', 'https://insidelombok.id/ekonomi/sosialisasi-bddn-ntb-2023-hadir-untuk-sejahterakan-umat/'],
        ['Bimas Hindu (September 2025): Sosialisasi MoU dengan BDDN dan QRIS dana punia', 'https://bimashindu.kemenag.go.id/berita-pusat/ditjen-bimas-hindu-sosialisasikan-mou-dengan-bddn-wujudkan-tata-kelola-dana-punia-yang-transparan-akuntabel-dan-bermanfaat-bagi-umat-2eoR8'],
        ['PHDI: Merintis model dana punia (Sarasamuscaya 262)', 'https://phdi.parisada.or.id/artikel.php?id=merintis-model-dana-punia'],
        ['PHDI: Sikap santun saat berdana punia (Sarasamuscaya 271, Manawa Dharmasastra I.86)', 'https://phdi.parisada.or.id/artikel.php?id=sikap-santun-saat-berdana-punia'],
        ['Peraturan Dirjen Pajak Nomor PER-4/PJ/2026', 'https://datacenter.ortax.org/ortax/aturan/show/27019'],
        ['PP Nomor 60 Tahun 2010 Pasal 1', 'https://pasal.id/peraturan/pp/pp-no-60-tahun-2010/pasal-1'],
        ['UU Nomor 28 Tahun 2004 Pasal 52', 'https://pasal.id/peraturan/uu/uu-no-28-tahun-2004/pasal-52'],
      ),
    ),
  },
];
