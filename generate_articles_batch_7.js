const fs = require('fs');
const path = require('path');

const headerTemplate = fs.readFileSync(path.join(__dirname, 'template_header.txt'), 'utf8');
const footerTemplate = fs.readFileSync(path.join(__dirname, 'template_footer.txt'), 'utf8');

const articles = [
  {
    filename: 'cara-menentukan-populasi-dan-sampel-skripsi.html',
    title: 'Cara Menentukan Populasi dan Sampel Penelitian Skripsi (Rumus Slovin & Purposive Sampling)',
    desc: 'Panduan lengkap cara menentukan populasi dan sampel penelitian skripsi kuantitatif maupun kualitatif menggunakan Rumus Slovin, Lemeshow, dan Purposive Sampling.',
    h1: 'Panduan Lengkap Menentukan Populasi dan Sampel Skripsi (Rumus Slovin & Teknik Sampling)',
    category: 'Olah Data & Metode',
    dataCategory: 'olah-data',
    date: '9 November 2026',
    shortDate: '9 Nov 2026',
    readTime: '6 min baca',
    icon: 'fa-users-viewfinder',
    color: 'bg-emerald-50',
    badgeText: 'text-emerald-700',
    cardBadgeText: 'text-emerald-600',
    glowColor: 'bg-emerald-500',
    hoverText: 'group-hover:text-emerald-300',
    iconColor: 'text-emerald-500',
    related: [
      {
        href: 'cara-membuat-kuesioner-skripsi.html',
        cat: 'Olah Data',
        title: 'Cara Membuat Kuesioner Skripsi yang Valid dan Menarik Responden'
      },
      {
        href: 'cara-mengolah-data-spss-skripsi-kuantitatif.html',
        cat: 'Olah Data & Metode',
        title: 'Cara Mengolah Data SPSS untuk Skripsi Kuantitatif dari Nol Sampai Lulus'
      }
    ],
    body: `
                <p class="lead text-xl text-slate-600 mb-8 font-medium">
                    Salah satu pertanyaan paling mematikan saat sidang seminar proposal (Sempro) adalah: <em>"Dari mana kamu mendapatkan angka 100 responden ini? Mengapa pakai teknik Purposive Sampling, bukan Random Sampling?"</em> Jika Anda menjawab "karena mengikuti skripsi kakak tingkat", siap-siap Bab 3 Anda dicoret habis oleh dosen penguji!
                </p>

                <p class="mb-6">
                    Menentukan <strong>Populasi dan Sampel</strong> di Bab 3 Metodologi Penelitian tidak boleh dilakukan secara asal-asalan. Jumlah sampel yang terlalu sedikit dapat membuat uji statistik (seperti SPSS atau SmartPLS) gagal memenuhi asumsi normalitas, sedangkan teknik pengambilan sampel yang salah akan membuat hasil riset Anda dianggap tidak valid secara ilmiah.
                </p>
                <p class="mb-6">
                    Dalam artikel ini, kita akan membedah secara tuntas perbedaan populasi dan sampel, kapan harus menggunakan <strong>Rumus Slovin</strong> vs <strong>Rumus Hair / Lemeshow</strong>, serta cara memilih teknik <em>Probability</em> dan <em>Non-Probability Sampling</em> yang paling tepat untuk skripsi Anda.
                </p>

                <h2 class="text-2xl font-bold text-slate-900 mt-10 mb-4">1. Memahami Perbedaan Populasi dan Sampel</h2>
                <p class="mb-6">
                    Secara sederhana menurut Sugiyono, <strong>Populasi</strong> adalah seluruh wilayah generalisasi yang terdiri atas objek atau subjek yang mempunyai kualitas dan karakteristik tertentu yang ditetapkan oleh peneliti. Sedangkan <strong>Sampel</strong> adalah bagian dari jumlah dan karakteristik yang dimiliki oleh populasi tersebut.
                </p>
                <ul class="list-disc pl-6 mb-6 text-slate-700 space-y-2">
                    <li><strong>Populasi Diketahui (Finite Population):</strong> Jumlah anggotanya pasti dan ada datanya. Contoh: <em>"Seluruh mahasiswa aktif Fakultas Ekonomi Universitas X angkatan 2023 yang berjumlah 450 orang."</em></li>
                    <li><strong>Populasi Tidak Diketahui Pasti (Infinite Population):</strong> Jumlah anggotanya terlalu besar atau terus berubah sehingga tidak bisa dihitung pasti. Contoh: <em>"Seluruh konsumen yang pernah membeli kopi di Kedai X selama tahun 2026."</em></li>
                </ul>

                <h2 class="text-2xl font-bold text-slate-900 mt-10 mb-4">2. Cara Menghitung Jumlah Sampel Penelitian</h2>
                <p class="mb-6">
                    Jangan pernah menggunakan Rumus Slovin jika jumlah populasi Anda tidak diketahui secara pasti! Berikut aturan pemilihan rumus ukuran sampel yang benar:
                </p>

                <h3 class="text-xl font-bold text-slate-800 mt-6 mb-3">A. Jika Jumlah Populasi Diketahui: Gunakan Rumus Slovin</h3>
                <p class="mb-4">
                    Rumus Slovin digunakan apabila jumlah populasi ($N$) sudah jelas angkanya. Rumusnya adalah:
                </p>
                <div class="bg-slate-100 p-5 rounded-xl font-mono text-slate-800 mb-6 border-l-4 border-emerald-500">
                    n = N / (1 + N × e²)
                </div>
                <p class="mb-6">
                    <strong>Keterangan:</strong><br>
                    • <strong>n</strong> = Jumlah sampel yang dicari<br>
                    • <strong>N</strong> = Jumlah populasi<br>
                    • <strong>e</strong> = Batas toleransi kesalahan (<em>margin of error</em>), umumnya 5% (0,05) atau 10% (0,10).<br><br>
                    <em>Contoh Perhitungan:</em> Jika jumlah karyawan di PT Maju Jaya adalah 200 orang ($N = 200$) dan tingkat kesalahan yang dipilih adalah 5% ($e = 0,05$), maka:<br>
                    $n = 200 / (1 + 200 \\times (0,05)^2) = 200 / (1 + 200 \\times 0,0025) = 200 / 1,5 = 133,3$ (dibulatkan menjadi <strong>134 responden</strong>).
                </p>

                <h3 class="text-xl font-bold text-slate-800 mt-6 mb-3">B. Jika Jumlah Populasi Tidak Diketahui: Gunakan Rumus Hair et al. atau Lemeshow</h3>
                <p class="mb-6">
                    Jika Anda meneliti konsumen produk, pengunjung mall, atau pengguna aplikasi yang jumlah pastinya tidak terdata, gunakan salah satu dari dua pendekatan populer ini:
                </p>
                <ul class="list-disc pl-6 mb-6 text-slate-700 space-y-2">
                    <li><strong>Rumus Hair et al. (2019):</strong> Sangat populer untuk penelitian manajemen/pemasaran dan SEM-PLS. Ukuran sampel minimal adalah <strong>5 hingga 10 kali jumlah indikator (item pertanyaan kuesioner)</strong>. Jika kuesioner Anda memiliki 18 indikator pernyataan, maka sampel minimalnya adalah $18 \\times 5 = 90$ responden (atau $18 \\times 10 = 180$ responden).</li>
                    <li><strong>Rumus Lemeshow (1997):</strong> Menggunakan proporsi populasi maksimal ($P = 0,5$) dengan tingkat kepercayaan 95% ($Z = 1,96$). Dengan tingkat kesalahan 10%, sampel minimalnya adalah <strong>96 responden</strong> (sering dibulatkan menjadi 100 responden).</li>
                </ul>

                <h2 class="text-2xl font-bold text-slate-900 mt-10 mb-4">3. Memilih Teknik Sampling yang Tepat</h2>
                <p class="mb-6">
                    Setelah tahu berapa jumlah responden yang harus dicari, Anda wajib menjelaskan <strong>bagaimana cara memilih mereka</strong>:
                </p>
                <ol class="list-decimal pl-6 mb-6 text-slate-700 space-y-3">
                    <li><strong>Simple Random Sampling (Acak Sederhana):</strong> Digunakan jika populasi homogen dan Anda punya daftar seluruh anggota populasi (misal daftar absen siswa), lalu diundi secara acak.</li>
                    <li><strong>Purposive Sampling (Berdasarkan Kriteria):</strong> Teknik paling favorit dalam skripsi! Anda menetapkan syarat khusus bagi responden. Contoh kriteria: (1) Berdomisili di Purwakarta, (2) Pernah berbelanja minimal 2 kali di toko X dalam 3 bulan terakhir, (3) Berusia minimal 18 tahun.</li>
                    <li><strong>Sampling Jenuh (Sensus):</strong> Digunakan bila jumlah populasi relatif kecil, biasanya <strong>kurang dari 100 orang</strong> (misalnya hanya ada 45 guru di satu sekolah). Maka seluruh anggota populasi dijadikan sampel penelitian.</li>
                    <li><strong>Snowball Sampling:</strong> Cocok untuk penelitian kualitatif di mana informan sulit ditemukan, sehingga peneliti meminta rekomendasi informan berikutnya dari informan pertama.</li>
                </ol>

                <div class="bg-brand-50 rounded-2xl p-6 md:p-8 mt-10 border border-brand-100 relative overflow-hidden">
                    <div class="absolute -right-10 -top-10 text-brand-100 opacity-50 text-9xl">
                        <i class="fa-solid fa-calculator"></i>
                    </div>
                    <h3 class="text-xl font-bold text-slate-900 mb-3 relative z-10">Bingung Menentukan Rumus Sampel & Takut Diserang Saat Sempro?</h3>
                    <p class="text-slate-700 mb-5 relative z-10">
                        Salah memilih teknik sampling dan rumus sampel di Bab 3 bisa berakibat fatal: Anda disuruh mengulang penyebaran kuesioner dari awal oleh dosen penguji!
                    </p>
                    <p class="text-slate-700 mb-6 relative z-10">
                        Jangan ambil risiko! Tim konsultan statistik dan akademik <strong>Pena Elit</strong> siap membimbing Anda menyusun <strong>Bab 3 Metodologi Penelitian, Pembuatan Kuesioner, hingga Olah Data SPSS / SmartPLS / EViews</strong> sampai tuntas dan bergaransi lolos revisi dosen.
                    </p>
                    <a href="https://wa.me/6281770450775?text=Halo%20Admin%20Pena%20Elit%2C%20saya%20ingin%20konsultasi%20mengenai%20penentuan%20sampel%20Bab%203%20dan%20olah%20data%20skripsi." target="_blank" class="inline-block bg-brand-900 text-white px-6 py-3 rounded-xl font-medium shadow-md hover:bg-brand-800 transition-colors relative z-10">
                        <i class="fa-brands fa-whatsapp mr-2"></i> Konsultasi Bab 3 & Olah Data Sekarang
                    </a>
                </div>
    `
  },
  {
    filename: 'cara-membuat-daftar-tabel-dan-gambar-otomatis-word.html',
    title: 'Cara Membuat Daftar Tabel dan Daftar Gambar Otomatis di Word untuk Skripsi',
    desc: 'Tutorial praktis langkah demi langkah cara membuat Daftar Tabel, Daftar Gambar, dan Daftar Lampiran otomatis di Microsoft Word dengan fitur Insert Caption.',
    h1: 'Tutorial Praktis Membuat Daftar Tabel dan Daftar Gambar Otomatis di Microsoft Word',
    category: 'Format & Plagiasi',
    dataCategory: 'format',
    date: '9 November 2026',
    shortDate: '9 Nov 2026',
    readTime: '5 min baca',
    icon: 'fa-table-list',
    color: 'bg-blue-50',
    badgeText: 'text-blue-700',
    cardBadgeText: 'text-blue-600',
    glowColor: 'bg-blue-500',
    hoverText: 'group-hover:text-blue-300',
    iconColor: 'text-blue-500',
    related: [
      {
        href: 'cara-membuat-daftar-isi-otomatis-word.html',
        cat: 'Panduan Word',
        title: 'Cara Membuat Daftar Isi Otomatis di Word untuk Skripsi (Anti Berantakan)'
      },
      {
        href: 'cara-merapikan-format-skripsi-semalam.html',
        cat: 'Format Skripsi',
        title: 'Cara Merapikan Format Skripsi yang Berantakan Hanya dalam Semalam'
      }
    ],
    body: `
                <p class="lead text-xl text-slate-600 mb-8 font-medium">
                    Masih mengetik judul tabel dan nomor halaman satu per satu secara manual di halaman Daftar Tabel? Bayangkan jika di Bab 4 ada tambahan 2 paragraf baru, lalu posisi 35 tabel Anda bergeser halamannya semua. Anda harus mengecek dan mengubah nomor halamannya satu demi satu!
                </p>

                <p class="mb-6">
                    Selain membuang waktu berjam-jam, membuat Daftar Tabel dan Daftar Gambar secara manual sangat rawan <em>human error</em> (titik-titik tabulasi yang tidak sejajar di tepi kanan, nomor tabel terlewat, atau halaman tidak sinkron). Padahal, Microsoft Word sudah menyediakan fitur <strong>Insert Caption</strong> dan <strong>Insert Table of Figures</strong> yang bisa menyelesaikannya hanya dalam beberapa klik.
                </p>
                <p class="mb-6">
                    Berikut adalah panduan lengkap cara membuat Daftar Tabel dan Daftar Gambar otomatis di Word sesuai standar pedoman penulisan skripsi kampus di Indonesia.
                </p>

                <h2 class="text-2xl font-bold text-slate-900 mt-10 mb-4">Langkah 1: Memberi Label Otomatis dengan "Insert Caption"</h2>
                <p class="mb-6">
                    Kunci utama agar Word bisa mendeteksi tabel atau gambar Anda adalah dengan tidak mengetik judul tabel secara biasa, melainkan menggunakan menu <strong>References &gt; Insert Caption</strong>.
                </p>
                <ol class="list-decimal pl-6 mb-6 text-slate-700 space-y-2">
                    <li>Klik atau blok tabel (atau gambar) yang ada di naskah skripsi Anda.</li>
                    <li>Buka tab <strong>References</strong> di bagian atas Microsoft Word, lalu klik tombol <strong>Insert Caption</strong>.</li>
                    <li>Pada jendela yang muncul, perhatikan bagian <strong>Options &gt; Label</strong>. Jika belum ada label bahasa Indonesia seperti <em>"Tabel"</em> atau <em>"Gambar"</em>, klik tombol <strong>New Label...</strong></li>
                    <li>Ketik <strong>Tabel</strong> (untuk tabel) atau <strong>Gambar</strong> (untuk bagan/foto), lalu klik <strong>OK</strong>.</li>
                    <li>Pada kolom <strong>Caption</strong> di bagian atas, akan muncul tulisan <em>"Tabel 1"</em> secara otomatis. Tambahkan spasi atau titik, lalu ketik judul tabel Anda, misalnya: <em>"Tabel 4.1 Hasil Uji Validitas Kuesioner"</em>.</li>
                    <li>Pilih posisi (<strong>Position</strong>): Umumnya pedoman kampus mewajibkan judul tabel berada di atas tabel (<em>Above selected item</em>) dan judul gambar berada di bawah gambar (<em>Below selected item</em>). Klik <strong>OK</strong>.</li>
                </ol>

                <h2 class="text-2xl font-bold text-slate-900 mt-10 mb-4">Langkah 2: Mengatur Format Font Caption Agar Sesuai Pedoman</h2>
                <p class="mb-6">
                    Biasanya ketika pertama kali membuat <em>Caption</em>, hurufnya akan berwarna biru miring (<em>italic</em>) dengan ukuran kecil (9 pt). Jangan ubah manual satu per satu! Ubah melalui <strong>Styles</strong> agar semua tabel berikutnya otomatis rapi:
                </p>
                <ul class="list-disc pl-6 mb-6 text-slate-700 space-y-2">
                    <li>Pergi ke tab <strong>Home</strong>, lihat kotak <strong>Styles</strong> di kanan atas.</li>
                    <li>Klik kanan pada style bernama <strong>Caption</strong>, lalu pilih <strong>Modify...</strong></li>
                    <li>Atur jenis huruf menjadi <strong>Times New Roman</strong>, ukuran <strong>12 pt</strong> (atau 11 pt sesuai pedoman kampus), warna <strong>Automatic (Hitam)</strong>, hilangkan <em>Italic</em>, dan pilih rata tengah (<em>Center</em>).</li>
                    <li>Klik <strong>OK</strong>. Seketika seluruh judul tabel dan gambar di skripsi Anda akan berubah rapi secara serentak!</li>
                </ul>

                <h2 class="text-2xl font-bold text-slate-900 mt-10 mb-4">Langkah 3: Memunculkan Daftar Tabel & Gambar Otomatis</h2>
                <p class="mb-6">
                    Setelah semua tabel dan gambar di Bab 1 sampai Bab 5 diberikan <em>Insert Caption</em>, kini saatnya memanggil daftarnya secara otomatis di halaman awal skripsi:
                </p>
                <ol class="list-decimal pl-6 mb-6 text-slate-700 space-y-2">
                    <li>Arahkan kursor ke halaman kosong di bawah judul <strong>DAFTAR TABEL</strong>.</li>
                    <li>Klik tab <strong>References</strong>, lalu klik <strong>Insert Table of Figures</strong> (terletak tepat di sebelah tombol Insert Caption).</li>
                    <li>Pada bagian <strong>Caption label</strong> di kanan bawah, pilih <strong>Tabel</strong>.</li>
                    <li>Pastikan kotak <em>Show page numbers</em> dan <em>Right align page numbers</em> sudah tercentang, lalu klik <strong>OK</strong>.</li>
                    <li>Boom! Seluruh daftar tabel beserta titik-titik rapi dan nomor halamannya langsung muncul dalam 1 detik! Ulangi cara yang sama di halaman <strong>DAFTAR GAMBAR</strong> dengan memilih <em>Caption label: Gambar</em>.</li>
                </ol>

                <h2 class="text-2xl font-bold text-slate-900 mt-10 mb-4">Langkah 4: Cara Update Nomor Halaman Jika Ada Revisi</h2>
                <p class="mb-6">
                    Jika Anda menambah atau menghapus isi bab sehingga halaman bergeser, Anda cukup klik kanan pada Daftar Tabel tersebut, pilih <strong>Update Field</strong>, lalu pilih <strong>Update page numbers only</strong> (atau <em>Update entire table</em> jika ada penambahan tabel baru). Sangat praktis!
                </p>

                <div class="bg-brand-50 rounded-2xl p-6 md:p-8 mt-10 border border-brand-100 relative overflow-hidden">
                    <div class="absolute -right-10 -top-10 text-brand-100 opacity-50 text-9xl">
                        <i class="fa-solid fa-file-word"></i>
                    </div>
                    <h3 class="text-xl font-bold text-slate-900 mb-3 relative z-10">Deadline Mepet & Naskah Word Skripsi Berantakan?</h3>
                    <p class="text-slate-700 mb-5 relative z-10">
                        Tidak sempat mengatur Heading, Section Break penomoran halaman Romawi-Arab, Daftar Isi, Daftar Tabel, dan Margin yang rumit karena besok sudah harus dikumpulkan ke kampus?
                    </p>
                    <p class="text-slate-700 mb-6 relative z-10">
                        Gunakan koleksi <a href="template-skripsi.html" class="text-brand-600 font-bold hover:underline">Template Skripsi Siap Pakai</a> kami atau serahkan langsung ke <a href="jasa-format-template-skripsi.html" class="text-brand-600 font-bold hover:underline">Jasa Merapikan Format Skripsi Word Express</a> dari <strong>Pena Elit</strong>! Dalam hitungan jam, dokumen skripsi Anda dijamin rapi 100% sesuai buku pedoman kampus.
                    </p>
                    <a href="https://wa.me/6281770450775?text=Halo%20Admin%20Pena%20Elit%2C%20saya%20butuh%20bantuan%20merapikan%20format%20Word%2C%20daftar%20isi%2C%20dan%20daftar%20tabel%20skripsi%20saya." target="_blank" class="inline-block bg-brand-900 text-white px-6 py-3 rounded-xl font-medium shadow-md hover:bg-brand-800 transition-colors relative z-10">
                        <i class="fa-brands fa-whatsapp mr-2"></i> Rapikan Format Skripsi Saya Sekarang
                    </a>
                </div>
    `
  },
  {
    filename: 'cara-mencari-research-gap-skripsi.html',
    title: 'Cara Mencari Research Gap (Kesenjangan Penelitian) untuk Latar Belakang Skripsi',
    desc: 'Bingung ditanya dosen mana Research Gap skripsimu? Pelajari 4 jenis Research Gap beserta cara mencarinya dari jurnal SINTA dan Scopus agar Bab 1 cepat ACC.',
    h1: 'Cara Mudah Menemukan Research Gap Skripsi dari Jurnal agar Bab 1 Cepat ACC',
    category: 'Penulisan Skripsi',
    dataCategory: 'penulisan',
    date: '9 November 2026',
    shortDate: '9 Nov 2026',
    readTime: '6 min baca',
    icon: 'fa-magnifying-glass-chart',
    color: 'bg-purple-50',
    badgeText: 'text-purple-700',
    cardBadgeText: 'text-purple-600',
    glowColor: 'bg-purple-500',
    hoverText: 'group-hover:text-purple-300',
    iconColor: 'text-purple-500',
    related: [
      {
        href: 'cara-membuat-latar-belakang-skripsi-bab-1.html',
        cat: 'Penulisan Skripsi',
        title: 'Cara Membuat Latar Belakang Skripsi (Bab 1) dengan Pola Piramida Terbalik'
      },
      {
        href: 'alasan-judul-skripsi-sering-ditolak.html',
        cat: 'Konsultasi Skripsi',
        title: '5 Alasan Mengapa Judul Skripsi Sering Ditolak Dosen'
      }
    ],
    body: `
                <p class="lead text-xl text-slate-600 mb-8 font-medium">
                    <em>"Judul kamu ini sudah diteliti ribuan orang! Apa bedanya penelitian kamu dengan skripsi-skripsi sebelumnya? Mana Research Gap-nya?"</em> Kalimat pedas dari dosen pembimbing ini sering membuat mahasiswa semester akhir mati kutu saat bimbingan Bab 1.
                </p>

                <p class="mb-6">
                    <strong>Research Gap</strong> (Kesenjangan Penelitian) adalah celah atau masalah yang belum terjawab, belum diteliti, atau masih menunjukkan hasil yang bertentangan pada penelitian-penelitian terdahulu. Tanpa adanya <em>research gap</em> yang jelas di Latar Belakang (Bab 1), skripsi Anda akan dianggap tidak memiliki urgensi maupun kebaruan (<em>novelty</em>).
                </p>
                <p class="mb-6">
                    Kabar baiknya, mencari <em>research gap</em> sebenarnya tidak sesulit yang dibayangkan jika Anda tahu trik dan bagian mana dari jurnal yang harus dibaca. Mari kita bahas langkah-langkah praktisnya!
                </p>

                <h2 class="text-2xl font-bold text-slate-900 mt-10 mb-4">1. Mengenal 4 Jenis Research Gap yang Paling Disukai Dosen</h2>
                <p class="mb-6">
                    Untuk level skripsi S1, Anda tidak perlu menemukan teori baru sekelas pemenang Nobel. Cukup gunakan salah satu dari 4 jenis <em>gap</em> berikut di Latar Belakang Anda:
                </p>
                <ul class="list-disc pl-6 mb-6 text-slate-700 space-y-3">
                    <li><strong>Empirical / Evidence Gap (Inkonsistensi Hasil Penelitian):</strong> Ini adalah senjata paling ampuh untuk skripsi kuantitatif! Anda mencari dua atau lebih jurnal terdahulu yang meneliti variabel yang sama namun hasilnya bertolak belakang. <em>Contoh:</em> "Penelitian Andi (2024) menyatakan bahwa Influencer Marketing berpengaruh signifikan terhadap Keputusan Pembelian, sedangkan penelitian Budi (2025) justru menyimpulkan bahwa Influencer Marketing tidak berpengaruh signifikan."</li>
                    <li><strong>Population / Contextual Gap (Kesenjangan Objek atau Lokasi):</strong> Topik tersebut sudah sering diteliti di sektor perbankan atau di kota besar, tetapi belum pernah diteliti pada sektor UMKM kuliner di daerah Anda atau pada generasi demografis tertentu (misalnya Gen Alpha/Gen Z).</li>
                    <li><strong>Methodological Gap (Kesenjangan Metode):</strong> Penelitian terdahulu mayoritas hanya menggunakan regresi linier sederhana, lalu Anda menawarkan pengujian yang lebih komprehensif dengan menambahkan variabel Moderasi atau Intervening (Mediasi).</li>
                    <li><strong>Phenomenon Gap (Kesenjangan antara Teori dan Fakta Lapangan):</strong> Secara teori, jika harga turun maka penjualan naik. Namun data di Perusahaan X menunjukkan harga sudah didiskon besar-besaran tetapi penjualan tetap anjlok. Ini disebut <em>Fenomena Gap</em>.</li>
                </ul>

                <h2 class="text-2xl font-bold text-slate-900 mt-10 mb-4">2. Trik Cepat Mencari Research Gap Tanpa Membaca Seluruh Isi Jurnal</h2>
                <p class="mb-6">
                    Banyak mahasiswa stres karena merasa harus membaca 20 jurnal dari halaman pertama sampai terakhir. Padahal, Anda cukup melakukan teknik <em>skimming</em> pada <strong>dua bagian spesifik</strong> di dalam jurnal:
                </p>
                <ol class="list-decimal pl-6 mb-6 text-slate-700 space-y-2">
                    <li><strong>Bagian Abstrak &amp; Kesimpulan:</strong> Langsung lihat hasil uji hipotesisnya (apakah berpengaruh positif, negatif, atau tidak berpengaruh). Kumpulkan 3 jurnal yang bilang "berpengaruh" dan 2 jurnal yang bilang "tidak berpengaruh", lalu masukkan ke dalam tabel <em>Research Gap</em> di Bab 1.</li>
                    <li><strong>Bagian "Limitations and Future Research" (Keterbatasan dan Saran Penelitian Selanjutnya):</strong> Di halaman terakhir setiap jurnal berkualitas (terutama jurnal SINTA 1-2 atau Scopus), penulis selalu menuliskan kelemahan riset mereka dan menyarankan variabel apa yang sebaiknya diteliti oleh peneliti berikutnya. Gunakan saran tersebut sebagai dasar alasan judul skripsi Anda!</li>
                </ol>

                <h2 class="text-2xl font-bold text-slate-900 mt-10 mb-4">3. Contoh Paragraf Research Gap di Latar Belakang Bab 1</h2>
                <div class="bg-slate-100 p-6 rounded-xl text-slate-700 italic mb-6 border-l-4 border-purple-500">
                    "Selain fenomena penurunan penjualan di atas, penelitian ini juga dilatarbelakangi oleh adanya ketidakkonsistenan hasil penelitian terdahulu (research gap) terkait pengaruh Kualitas Produk terhadap Loyalitas Pelanggan. Studi yang dilakukan oleh Pratama (2024) dan Lestari (2025) membuktikan bahwa kualitas produk berpengaruh positif dan signifikan terhadap loyalitas pelanggan. Sebaliknya, temuan berbeda ditunjukkan oleh Wijaya (2025) yang menyatakan bahwa kualitas produk tidak berpengaruh signifikan terhadap loyalitas pelanggan tanpa adanya kepuasan konsumen. Adanya perbedaan hasil temuan empiris tersebut mendorong peneliti untuk menguji kembali hubungan kedua variabel dengan menambahkan Kepuasan Pelanggan sebagai variabel mediasi."
                </div>

                <div class="bg-brand-50 rounded-2xl p-6 md:p-8 mt-10 border border-brand-100 relative overflow-hidden">
                    <div class="absolute -right-10 -top-10 text-brand-100 opacity-50 text-9xl">
                        <i class="fa-solid fa-lightbulb"></i>
                    </div>
                    <h3 class="text-xl font-bold text-slate-900 mb-3 relative z-10">Kesulitan Mencari Jurnal Pendukung & Menyusun Bab 1?</h3>
                    <p class="text-slate-700 mb-5 relative z-10">
                        Mencari puluhan jurnal terbaru yang mendukung <em>research gap</em> sekaligus merangkainya menjadi Latar Belakang yang logis memang menguras waktu dan pikiran.
                    </p>
                    <p class="text-slate-700 mb-6 relative z-10">
                        Bersama <a href="jasa-skripsi-purwakarta.html" class="text-brand-600 font-bold hover:underline">Layanan Konsultasi & Bimbingan Skripsi Pena Elit</a>, tim riset kami siap membantu mencarikan referensi jurnal SINTA/Internasional terkini, merumuskan <em>research gap</em> serta <em>novelty</em> yang kuat, dan mendampingi penyusunan proposal Bab 1–3 Anda hingga ACC Seminar Proposal!
                    </p>
                    <a href="https://wa.me/6281770450775?text=Halo%20Admin%20Pena%20Elit%2C%20saya%20butuh%20bantuan%20mencari%20research%20gap%20dan%20menyusun%20Bab%201%20skripsi." target="_blank" class="inline-block bg-brand-900 text-white px-6 py-3 rounded-xl font-medium shadow-md hover:bg-brand-800 transition-colors relative z-10">
                        <i class="fa-brands fa-whatsapp mr-2"></i> Konsultasikan Judul & Bab 1 Saya
                    </a>
                </div>
    `
  },
  {
    filename: 'cara-konversi-skripsi-menjadi-jurnal-ilmiah-sinta.html',
    title: 'Cara Mengubah Skripsi Menjadi Artikel Jurnal Ilmiah Siap Publikasi SINTA',
    desc: 'Syarat yudisium wajib upload jurnal? Simak cara mengubah dan meringkas naskah skripsi 100 halaman menjadi artikel jurnal ilmiah 10 halaman siap submit OJS SINTA.',
    h1: 'Panduan Praktis Konversi Naskah Skripsi Menjadi Jurnal Ilmiah Terakreditasi SINTA',
    category: 'Publikasi Jurnal',
    dataCategory: 'jurnal',
    date: '9 November 2026',
    shortDate: '9 Nov 2026',
    readTime: '5 min baca',
    icon: 'fa-newspaper',
    color: 'bg-amber-50',
    badgeText: 'text-amber-700',
    cardBadgeText: 'text-amber-600',
    glowColor: 'bg-amber-500',
    hoverText: 'group-hover:text-amber-300',
    iconColor: 'text-amber-500',
    related: [
      {
        href: 'panduan-publikasi-jurnal-sinta.html',
        cat: 'Publikasi Jurnal',
        title: 'Panduan Lengkap Publikasi Jurnal Sinta untuk Mahasiswa Akhir'
      },
      {
        href: 'beda-jurnal-sinta-1-hingga-6.html',
        cat: 'Publikasi Jurnal',
        title: 'Perbedaan Jurnal SINTA 1, 2, 3, 4, 5, dan 6 yang Wajib Mahasiswa Tahu'
      }
    ],
    body: `
                <p class="lead text-xl text-slate-600 mb-8 font-medium">
                    Sudah selesai sidang skripsi, tetapi ijazah tertahan karena kampus mewajibkan syarat yudisium berupa bukti <em>Letter of Acceptance</em> (LoA) atau publikasi artikel ilmiah di jurnal nasional/SINTA? Masalahnya, bagaimana cara memadatkan skripsi yang tebalnya 80–120 halaman menjadi naskah jurnal yang hanya 8–12 halaman?
                </p>

                <p class="mb-6">
                    Kesalahan terbesar mahasiswa saat melakukan konversi skripsi ke jurnal adalah melakukan <em>copy-paste</em> mentah-mentah dari Bab 1 sampai Bab 5. Akibatnya, naskah jurnal ditolak (<em>desk evaluation rejected</em>) oleh editor karena formatnya masih seperti laporan skripsi, terlalu bertele-tele, dan skor plagiasi Turnitin-nya melambung tinggi karena terdeteksi <em>self-plagiarism</em> dengan repository kampus.
                </p>
                <p class="mb-6">
                    Agar artikel jurnal Anda langsung diterima oleh reviewer OJS (<em>Open Journal Systems</em>), ikuti rumus konversi struktur <strong>IMRaD</strong> berikut ini!
                </p>

                <h2 class="text-2xl font-bold text-slate-900 mt-10 mb-4">1. Gunakan Struktur Baku Jurnal: IMRaD</h2>
                <p class="mb-6">
                    Berbeda dengan skripsi yang dibagi menjadi 5 Bab, hampir seluruh jurnal ilmiah nasional (SINTA) maupun internasional menggunakan struktur <strong>IMRaD</strong> dengan proporsi halaman yang ketat:
                </p>
                <ul class="list-disc pl-6 mb-6 text-slate-700 space-y-2">
                    <li><strong>Introduction / Pendahuluan (15–20% dari total naskah):</strong> Gabungan padat dari Latar Belakang, Research Gap, dan Tujuan Penelitian. Tidak perlu sub-bab "Rumusan Masalah" atau "Manfaat Penelitian" berupa poin-poin seperti di skripsi!</li>
                    <li><strong>Literature Review / Tinjauan Pustaka (10–15%):</strong> Beberapa jurnal menggabungkannya langsung ke dalam Pendahuluan. Cukup ambil intisari teori utama dan pengembangan hipotesis, buang definisi-definisi dasar yang terlalu panjang.</li>
                    <li><strong>Method / Metode Penelitian (15%):</strong> Jelaskan secara ringkas pendekatan riset, jumlah sampel, sumber data, dan teknik analisis. Jangan masukkan rumus-rumus dasar (seperti rumus rata-rata atau rumus uji t) yang sudah umum diketahui!</li>
                    <li><strong>Results and Discussion / Hasil dan Pembahasan (45–50%):</strong> Ini adalah jantung dari jurnal ilmiah! Porsi terbesar harus ada di sini. Tampilkan tabel ringkasan hasil uji yang sudah disederhanakan (bukan <em>screenshot</em> mentah dari aplikasi SPSS) beserta analisis mendalam mengapa hipotesis diterima atau ditolak.</li>
                    <li><strong>Conclusion / Kesimpulan (5%):</strong> Cukup 1–2 paragraf singkat yang menjawab tujuan riset dan memberikan implikasi praktis.</li>
                </ul>

                <h2 class="text-2xl font-bold text-slate-900 mt-10 mb-4">2. Modifikasi Judul dan Parafrase Total (Hindari Self-Plagiarism)</h2>
                <p class="mb-6">
                    Jika skripsi Anda diunggah ke <em>repository</em> perpustakaan kampus, mesin Turnitin akan membaca naskah skripsi Anda di internet. Jika naskah jurnal Anda kalimatnya sama persis dengan skripsi, skor kemiripan Turnitin bisa mencapai 70–90%!
                </p>
                <p class="mb-6">
                    <strong>Solusinya:</strong> Ubah sedikit redaksi judul artikel jurnal Anda agar lebih padat dan menarik (tidak harus 100% sama kata per kata dengan judul skripsi, selama substansi variabelnya sama), dan tulis ulang (parafrase) setiap paragraf menggunakan kalimat baru yang lebih ringkas dan akademis.
                </p>

                <h2 class="text-2xl font-bold text-slate-900 mt-10 mb-4">3. Sesuaikan dengan "Author Guidelines" dan Template Jurnal Tujuan</h2>
                <p class="mb-6">
                    Setiap pengelola jurnal memiliki aturan main yang berbeda. Ada yang menggunakan format dua kolom, satu kolom, sitasi gaya <em>APA 7th Edition</em>, atau <em>IEEE</em>. Unduh file <strong>Journal Template (.docx)</strong> di website OJS jurnal tujuan Anda, lalu pindahkan naskah Anda ke dalam template tersebut sebelum melakukan <em>submission</em>.
                </p>

                <h2 class="text-2xl font-bold text-slate-900 mt-10 mb-4">4. Perkaya Referensi dengan Jurnal 5 Tahun Terakhir</h2>
                <p class="mb-6">
                    Editor jurnal SINTA sangat alergi dengan daftar pustaka yang mayoritas berisi buku cetak tua tahun 1990-an atau 2000-an. Pastikan minimal <strong>80% referensi di daftar pustaka artikel Anda berasal dari jurnal ilmiah bereputasi</strong> terbitan 5 tahun terakhir, dan gunakan aplikasi <em>Reference Manager</em> seperti Mendeley atau Zotero.
                </p>

                <div class="bg-brand-50 rounded-2xl p-6 md:p-8 mt-10 border border-brand-100 relative overflow-hidden">
                    <div class="absolute -right-10 -top-10 text-brand-100 opacity-50 text-9xl">
                        <i class="fa-solid fa-award"></i>
                    </div>
                    <h3 class="text-xl font-bold text-slate-900 mb-3 relative z-10">Butuh LoA Cepat untuk Syarat Sidang atau Yudisium Wisuda?</h3>
                    <p class="text-slate-700 mb-5 relative z-10">
                        Mengonversi skripsi menjadi jurnal, menyesuaikan template OJS, menurunkan skor Turnitin di bawah 20%, hingga menunggu proses <em>review</em> yang berbulan-bulan seringkali membuat mahasiswa terancam gagal wisuda tepat waktu.
                    </p>
                    <p class="text-slate-700 mb-6 relative z-10">
                        Percayakan pada <a href="jasa-publikasi-jurnal-sinta.html" class="text-brand-600 font-bold hover:underline">Layanan Konversi & Pendampingan Publikasi Jurnal SINTA</a> di <strong>Pena Elit</strong>! Kami bantu mulai dari ekstraksi skripsi ke format jurnal, parafrase bebas plagiasi, hingga pendampingan <em>fast-track</em> terbit LoA resmi di Jurnal Nasional Ber-ISSN maupun Terakreditasi SINTA 3, 4, 5, dan 6.
                    </p>
                    <a href="https://wa.me/6281770450775?text=Halo%20Admin%20Pena%20Elit%2C%20saya%20ingin%20konsultasi%20konversi%20skripsi%20ke%20jurnal%20dan%20publikasi%20jurnal%20SINTA." target="_blank" class="inline-block bg-brand-900 text-white px-6 py-3 rounded-xl font-medium shadow-md hover:bg-brand-800 transition-colors relative z-10">
                        <i class="fa-brands fa-whatsapp mr-2"></i> Konsultasi Publikasi Jurnal & LoA Cepat
                    </a>
                </div>
    `
  }
];

// 1. Generate each article HTML file
articles.forEach(article => {
  let head = headerTemplate.replace(/<title>[\s\S]*?<\/title>/, '<title>' + article.title + ' - Pena Elit Akademika</title>');
  head = head.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + article.desc + '">');
  head = head.replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + article.title + ' - Pena Elit Akademika">');
  head = head.replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + article.desc + '">');
  head = head.replace(/<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="https://penaelit.com/' + article.filename + '">');
  head = head.replace(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="https://penaelit.com/' + article.filename + '">');

  const htmlContent = head + `
    <section class="pt-28 pb-10 lg:pt-36 lg:pb-16 bg-white">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <!-- Breadcrumbs -->
            <nav class="text-sm text-slate-500 mb-8 font-medium">
                <a href="index.html" class="hover:text-brand-600 transition-colors">Beranda</a> 
                <span class="mx-2"><i class="fa-solid fa-chevron-right text-xs"></i></span> 
                <a href="blog.html" class="hover:text-brand-600 transition-colors">Blog</a>
                <span class="mx-2"><i class="fa-solid fa-chevron-right text-xs"></i></span>
                <span class="text-slate-800">` + article.title + `</span>
            </nav>

            <!-- Article Header -->
            <div class="mb-10 text-center">
                <span class="inline-block ` + article.color + ` ` + article.badgeText + ` text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">` + article.category + `</span>
                <h1 class="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
                    ` + article.h1 + `
                </h1>
                <div class="flex items-center justify-center text-sm text-slate-500 space-x-4">
                    <span class="flex items-center"><i class="fa-solid fa-calendar mr-2"></i> ` + article.date + `</span>
                    <span class="flex items-center"><i class="fa-solid fa-user-pen mr-2"></i> Tim Pena Elit</span>
                </div>
            </div>

            <!-- Hero Image -->
            <div class="rounded-3xl overflow-hidden shadow-xl mb-12 h-64 md:h-96 ` + article.color + ` flex items-center justify-center border border-slate-100">
                <i class="fa-solid ` + article.icon + ` text-9xl ` + article.iconColor + `"></i>
            </div>

            <!-- Article Content -->
            <article class="prose prose-lg md:prose-xl prose-slate max-w-none text-slate-700">
` + article.body + `
            
                <!-- Artikel Terkait -->
                <div class="mt-12 mb-8 border-t border-slate-100 pt-10">
                    <h3 class="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3"><i class="fa-solid fa-book-open text-brand-600"></i> Baca Juga Artikel Terkait:</h3>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <a href="` + article.related[0].href + `" class="group block border border-slate-200 rounded-2xl p-5 hover:border-brand-500 hover:shadow-lg transition-all bg-white">
                            <span class="text-xs font-bold text-brand-600 uppercase tracking-wider mb-2 block">` + article.related[0].cat + `</span>
                            <h4 class="text-lg font-bold text-slate-900 group-hover:text-brand-600 transition-colors mb-2 line-clamp-2">` + article.related[0].title + `</h4>
                            <p class="text-sm text-slate-500">Baca artikel <i class="fa-solid fa-arrow-right ml-1"></i></p>
                        </a>
                        <a href="` + article.related[1].href + `" class="group block border border-slate-200 rounded-2xl p-5 hover:border-brand-500 hover:shadow-lg transition-all bg-white">
                            <span class="text-xs font-bold text-brand-600 uppercase tracking-wider mb-2 block">` + article.related[1].cat + `</span>
                            <h4 class="text-lg font-bold text-slate-900 group-hover:text-brand-600 transition-colors mb-2 line-clamp-2">` + article.related[1].title + `</h4>
                            <p class="text-sm text-slate-500">Baca artikel <i class="fa-solid fa-arrow-right ml-1"></i></p>
                        </a>
                    </div>
                </div>
            </article>
        </div>
    </section>
` + footerTemplate;

  fs.writeFileSync(path.join(__dirname, article.filename), htmlContent, 'utf8');
  console.log('Generated:', article.filename);
});

// 2. Update blog.html with the 4 new cards
const blogPath = path.join(__dirname, 'blog.html');
let blogContent = fs.readFileSync(blogPath, 'utf8');

if (!blogContent.includes('cara-menentukan-populasi-dan-sampel-skripsi.html')) {
  const newCards = `\n                    <!-- New Articles Batch 7 -->\n` + articles.map(a => `                    <article class="blog-item bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 overflow-hidden flex-col group transform hover:-translate-y-1" data-category="${a.dataCategory}">
                        <a href="${a.filename}" class="block h-full flex flex-col">
                            <div class="h-48 bg-gradient-to-br from-slate-800 to-slate-900 relative overflow-hidden flex items-center justify-center">
                                <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] opacity-20"></div>
                                <div class="absolute -top-10 -left-10 w-32 h-32 ${a.glowColor} rounded-full mix-blend-screen filter blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                                <i class="fa-solid ${a.icon} text-white text-5xl group-hover:scale-110 ${a.hoverText} transition-transform duration-500 z-10"></i>
                            </div>
                            <div class="p-6 flex flex-col flex-grow">
                                <span class="text-xs font-bold ${a.cardBadgeText} uppercase tracking-wider mb-2">${a.category}</span>
                                <h2 class="text-xl font-bold text-slate-800 mb-3 group-hover:text-brand-600 transition-colors leading-snug">${a.title}</h2>
                                <p class="text-slate-600 mb-4 flex-grow text-sm leading-relaxed line-clamp-3">
                                    ${a.desc}
                                </p>
                                <div class="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 text-xs text-slate-500 font-medium">
                                    <span><i class="fa-regular fa-calendar mr-1"></i> ${a.shortDate}</span>
                                    <span><i class="fa-regular fa-clock mr-1"></i> ${a.readTime}</span>
                                </div>
                            </div>
                        </a>
                    </article>`).join('\n\n') + `\n`;

  blogContent = blogContent.replace(
    '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="blogGrid">',
    '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="blogGrid">' + newCards
  );
  fs.writeFileSync(blogPath, blogContent, 'utf8');
  console.log('Updated blog.html with 4 new articles.');
}

// 3. Update sitemap.xml with the 4 new URLs
const sitemapPath = path.join(__dirname, 'sitemap.xml');
let sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
let sitemapAdditions = '';
articles.forEach(a => {
  const loc = `https://penaelit.com/${a.filename}`;
  if (!sitemapContent.includes(loc)) {
    sitemapAdditions += `   <url>\r\n      <loc>${loc}</loc>\r\n      <lastmod>2026-11-09</lastmod>\r\n      <changefreq>monthly</changefreq>\r\n      <priority>0.7</priority>\r\n   </url>\r\n`;
  }
});
if (sitemapAdditions) {
  sitemapContent = sitemapContent.replace('</urlset>', sitemapAdditions + '</urlset>');
  fs.writeFileSync(sitemapPath, sitemapContent, 'utf8');
  console.log('Updated sitemap.xml with 4 new URLs.');
}
