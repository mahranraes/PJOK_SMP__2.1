/* PJOK Guru SMP – Bank Skenario Pembelajaran & Prompt Visual (oleh MHRN_KI) */
(function(){
const G=(a,i)=>a[((i%a.length)+a.length)%a.length];
const hs=s=>{let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))>>>0;return h};
const sp=a=>a.map(x=>{const p=x.split('|');return[p[0],p[1]||'']});
/* ---------- PAKET MATERI ---------- */
const P={};
P.bolabesar={mode:'fisik',alat:'bola sesuai cabang (ukuran dan tekanan disesuaikan), cone atau penanda, rompi tim, peluit, papan skor sederhana',area:'lapangan atau halaman rata, bebas benda tajam, jarak aman antarkelompok',
kunci:['posisi siap dan mata tertuju pada bola','kontak bola yang tepat dan terkendali','bergerak ke ruang kosong dan berkomunikasi','kembali ke posisi setelah beraksi'],
galat:['mengejar bola bergerombol tanpa posisi','kontak bola terlalu keras sehingga sulit dikendalikan','tidak berkomunikasi dengan teman'],
warm:['jogging mengelilingi cone sambil membawa bola, ganti arah atas isyarat','lari zig-zag antar cone dengan variasi langkah (samping, silang, mundur)','berpasangan saling mengoper bola pelan sambil bergerak','permainan "bola panas": bola dioper cepat dalam lingkaran, maksimal 2 detik di tangan'],
games:sp(['Rondo 3 lawan 1|tiga murid menjaga bola dari satu penghalang; ganti penghalang bila bola direbut','Mini game 4 lawan 4 dengan dua sasaran kecil|setiap anggota tim harus menyentuh bola sebelum mencetak poin','Bola penjuru|dua tim, poin bila bola diterima rekan di zona sasaran','Permainan syarat khusus|poin ganda bila poin dicetak setelah minimal tiga operan']),
stasiun:sp(['Penguasaan bola|mengendalikan bola melewati cone selama 30 detik','Operan berpasangan|operan jarak 4–6 m ke sasaran zona','Sasaran akurasi|mengarahkan bola ke sasaran bertingkat','Permainan mini|2 lawan 2 dengan satu syarat khusus']),
level:['Level 1: mengendalikan bola sendiri selama 20 detik','Level 2: operan berpasangan 8 kali beruntun','Level 3: operan sambil bergerak dengan satu penghalang pasif','Level 4: menyelesaikan serangan sederhana dalam permainan kecil'],
proyek:['Rancang satu permainan kecil baru yang bisa dimainkan semua murid','Susun kartu latihan tiga langkah untuk teman yang belum lancar','Rancang modifikasi aturan agar murid dengan kemampuan berbeda tetap terlibat'],
aman:'periksa area, jaga jarak antarkelompok, hindari bola keras ke wajah, berhenti saat peluit berbunyi',
vis:['siswa SMP bermain bola bersama di lapangan sekolah, saling mengoper dengan semangat','lapangan mini dengan dua tim dan zona sasaran','urutan: mengendalikan bola, mengoper, bergerak ke ruang kosong, menyelesaikan serangan'],
en:['junior high school students playing a ball game together on a school field, passing the ball with enthusiasm','a small training field with two teams and target zones','sequence: controlling the ball, passing, moving into open space, finishing the attack']};
P.bolakecil={mode:'fisik',alat:'bola kecil/lunak, raket atau pemukul, jaring atau tali pembatas, cone, papan skor',area:'lapangan datar atau halaman sekolah, area dibagi petak, jarak aman antarpasangan',
kunci:['posisi siap dan pandangan ke bola','ayunan atau lemparan yang terkendali','koordinasi mata-tangan dan langkah kaki','menempatkan bola ke ruang kosong'],
galat:['ayunan terlalu besar sehingga kehilangan kendali','kaki diam saat menerima bola','pandangan lepas dari bola'],
warm:['memantulkan bola kecil di raket atau telapak sambil berjalan','lari lateral dan langkah geser mengikuti garis','berpasangan melempar-menangkap bola kecil dengan satu tangan','tangkap bola pantulan dinding'],
games:sp(['Bola di atas jaring|dua tim saling mengirim bola melewati tali, poin bila jatuh di petak lawan','Reli kerja sama|berpasangan menjaga bola tetap hidup sebanyak mungkin, rekor kelas dicatat','Tembak sasaran|mengarahkan bola ke sasaran ember atau lingkaran','Raja lapangan|pemenang bertahan, penantang bergiliran']),
stasiun:sp(['Kontrol bola|menjaga bola tetap pada raket/tangan selama 30 detik','Reli berpasangan|saling mengirim bola 10 kali beruntun','Akurasi sasaran|mengarahkan bola ke petak sasaran','Footwork|langkah geser dan kembali ke posisi tengah']),
level:['Level 1: menjaga bola 10 kali tanpa jatuh','Level 2: reli berpasangan 10 kali','Level 3: reli sambil mengarahkan bola ke sisi kanan/kiri','Level 4: permainan satu lawan satu dengan skor sederhana'],
proyek:['Rancang permainan kecil bola ringan untuk ruang sempit','Susun kartu tantangan akurasi dengan tiga tingkat kesulitan','Rancang aturan agar pemain pemula tetap bisa meraih poin'],
aman:'beri jarak ayunan antarpasangan, gunakan bola lunak bila perlu, tidak mengayun saat teman berada di dekat',
vis:['siswa SMP bermain bola kecil dengan raket di halaman sekolah yang cerah','petak lapangan kecil dengan tali pembatas dan dua pasangan pemain','urutan: posisi siap, ayunan, kontak bola, kembali ke posisi tengah'],
en:['junior high school students playing a small-ball racket game in a bright schoolyard','small court divided by a rope with two pairs of players','sequence: ready position, swing, ball contact, recovery to center']};
P.tradisional={mode:'fisik',alat:'tali, bola karet lunak, kapur atau selang penanda, batok/kayu aman, peluit',area:'halaman datar, garis permainan digambar dengan kapur, bebas kerikil tajam',
kunci:['memahami aturan dan menyepakatinya','kelincahan dan kerja sama tim','kejujuran dan sportivitas','menjaga keselamatan teman'],
galat:['aturan tidak disepakati sehingga terjadi perdebatan','bermain terlalu kasar','sebagian murid tidak mendapat giliran'],
warm:['berlari kecil dan berhenti seperti patung atas isyarat','lompat tali ringan secara bergantian','menirukan gerak hewan yang diminta guru','tepuk dan hitung langkah berirama'],
games:sp(['Gobak sodor (galah asin)|satu tim menjaga garis, tim lain mencoba melewati semua garis','Bentengan|dua tim merebut benteng lawan dengan menyentuh tanpa kekerasan','Engklek|melompat petak mengikuti pola dan menjaga keseimbangan','Lompat tali berkelompok|bergilir melompat dengan irama dan hitungan']),
stasiun:sp(['Petak keseimbangan|melompat satu kaki pada petak berpola','Kelincahan garis|bergerak menyamping menjaga garis','Strategi tim|merancang cara melewati penjaga','Kerja sama kelompok|menyusun urutan giliran yang adil']),
level:['Level 1: memahami aturan dan menjelaskannya kepada teman','Level 2: bermain dengan aturan dasar','Level 3: bermain dengan satu aturan tambahan dari kelompok','Level 4: memimpin satu putaran permainan sebagai wasit'],
proyek:['Dokumentasikan satu permainan daerah: aturan, alat, dan nilai yang dipelajari','Modifikasi aturan agar permainan lebih inklusif','Wawancarai orang tua atau kakek-nenek tentang permainan masa kecil'],
aman:'cek halaman dari benda tajam, hindari dorongan, sepakati batas area dan tanda berhenti',
vis:['anak-anak SMP memainkan permainan tradisional Indonesia dengan ceria di halaman sekolah','denah garis permainan tradisional dengan dua tim','urutan: menyepakati aturan, bermain, bergantian peran, refleksi'],
en:['junior high school students playing a traditional Indonesian game happily in a schoolyard','top-down plan of a traditional game court with two teams','sequence: agreeing rules, playing, rotating roles, reflection']};
P.atletik={mode:'fisik',alat:'cone, pita/stopwatch, tongkat estafet atau pengganti, bak lompat bila ada, bola lempar lunak, meteran',area:'lintasan atau halaman rata, area lompat berpasir atau matras, jarak lempar yang jelas',
kunci:['posisi tubuh tegak dan stabil','ayunan lengan dan kaki yang berirama','tolakan atau dorongan yang kuat','pendaratan atau penyelesaian yang terkendali'],
galat:['badan condong ke belakang saat lari','tolakan tidak memakai kaki yang kuat','pendaratan kaku sehingga tidak stabil'],
warm:['jogging dan skipping ringan di lintasan','lari dengan lutut tinggi dan tumit ke bokong','lompatan kecil berirama dan mobilitas pergelangan kaki','akselerasi bertahap 10–20 m'],
games:sp(['Lari estafet kelompok|tim menyelesaikan putaran dengan oper tongkat yang rapi','Lomba lari bayangan|berpasangan, yang di belakang mengikuti irama yang di depan','Lompatan target|melompat melewati penanda dengan jarak bertingkat','Lempar akurat|melempar bola lunak ke zona sasaran']),
stasiun:sp(['Start dan akselerasi|start rendah/tinggi lalu lari 15 m','Irama lari|lari melewati penanda berjarak tetap','Tolakan dan lompat|lompat dari batas tolakan ke area mendarat','Lempar sasaran|melempar dengan teknik yang benar ke zona']),
level:['Level 1: menjelaskan tiga kunci gerak','Level 2: melakukan gerak dengan irama tetap','Level 3: meningkatkan kecepatan atau jarak tanpa kehilangan teknik','Level 4: menganalisis gerak teman dan memberi saran perbaikan'],
proyek:['Rancang sirkuit atletik mini untuk sekolah','Buat kartu analisis lari yang bisa dipakai teman','Rancang turnamen atletik kelas dengan aturan yang adil'],
aman:'periksa permukaan, beri jarak antar pelari, area lempar bebas orang, pemanasan lengkap sebelum lari cepat',
vis:['siswa SMP berlatih lari dan lompat di lintasan sekolah, suasana pagi yang cerah','lintasan lari 4 jalur dengan cone dan area lompat','urutan: posisi start, akselerasi, lari tegak, finis'],
en:['junior high school students practicing running and jumping on a school track on a bright morning','four-lane track with cones and a jump pit','sequence: start position, acceleration, upright running, finish']};
P.senam={mode:'fisik',alat:'matras, bangku rendah, balok/garis lantai, musik sederhana, pita atau selendang',area:'ruang berlantai rata dengan matras, permukaan tidak licin, jarak aman antarmurid',
kunci:['tubuh kencang dan seimbang','gerak halus dan terkontrol','hitungan dan irama yang konsisten','pendaratan atau penutup gerak yang rapi'],
galat:['tubuh lemas saat menahan sikap','gerak terburu-buru tanpa kontrol','lupa urutan rangkaian'],
warm:['mobilitas sendi dari kepala sampai pergelangan kaki','gerak lokomotor berirama mengikuti hitungan','keseimbangan satu kaki berpasangan','peregangan dinamis di atas matras'],
games:sp(['Patung keseimbangan|menahan sikap tertentu 5 detik saat musik berhenti','Cerminkan gerak|berpasangan, satu memimpin, satu menirukan','Rangkaian kartu|menyusun 4 kartu gerak menjadi rangkaian','Tampil bergilir|setiap kelompok menampilkan rangkaian dan menerima apresiasi']),
stasiun:sp(['Keseimbangan|menahan sikap di garis atau bangku rendah','Guling dan lenting dasar|gerak lantai sesuai kesiapan dengan matras','Irama dan hitungan|merangkai gerak dengan hitungan 8','Rancang rangkaian|menyusun urutan gerak kelompok']),
level:['Level 1: menahan satu sikap seimbang selama 5 detik','Level 2: menyusun dua gerak menjadi rangkaian','Level 3: rangkaian empat gerak dengan transisi halus','Level 4: rangkaian kelompok dengan formasi dan irama'],
proyek:['Susun koreografi kelompok dengan tema lokal','Buat kartu penilaian gerak untuk teman','Rancang pementasan kelas sederhana'],
aman:'matras ditata rata, tidak ada gerak berisiko tinggi tanpa pendampingan, murid memilih tingkat tantangan sesuai kesiapan',
vis:['siswa SMP berlatih senam lantai dan gerak berirama di aula sekolah dengan matras','tata letak matras dan stasiun senam di aula','urutan: sikap awal, gerak utama, transisi, sikap akhir'],
en:['junior high school students practicing floor gymnastics and rhythmic movement in a school hall with mats','layout of mats and gymnastic stations in a hall','sequence: starting pose, main movement, transition, ending pose']};
P.beladiri={mode:'fisik',alat:'matras, pelindung sesuai kebutuhan, cone, musik pengiring, kartu kriteria',area:'ruang berlantai rata dengan matras, area latihan berpasangan terpisah, tanpa benda keras',
kunci:['kuda-kuda dan keseimbangan','kontrol diri dan hormat kepada lawan','gerak halus tanpa kontak keras','kembali ke sikap siap'],
galat:['kuda-kuda terlalu sempit sehingga goyah','gerak dipaksakan tanpa kontrol','mengabaikan aba-aba berhenti'],
warm:['mobilitas sendi dan peregangan dinamis','kuda-kuda berpindah arah mengikuti isyarat','gerak dasar langkah segitiga','keseimbangan satu kaki'],
games:sp(['Cermin gerak|berpasangan menirukan sikap pasang dengan kontrol','Tantangan keseimbangan|menjaga sikap saat teman memberi gangguan ringan tanpa dorongan keras','Rangkaian jurus dasar|menyusun urutan gerak dasar kelompok','Sapa dan hormat|latihan etika salam dan sikap sebelum dan sesudah latihan']),
stasiun:sp(['Kuda-kuda|berpindah posisi dengan keseimbangan','Langkah dan pola|latihan pola langkah dasar','Tangkis dan elak tanpa kontak|latihan gerak defensif dengan jarak aman','Rangkaian gerak|menggabungkan gerak dasar menjadi rangkaian']),
level:['Level 1: kuda-kuda stabil selama 10 detik','Level 2: langkah dan pola dasar dengan benar','Level 3: rangkaian gerak dengan kontrol','Level 4: memimpin latihan kelompok kecil dan menjelaskan etika'],
proyek:['Susun panduan etika dan keselamatan latihan bela diri kelas','Rancang rangkaian gerak dasar kelompok','Buat kartu pengamatan gerak untuk teman'],
aman:'tanpa kontak keras, pasangan seimbang ukuran tubuhnya, ada aba-aba berhenti yang dipatuhi, gunakan matras',
vis:['siswa SMP berlatih gerak dasar bela diri dengan kontrol di ruang latihan bermatras','tata letak area latihan berpasangan dengan jarak aman','urutan: sikap siap, kuda-kuda, gerak dasar, kembali ke sikap siap'],
en:['junior high school students practicing controlled basic martial arts movements in a mat room','layout of pair practice areas with safe distance','sequence: ready stance, base stance, basic movement, return to ready stance']};
P.kebugaran={mode:'fisik',alat:'cone, stopwatch atau jam tangan, tali, kartu program, lembar pemantauan',area:'lapangan atau halaman dengan zona istirahat dan air minum',
kunci:['pemanasan sebelum aktivitas berat','intensitas sesuai kemampuan (bisa bicara pendek)','teknik yang benar dibanding jumlah','pemulihan dan hidrasi'],
galat:['langsung berlari cepat tanpa pemanasan','menahan napas saat latihan kekuatan','membandingkan diri dengan teman, bukan dengan target pribadi'],
warm:['jogging ringan lalu skipping dan mobilitas sendi','lari lateral dan jalan jongkok','peregangan dinamis dari atas ke bawah','sirkuit gerak ringan 1 menit'],
games:sp(['Sirkuit tim|setiap tim menyelesaikan pos latihan lalu menggabungkan skor usaha','Tantangan 1 menit|melakukan gerakan sebanyak mungkin dengan teknik benar','Lari bergantian|tim bergantian lari sesuai interval yang disepakati','Bingo kebugaran|kartu bingo berisi gerakan, murid mencoret yang berhasil']),
stasiun:sp(['Daya tahan|jalan/lari ringan 3 menit dengan menghitung napas','Kekuatan|squat badan, push-up lutut/dinding, plank','Kelentukan|peregangan statis 20 detik tiap otot besar','Kelincahan|lari zig-zag dan langkah geser']),
level:['Level 1: menyelesaikan sirkuit dengan teknik benar','Level 2: menambah repetisi atau waktu 10 persen','Level 3: memilih target pribadi dan mencatatnya','Level 4: menyusun program dua minggu dengan prinsip FITT'],
proyek:['Susun program kebugaran pribadi mingguan','Buat poster prinsip FITT untuk sekolah','Rancang kampanye aktivitas fisik di kelas'],
aman:'pemanasan wajib, air minum tersedia, murid boleh berhenti bila pusing atau nyeri, tidak ada kompetisi yang memaksa',
vis:['siswa SMP melakukan sirkuit kebugaran di lapangan sekolah, tampak ceria dan berkeringat sehat','tata letak pos sirkuit kebugaran berbentuk lingkaran','urutan: pemanasan, pos latihan, pemulihan, peregangan'],
en:['junior high school students doing a fitness circuit on a school field, cheerful and healthily sweaty','layout of a circular fitness circuit with stations','sequence: warm up, station exercises, recovery, stretching']};
P.kesehatan={mode:'kajian',alat:'lembar kerja, kertas plano, spidol, kartu kasus, proyektor atau poster bila ada',area:'ruang kelas, taman sekolah, atau lapangan teduh',
kunci:['mengenali kebiasaan sehat dan risikonya','mencari sumber informasi tepercaya','membuat keputusan sehat yang realistis','merencanakan dan mengevaluasi kebiasaan'],
galat:['mengandalkan mitos atau informasi yang belum diperiksa','membuat target yang terlalu berat','tidak mengaitkan kebiasaan dengan kondisi diri sendiri'],
warm:['berdiri jika setuju: "tidur cukup membantu konsentrasi" lalu berdiskusi singkat','peta kebiasaan: tempel stiker pada garis jarang–sering untuk aktivitas fisik harian','mitos atau fakta kilat tentang kesehatan','dua menit gerak ringan sambil memperhatikan napas'],
games:sp(['Kuis tim mitos dan fakta|tim menjawab dengan kartu dan memberi alasan','Studi kasus tokoh|kelompok menganalisis kebiasaan seorang tokoh dan memberi saran','Bermain peran|memeragakan pilihan sehat saat ditawari kebiasaan kurang sehat','Audit kebiasaan 3 hari|mencatat tidur, air, dan aktivitas lalu mengevaluasi']),
stasiun:sp(['Pos tidur|baca informasi singkat dan catat kebutuhan tidur usia remaja','Pos hidrasi|hitung kebutuhan cairan dan tanda cukup minum','Pos aktivitas fisik|bandingkan aktivitas ringan, sedang, berat','Pos layar dan istirahat|susun aturan layar yang seimbang']),
level:['Level 1: menyebut tiga kebiasaan sehat dan alasannya','Level 2: menilai satu informasi kesehatan dari sumber tepercaya','Level 3: menyusun rencana kebiasaan 7 hari','Level 4: mengevaluasi rencana dan menyampaikan hasil ke kelas'],
proyek:['Poster kampanye kebiasaan sehat untuk sekolah','Rencana kebiasaan sehat tujuh hari beserta evaluasinya','Wawancara keluarga tentang kebiasaan aktif di rumah'],
aman:'tidak membandingkan tubuh atau berat badan murid, hindari label buruk, jaga privasi data kesehatan pribadi',
vis:['siswa SMP berdiskusi kelompok tentang kebiasaan sehat di kelas dengan poster warna-warni','infografis kebiasaan sehat harian: tidur, minum air, bergerak','urutan: mengamati kebiasaan, menganalisis, merencanakan, mengevaluasi'],
en:['junior high school students discussing healthy habits in a classroom with colorful posters','infographic of daily healthy habits: sleep, water, movement','sequence: observe habits, analyze, plan, evaluate']};
P.gizi={mode:'kajian',alat:'kartu makanan, contoh kemasan/label, piring gizi seimbang, lembar kerja, spidol',area:'ruang kelas atau kantin sekolah',
kunci:['membaca label dan porsi','menyusun piring gizi seimbang','mengenali gula, garam, dan lemak tersembunyi','menghubungkan asupan dengan aktivitas'],
galat:['hanya melihat harga dan rasa, bukan kandungan','mengabaikan porsi dan kebutuhan cairan','menganggap makanan sehat harus mahal'],
warm:['tebak isi piring: guru menyebut lauk, murid menyebut zat gizi utamanya','tebak jumlah gula dalam satu kemasan minuman','sortir cepat: makanan sehari-hari ke kelompok zat gizi','jalan cepat 1 menit lalu menyebut makanan yang memberi energi'],
games:sp(['Piringku seimbang|kelompok menyusun kartu makanan menjadi satu piring seimbang','Detektif label|membaca label kemasan dan mencari kandungan gula, garam, lemak','Studi kasus kantin|menganalisis jajanan dan menyarankan pilihan lebih baik','Menu sehari hemat|merancang menu sehari sesuai aktivitas dan anggaran']),
stasiun:sp(['Pos zat gizi|mencocokkan makanan dengan fungsi zat gizi','Pos label pangan|membaca informasi nilai gizi per sajian','Pos porsi|menaksir porsi dengan ukuran tangan','Pos cairan|menghitung kebutuhan air dan membandingkan minuman']),
level:['Level 1: mengelompokkan makanan sesuai zat gizi','Level 2: membaca satu label dan menyebut tiga informasinya','Level 3: menyusun satu menu seimbang','Level 4: mengevaluasi menu teman dan memberi saran'],
proyek:['Menu sehari seimbang dengan bahan lokal','Poster pilihan jajanan sehat untuk kantin','Perbandingan label dua produk dan simpulan pilihan terbaik'],
aman:'hati-hati alergi makanan, tidak menyuruh murid mencoba makanan, jangan menyoroti bentuk tubuh atau berat badan',
vis:['siswa SMP menyusun piring gizi seimbang dari kartu makanan di meja kelas','infografis piring gizi seimbang dengan buah, sayur, lauk, dan karbohidrat','urutan: membaca label, membandingkan, memilih, menyusun menu'],
en:['junior high school students arranging a balanced plate from food cards on a classroom table','infographic of a balanced plate with fruit, vegetables, protein and carbohydrates','sequence: read the label, compare, choose, plan a menu']};
P.p3k={mode:'kajian',alat:'kotak P3K contoh (kasa, perban, plester, kain segitiga), boneka atau bantal latihan, kartu skenario, daftar nomor darurat',area:'ruang kelas atau aula dengan area praktik terpisah',
kunci:['pastikan aman dahulu (diri, korban, lingkungan)','periksa respons dan minta bantuan','lakukan pertolongan pertama sederhana sesuai kewenangan','pantau dan serahkan kepada petugas atau guru'],
galat:['langsung menolong tanpa memeriksa keamanan','memberi obat atau tindakan di luar kewenangan','panik dan tidak memanggil bantuan'],
warm:['tebak isi kotak P3K dari deskripsi','cerita singkat insiden ringan di sekolah lalu menebak langkah pertama','simulasi cepat: sebutkan tiga hal yang diperiksa sebelum menolong','daftar nomor darurat: tebak siapa yang dihubungi untuk situasi tertentu'],
games:sp(['Kartu skenario|kelompok memilih langkah yang tepat untuk kasus tertentu','Estafet pertolongan|tiap anggota melakukan satu langkah secara berurutan','Bermain peran penolong–korban–pengamat|bergantian peran dengan kartu kriteria','Simulasi menghubungi bantuan|melatih kalimat singkat dan jelas saat menelepon']),
stasiun:sp(['Pos luka ringan|membersihkan dan menutup luka lecet pada boneka atau model','Pos keseleo (RICE)|praktik istirahat, kompres dingin, balut ringan, tinggikan','Pos mimisan dan pingsan ringan|langkah aman dan kapan memanggil bantuan','Pos respons darurat|menghubungi bantuan dan pengenalan RJP pada boneka']),
level:['Level 1: menyebut urutan langkah aman','Level 2: mempraktikkan satu pertolongan ringan dengan benar','Level 3: menyelesaikan satu skenario lengkap bersama tim','Level 4: memimpin simulasi dan memberi umpan balik pada teman'],
proyek:['Poster langkah P3K untuk kelas','Peta lokasi kotak P3K dan nomor darurat sekolah','Rancang simulasi singkat untuk kelas lain'],
aman:'hanya pengenalan dan simulasi pada boneka atau model, tidak memberi obat, tidak menekan dada teman, tidak menggantikan pelatihan resmi',
vis:['siswa SMP berlatih pertolongan pertama pada luka ringan menggunakan perlengkapan P3K di ruang kelas','tata letak pos praktik P3K dengan boneka latihan','urutan: pastikan aman, periksa, minta bantuan, tolong sesuai kewenangan'],
en:['junior high school students practicing first aid for minor wounds with a first aid kit in a classroom','layout of first aid practice stations with training mannequins','sequence: ensure safety, check responsiveness, call for help, give first aid within scope']};
P.luar={mode:'fisik',alat:'peta sederhana, kompas atau penanda arah, tali, botol minum, topi, kartu pos',area:'lingkungan sekolah atau taman yang aman dan diawasi, batas area jelas',
kunci:['perencanaan rute dan perlengkapan','membaca peta dan penanda sederhana','kerja sama dan keselamatan kelompok','menjaga lingkungan'],
galat:['berpisah dari kelompok','membuang sampah sembarangan','mengabaikan cuaca dan kebutuhan minum'],
warm:['jalan cepat mengelilingi area batas','mobilitas sendi dan peregangan dinamis','permainan pengamatan: temukan lima hal alami di sekitar','pembagian peran kelompok dan cek perlengkapan'],
games:sp(['Orientasi pos|kelompok mencari pos berdasarkan petunjuk peta sederhana','Jelajah teka-teki|kartu petunjuk mengarah ke pos berikutnya','Estafet perlengkapan|menyiapkan dan memeriksa perlengkapan dalam waktu tertentu','Misi peduli lingkungan|mengumpulkan sampah dan memilahnya aman']),
stasiun:sp(['Pos peta|menandai lokasi pada peta sederhana','Pos arah|menentukan arah dengan penanda','Pos keselamatan|menyebut risiko dan cara menanganinya','Pos lingkungan|mengidentifikasi tindakan ramah lingkungan']),
level:['Level 1: menyebut perlengkapan dan peran kelompok','Level 2: membaca peta dan menemukan satu pos','Level 3: menyelesaikan rute dengan kerja sama','Level 4: merancang rute dan peta risiko untuk kelompok lain'],
proyek:['Rancang kegiatan jelajah sekolah dengan peta risiko','Susun daftar perlengkapan dan aturan kelompok','Rancang aksi bersih lingkungan'],
aman:'selalu dalam kelompok, guru memantau, perhatikan cuaca, batas area jelas, air dan topi tersedia, kegiatan air hanya bila sarana dan pengawasan memadai',
vis:['siswa SMP menjelajah taman sekolah membawa peta sederhana dalam kelompok kecil','peta sederhana lingkungan sekolah dengan pos dan rute','urutan: merencanakan rute, membaca peta, menjelajah, merefleksikan'],
en:['junior high school students exploring a school garden with a simple map in small groups','simple school map with checkpoints and a route','sequence: plan the route, read the map, explore, reflect']};
P.inklusi={mode:'fisik',alat:'cone, bola lunak, tali, peluit, kartu aturan, papan skor',area:'lapangan atau aula, ruang dapat dibagi menjadi beberapa zona',
kunci:['aturan yang disepakati dan adil','peran yang bisa dimainkan semua murid','sportivitas dan menghormati keputusan','mengevaluasi dan merevisi aturan'],
galat:['aturan hanya menguntungkan murid mahir','mengabaikan teman dengan kemampuan berbeda','berselisih saat kalah'],
warm:['permainan kecil dengan aturan sederhana yang diubah tiap putaran','jogging dengan tugas kerja sama kelompok','permainan tangkap ekor dengan aturan ramah semua','peregangan dinamis memimpin bergantian'],
games:sp(['Permainan yang diubah aturan|satu aturan diubah tiap ronde dan dampaknya didiskusikan','Zona kemampuan|murid memilih zona bermain yang sesuai tantangan','Peran wasit dan pencatat|bergantian memimpin pertandingan mini','Turnamen persahabatan|poin diberikan juga untuk sportivitas dan kerja sama']),
stasiun:sp(['Pos modifikasi alat|bandingkan bola lunak, bola kecil, balon','Pos modifikasi ruang|ubah ukuran dan zona lapangan','Pos modifikasi aturan|ubah syarat poin dan giliran','Pos wasit|latihan isyarat dan keputusan yang adil']),
level:['Level 1: menjelaskan satu aturan dan alasannya','Level 2: mengusulkan satu modifikasi aturan','Level 3: menguji modifikasi dalam permainan','Level 4: merevisi aturan berdasarkan umpan balik teman'],
proyek:['Rancang aturan permainan inklusif yang bisa dimainkan satu kelas','Susun kode etik sportivitas kelas','Rancang pedoman wasit murid'],
aman:'hormati keputusan wasit, jangan mengejek, pastikan semua murid mendapat peran, hentikan permainan bila kasar',
vis:['siswa SMP dengan kemampuan beragam bermain bersama permainan modifikasi di lapangan sekolah','denah lapangan dengan zona kemampuan berbeda','urutan: menyepakati aturan, bermain, mengevaluasi, merevisi'],
en:['junior high school students of diverse abilities playing a modified game together on a school field','floor plan with zones for different ability levels','sequence: agree on rules, play, evaluate, revise']};
/* paket khusus cabang */
const S=[
[/sepak bola|futsal/i,{kunci:['posisi tubuh seimbang dan mata pada bola','kontak kaki bagian dalam untuk mengoper','menggiring dengan sentuhan ringan','bergerak ke ruang kosong setelah mengoper'],galat:['mengoper terlalu keras','menggiring sambil menunduk terus','berdiri menunggu setelah mengoper'],
games:sp(['Rondo 4 lawan 2|empat murid mengoper, dua penghalang berusaha merebut','Gawang kecil 3 lawan 3|dua gawang kerucut, semua anggota harus menyentuh bola sebelum mencetak','Gol ke zona|poin saat bola dihentikan di zona akhir','Operan sambil bergerak|dua tim saling mengoper di ruang terbatas dengan hitungan']),
stasiun:sp(['Menggiring slalom|menggiring melewati cone 30 detik','Operan berpasangan|operan jarak 5 m ke gawang kecil','Menghentikan bola|menerima operan dan menguasai dengan satu sentuhan','Tendangan sasaran|menembak ke sasaran bertingkat']),
vis:['siswa SMP bermain sepak bola mini di lapangan sekolah saling mengoper dengan semangat','lapangan mini 3 lawan 3 dengan gawang cone','urutan: menghentikan bola, menggiring, mengoper, bergerak ke ruang kosong'],en:['junior high school students playing mini football passing the ball on a school field','mini pitch 3 v 3 with cone goals','sequence: control the ball, dribble, pass, move into space']}],
[/bola voli|voli/i,{kunci:['posisi siap dengan lutut ditekuk','kontak bola pada lengan bawah atau ujung jari','arah bola mengikuti dorongan kaki dan badan','bergerak ke bawah bola'],galat:['lengan terlalu mengayun','kaki diam saat bola datang','bola dipukul bukan didorong'],
games:sp(['Bola lempar-tangkap di atas tali|dua tim melempar, menangkap, lalu mengirim bola melewati tali','Voli mini 3 lawan 3|lapangan kecil, tiga sentuhan wajib','Reli kooperatif|kelompok menjaga bola hidup sebanyak mungkin','Servis sasaran|servis bawah ke zona dengan poin bertingkat']),
stasiun:sp(['Passing bawah berpasangan|saling mengoper bola jarak 3 m','Passing atas ke dinding|memantulkan bola ke dinding dengan jari','Servis bawah|servis ke zona sasaran','Mini game 2 lawan 2|permainan di lapangan kecil']),
alat:'bola voli ringan/bola karet, tali atau net rendah, cone, papan skor',
vis:['siswa SMP berlatih bola voli di lapangan sekolah dengan net rendah','lapangan voli mini 3 lawan 3 dengan zona servis','urutan: posisi siap, bergerak ke bawah bola, kontak bola, tindak lanjut'],en:['junior high school students practicing volleyball with a low net','mini volleyball court 3 v 3 with serving zone','sequence: ready position, move under the ball, ball contact, follow through']}],
[/basket/i,{kunci:['posisi siap tegap dan seimbang','menggiring dengan ujung jari dan pandangan ke depan','mengoper dengan dorongan dua tangan','melindungi bola dan bergerak ke ruang kosong'],galat:['menggiring dengan telapak tangan datar','menunduk melihat bola','mengoper tanpa langkah dan dorongan tubuh'],
games:sp(['Gerombolan bola|tim saling mengoper tanpa jatuh dalam lingkaran','3 lawan 3 setengah lapangan|poin bila bola masuk atau diterima di zona','Giring dan kembalikan|menggiring melewati cone lalu mengoper ke rekan','Tembak bertingkat|menembak dari zona 1–3 dengan poin bertingkat']),
stasiun:sp(['Menggiring slalom|menggiring melewati cone dengan dua tangan bergantian','Operan dada dan pantul|operan berpasangan','Menembak dekat ring|menembak dari jarak dekat','Permainan mini|2 lawan 2 di setengah lapangan']),
vis:['siswa SMP berlatih bola basket di lapangan sekolah, menggiring dan mengoper','setengah lapangan basket dengan zona tembak dan posisi pemain','urutan: posisi siap, menggiring, mengoper, menembak'],en:['junior high school students practicing basketball dribbling and passing on a school court','half basketball court with shooting zones and player positions','sequence: ready stance, dribble, pass, shoot']}],
[/bulu tangkis/i,{kunci:['pegangan raket santai (seperti berjabat tangan)','posisi siap dan langkah geser','ayunan dari bahu dengan sentakan pergelangan','kembali ke posisi tengah'],galat:['pegangan terlalu kaku','mengayun dengan seluruh tubuh tanpa langkah','tidak kembali ke tengah'],
games:sp(['Reli bola santai|berpasangan menjaga kok tetap hidup','Permainan satu sisi|poin untuk kok yang mendarat di zona sasaran','Rotasi lapangan|bermain 2 lawan 2 dengan rotasi tiap poin','Servis ke zona|servis ke sasaran bertingkat']),
stasiun:sp(['Pegangan dan kontrol|memantulkan kok di raket','Servis pendek|servis ke zona tertentu','Pukulan lob/depan|saling mengirim dari jarak jauh','Footwork|langkah geser ke empat titik']),alat:'raket, kok atau bola ringan, tali pembatas, cone, papan skor',
vis:['siswa SMP berlatih bulu tangkis di halaman atau aula sekolah','lapangan bulu tangkis dengan zona servis dan sasaran','urutan: posisi siap, ayunan, kontak kok, kembali ke tengah'],en:['junior high school students practicing badminton in a school hall','badminton court with service and target zones','sequence: ready position, swing, shuttle contact, recover to center']}],
[/tenis meja/i,{kunci:['posisi siap dekat meja dengan lutut ditekuk','pegangan raket stabil','ayunan pendek ke depan dan kembali','mengawasi bola dan lantunan'],galat:['ayunan terlalu panjang','berdiri jauh dari meja','mengabaikan pantulan bola'],
games:sp(['Reli kooperatif|berpasangan menjaga bola tetap hidup','Target pada meja|bola diarahkan ke sasaran kecil di sisi lawan','Ganda bergilir|bermain ganda dengan giliran memukul bergantian','Servis akurat|servis ke zona berpoin']),
stasiun:sp(['Kontrol bola|memantulkan bola di raket 30 kali','Drive forehand|reli pelan forehand','Backhand dasar|reli pelan backhand','Servis dasar|servis ke dua zona']),alat:'raket, bola tenis meja, meja atau papan pengganti, net, papan skor',
vis:['siswa SMP bermain tenis meja di aula sekolah dengan gembira','meja tenis meja dengan zona sasaran dan dua pemain','urutan: posisi siap, ayunan, kontak bola, kembali siap'],en:['junior high school students playing table tennis in a school hall','table tennis table with target zones and two players','sequence: ready position, swing, ball contact, return to ready']}],
[/kasti/i,{kunci:['melambungkan bola ke arah pemukul dengan tenang','memukul dengan ayunan terkendali ke ruang kosong','berlari antartiang dengan keputusan cepat','menangkap dan melempar bola ke teman yang siap'],galat:['memukul tanpa melihat bola','berlari tanpa memeriksa posisi penjaga','melempar terlalu keras ke arah wajah'],
warm:['jogging dengan menghindari "pembakar" bayangan','lempar-tangkap bola lunak berpasangan sambil bergerak mundur','lari antar dua tiang dengan isyarat berhenti dan mulai','mobilitas bahu dan pergelangan tangan'],
games:sp(['Kasti mini 5 lawan 5|dua tiang dan rumah, bola lunak, aturan pukul dan lari yang disederhanakan','Pukul dan lari bergilir|pemukul memukul lalu berlari ke tiang, penjaga mengembalikan bola ke pelambung','Penjaga sasaran|penjaga melempar bola lunak ke zona sasaran ember sebelum pemukul tiba','Kasti pola kerja sama|poin tambahan bila bola dioper minimal dua penjaga sebelum mengenai pelari']),
stasiun:sp(['Lempar-tangkap|berpasangan jarak 5–8 m dengan bola lunak','Memukul bola lambung|memukul bola yang dilambung rekan ke area sasaran','Lari antar tiang|berlari ke tiang dan kembali dengan hitungan waktu','Menjaga dan melempar|menangkap bola menggelinding lalu melempar ke rekan']),
level:['Level 1: lempar-tangkap 10 kali beruntun','Level 2: memukul bola lambung ke area sasaran','Level 3: memukul lalu berlari ke tiang pertama dengan keputusan tepat','Level 4: bermain kasti mini dengan peran lengkap dan strategi sederhana'],
proyek:['Rancang aturan kasti inklusif untuk satu kelas','Buat denah lapangan kasti sekolah dengan jarak aman','Susun kartu strategi penjaga dan pemukul'],
alat:'bola kasti atau bola karet/spons lunak, pemukul kayu ringan atau pengganti, 2 tiang atau cone, penanda rumah, rompi tim, peluit',
area:'lapangan terbuka datar, tiang 1 dan tiang 2 berjarak aman, zona bebas di belakang pemukul',
aman:'gunakan bola lunak, sasaran "membakar" hanya badan di bawah bahu dan dengan lemparan pelan, pemukul tidak melepas pemukul, penjaga mengawasi arah bola',
vis:['siswa SMP bermain kasti di lapangan sekolah: pemukul memukul bola, penjaga bersiap menangkap','denah lapangan kasti dengan rumah pemukul, dua tiang, pelambung, dan penjaga','urutan: pelambung melambung bola, pemukul memukul, berlari ke tiang, penjaga menangkap dan melempar'],en:['junior high school students playing kasti (Indonesian bat-and-ball game): batter hitting, fielders ready to catch','field plan of kasti with home base, two poles, feeder and fielders','sequence: feeder lobs the ball, batter hits, runs to the pole, fielders catch and throw']}]
];
const GRP=(nm,grp)=>{const t=(nm+' '+grp).toLowerCase();
 if(/p3k|pertolongan|keselamatan|cedera|rjp|luka|darurat|napza/.test(t)&&!/permainan|bola/.test(t))return 'p3k';
 if(/gizi|label|menu|makan|nutrisi|pangan/.test(t))return 'gizi';
 if(/kesehatan|tidur|hidrasi|sedenter|mental|kebiasaan|reproduksi|kebersihan/.test(t))return 'kesehatan';
 if(/bela diri|gulat|silat/.test(t))return 'beladiri';
 if(/kebugaran|fitt/.test(t))return 'kebugaran';
 if(/atletik|lari|lompat|lempar|estafet|jalan cepat/.test(t))return 'atletik';
 if(/senam|irama|koreografi|aerobik|lantai/.test(t))return 'senam';
 if(/tradisional|lokal|daerah|gobak|banjar/.test(t))return 'tradisional';
 if(/luar ruang|orientasi|jelajah|renang|air|outdoor|rekreasi|kemah|pramuka/.test(t))return 'luar';
 if(/inklusi|fair play|wasit|perwasitan|modifikasi|strategi|turnamen|adaptif/.test(t))return 'inklusi';
 if(/kecil|raket|bulu|tenis|kasti|softball|rounders|bola ringan/.test(t))return 'bolakecil';
 return 'bolabesar'};
function packFor(nm,grp){const id=GRP(nm,grp);let p=Object.assign({},P[id]);for(const[re,o]of S)if(re.test(nm)){p=Object.assign(p,o)}
 if(/kasti/i.test(nm)){p.mode='fisik'}return p}
/* ---------- POOL VARIASI ---------- */
const BUKA=n=>[
['Mengajukan pertanyaan pemantik: apa yang kamu ketahui tentang '+n+' dan apa yang membuatnya menarik atau sulit?','Menjawab secara berpasangan lalu berbagi satu jawaban kepada kelas.'],
['Tebak gerak: guru atau murid contoh memeragakan satu gerakan '+n+' tanpa suara, kelas menebak namanya.','Menebak, lalu mencoba menirukan gerakan tersebut secara singkat.'],
['Menceritakan situasi pendek (1 menit) yang berkaitan dengan '+n+' dan menanyakan keputusan apa yang akan diambil murid.','Menanggapi cerita dan menyampaikan keputusan beserta alasannya.'],
['Memberi tantangan 1 menit: murid mencoba '+n+' dengan caranya sendiri tanpa petunjuk, lalu membandingkan hasilnya.','Mencoba sendiri, lalu menyebut satu hal yang berhasil dan satu yang sulit.'],
['Kuis kilat tiga pernyataan benar–salah tentang '+n+' dengan jawaban berdiri/duduk.','Menjawab dengan berdiri atau duduk dan menjelaskan alasan singkat.'],
['Menampilkan gambar atau poster tentang '+n+' dan meminta murid menyebut tiga hal yang diamati.','Mengamati, menyebut tiga hal, dan menghubungkannya dengan pengalaman sendiri.'],
['Meminta murid memilih kartu emoji yang menggambarkan perasaannya terhadap '+n+' dan menjelaskan secara singkat.','Memilih kartu emoji dan berbagi alasan kepada teman sebelah.'],
['Diskusi pasangan 1 menit: satu hal yang sudah diketahui dan satu hal yang ingin diketahui tentang '+n+'.','Berdiskusi berpasangan dan mencatat dua kalimat singkat.']];
const REFL=[
['Lampu lalu lintas: merah = masih sulit, kuning = hampir bisa, hijau = sudah bisa.','Mengangkat kartu atau jari sesuai perasaan paham dan menyebut satu alasan.'],
['Refleksi 3-2-1: tiga hal yang dipelajari, dua hal yang menarik, satu pertanyaan.','Menuliskan atau menyampaikan refleksi 3-2-1.'],
['Exit ticket: satu kalimat tentang hal terpenting hari ini dan satu rencana perbaikan.','Menulis exit ticket dan menyerahkannya sebelum keluar.'],
['Bintang dan harapan: satu hal yang sudah bagus dan satu harapan untuk pertemuan berikutnya.','Menyampaikan bintang dan harapan kepada teman kelompok.'],
['Skala jari 1–5 untuk tingkat percaya diri, disusul satu ide cara berlatih di rumah.','Menunjukkan skala jari dan menyebut satu cara berlatih mandiri.'],
['Pesan apresiasi: setiap murid mengucapkan satu terima kasih atau pujian kepada teman.','Memberi apresiasi tulus kepada satu teman.']];
const COOL={fisik:[
'Berjalan pelan sambil mengatur napas, lanjut peregangan statis (betis, paha, bahu) 15–20 detik per sisi.',
'Peregangan berpasangan dengan kontrol napas 4 hitungan masuk dan 6 hitungan keluar.',
'Jalan pelan satu putaran lapangan, minum air, lalu peregangan statis dipimpin murid.',
'Pendinginan dengan gerak lambat mengikuti musik tenang dan peregangan seluruh badan.'],
kajian:['Menarik napas dalam bersama selama satu menit lalu menyimpulkan secara lisan.','Peregangan duduk ringan sambil menyebut satu hal yang akan dilakukan hari ini.','Merapikan perlengkapan sambil mengulang kata kunci pembelajaran.','Tepuk apresiasi dan salam penutup.']};
const TKL={VII:'dasar dan terpandu (guru banyak memberi contoh dan petunjuk)',VIII:'penerapan dan modifikasi (murid mulai memilih strategi dan menyesuaikan aturan)',IX:'perancangan, kepemimpinan, dan evaluasi (murid merancang, memimpin, dan menilai)'};
/* ---------- MODEL SKENARIO ---------- */
const V={fisik:{aksi:'berlatih',tempat:'lapangan',warm:'Pemanasan dinamis',cool:'Pendinginan',gerak:'gerak'},kajian:{aksi:'mengkaji dan berlatih',tempat:'ruang belajar',warm:'Pemantik dan penyegaran',cool:'Penenangan',gerak:'tugas'}};
const ASM=(c)=>c.last?'Asesmen akhir dengan rubrik (unjuk kerja/produk) dicatat pada lembar penilaian.':'Asesmen proses dengan lembar observasi singkat dan umpan balik satu fokus.';
const MODEL=[
{id:'game',n:'Pembelajaran melalui permainan (game-based)',d:'Mulai dari permainan modifikasi, lanjut bertanya dan berlatih terarah, lalu bermain ulang dengan aturan lebih menantang.',
asm:'Observasi keterlibatan dan pengambilan keputusan dalam permainan; refleksi singkat.',
rows:c=>[['Pembukaan',.12,[c.salam,c.buka[0],c.tujuan,c.warm1],[c.salamM,c.buka[1],'Melakukan pemanasan dengan benar.']],
['Permainan awal',.18,['Memperkenalkan permainan: '+c.g(0)[0]+' – '+c.g(0)[1]+'.','Mengamati tanpa banyak instruksi; mencatat kesulitan yang sering muncul.'],['Bermain dengan aturan awal.','Merasakan bagian yang sulit dan mencatatnya dalam hati.']],
['Tanya dan latihan terarah',.3,['Mengajukan dua pertanyaan taktis: apa yang membuat berhasil? apa yang membuat gagal?','Memperkenalkan kunci gerak: '+c.k(0)+'; '+c.k(1)+'.','Memberi latihan terarah: '+c.f+'.',c.lvl],['Menjawab pertanyaan dan menyebut kunci gerak.','Berlatih terarah berpasangan atau kelompok kecil.','Meminta dan memberi umpan balik teman.']],
['Permainan lanjutan',.28,['Mengubah aturan dengan permainan: '+c.g(1)[0]+' – '+c.g(1)[1]+'.',c.last?'Melakukan asesmen akhir selama permainan dengan rubrik.':'Mengamati dan memberi satu umpan balik per kelompok.'],['Bermain ulang dengan menerapkan kunci gerak.','Mengatur strategi bersama tim.']],
['Penutup',.12,[c.cool,c.refl[0]],[ 'Melakukan pendinginan.',c.refl[1]]]]},
{id:'stasiun',n:'Stasiun belajar (rotasi pos)',d:'Murid berputar di empat pos dengan kartu tugas; guru berkeliling memberi umpan balik.',
asm:'Kartu pos diparaf guru; observasi per pos; refleksi pos favorit dan tersulit.',
rows:c=>[['Pembukaan',.1,[c.salam,c.buka[0],c.tujuan,c.warm1],[c.salamM,c.buka[1],'Pemanasan dan pembagian kelompok pos.']],
['Pengantar pos',.1,['Menjelaskan empat pos dan aturan rotasi dengan aba-aba (peluit atau musik).','Menempatkan kartu tugas dan contoh di tiap pos.'],['Memahami tugas di setiap pos.','Memilih peran dalam kelompok (pembaca kartu, pengamat, pencatat).']],
['Rotasi pos',.5,['Pos 1 – '+c.s(0)[0]+': '+c.s(0)[1]+'.','Pos 2 – '+c.s(1)[0]+': '+c.s(1)[1]+'.','Pos 3 – '+c.s(2)[0]+': '+c.s(2)[1]+'.','Pos 4 – '+c.s(3)[0]+': '+c.s(3)[1]+'.','Berkeliling dan memberi umpan balik pada kunci: '+c.k(0)+'.'],['Berputar mengikuti aba-aba dan menyelesaikan tugas pos.','Mencatat hasil dan satu kesulitan di kartu pos.','Saling membantu dalam kelompok.']],
['Tantangan penutup',.15,['Memberi tantangan gabungan: '+c.g(2)[0]+' – '+c.g(2)[1]+'.',c.last?'Mengambil nilai akhir dari kartu pos dan unjuk kerja.':c.lvl],['Menggabungkan hasil dari pos untuk menyelesaikan tantangan.']],
['Penutup',.15,[c.cool,c.refl[0]],['Melakukan pendinginan.',c.refl[1]]]]},
{id:'tgt',n:'Kooperatif tim dan turnamen mini',d:'Tim heterogen berlatih bersama, lalu bertanding mini dengan poin usaha, kerja sama, dan fair play.',
asm:'Observasi peran tim; skor turnamen mini; lembar kerja sama dan fair play.',
rows:c=>[['Pembukaan',.1,[c.salam,c.buka[0],c.tujuan,c.warm1],[c.salamM,c.buka[1],'Pemanasan dan berkumpul bersama tim.']],
['Pembentukan tim',.1,['Membentuk tim heterogen 4–6 murid dengan peran: kapten, pencatat, pelatih, pengambil alat.','Menjelaskan sistem poin: poin usaha, poin kerja sama, poin fair play.'],['Menyepakati nama dan yel tim.','Memahami peran dan sistem poin.']],
['Latihan tim',.3,['Memberi kartu kriteria untuk kunci: '+c.k(0)+'; '+c.k(1)+'; '+c.k(2)+'.','Menugaskan latihan: '+c.f+'.','Mendampingi tim yang membutuhkan bantuan.'],['Pelatih tim mengajak latihan sesuai kartu.','Anggota saling mengoreksi dengan sopan.']],
['Turnamen mini',.35,['Memimpin turnamen mini: '+c.g(2)[0]+' – '+c.g(2)[1]+'.','Menilai fair play dan kerja sama di samping skor.'],['Bertanding dengan menerapkan hasil latihan tim.','Mencatat poin dan menghormati keputusan wasit.']],
['Penghargaan dan refleksi',.15,[c.cool,'Memberi penghargaan tim sportif dan tim paling kompak.',c.refl[0]],['Melakukan pendinginan.','Memberi selamat kepada tim lain.',c.refl[1]]]]},
{id:'inkuiri',n:'Inkuiri dan penemuan terbimbing',d:'Murid menyelidiki cara paling efektif melalui percobaan, mencatat temuan, lalu menguji simpulan.',
asm:'Catatan temuan kelompok; observasi argumentasi; unjuk kerja hasil uji.',
rows:c=>[['Pembukaan dan masalah',.12,[c.salam,c.buka[0],'Mengajukan masalah penyelidikan: bagaimana cara paling efektif untuk '+c.f+'?',c.warm1],[c.salamM,c.buka[1],'Menyusun dugaan awal.']],
['Eksplorasi',.25,['Memberi waktu mencoba minimal tiga cara berbeda dengan '+c.alat+'.','Mengamati dan tidak langsung memberi jawaban.'],['Mencoba beberapa cara dan mencatat hasilnya.','Berdiskusi tentang apa yang berbeda.']],
['Mengolah temuan',.2,['Meminta kelompok menyimpulkan cara terbaik dengan bukti.','Menghubungkan temuan murid dengan kunci gerak: '+c.k(0)+'; '+c.k(1)+'.'],['Menyusun simpulan dan alasan.','Mempresentasikan temuan singkat.']],
['Menguji temuan',.28,['Menantang menguji temuan dalam: '+c.g(1)[0]+' – '+c.g(1)[1]+'.',c.last?'Melakukan asesmen akhir dengan rubrik.':c.lvl],['Menerapkan temuan dan membandingkan hasil.','Memperbaiki simpulan bila perlu.']],
['Penutup',.15,[c.cool,c.refl[0]],['Melakukan pendinginan.',c.refl[1]]]]},
{id:'sebaya',n:'Tutor sebaya (pelaku–pelatih–pengamat)',d:'Murid bergantian peran memberi dan menerima umpan balik memakai kartu kriteria.',
asm:'Kartu kriteria terisi; observasi kualitas umpan balik; unjuk kerja akhir.',
rows:c=>[['Pembukaan',.1,[c.salam,c.buka[0],c.tujuan,c.warm1],[c.salamM,c.buka[1],'Pemanasan dan membentuk trio.']],
['Kartu kriteria',.15,['Memperagakan model gerak dan membahas kartu kriteria: '+c.k(0)+'; '+c.k(1)+'; '+c.k(2)+'.','Melatih cara memberi umpan balik: satu pujian, satu saran.'],['Memahami isi kartu kriteria.','Berlatih kalimat umpan balik yang sopan.']],
['Putaran peran',.4,['Mengatur tiga putaran: pelaku, pelatih, pengamat bergantian.','Tugas pelaku: '+c.f+'.','Berkeliling dan memeriksa kualitas umpan balik.'],['Pelaku melakukan tugas; pelatih memberi isyarat; pengamat mengisi kartu.','Berganti peran sesuai aba-aba.']],
['Penampilan perbaikan',.23,['Meminta tiap trio menampilkan hasil perbaikan.',c.last?'Mencatat nilai akhir memakai rubrik.':'Memberi umpan balik umum.'],['Menampilkan gerak/tugas yang sudah diperbaiki.','Menerima tepuk apresiasi.']],
['Penutup',.12,[c.cool,c.refl[0]],['Melakukan pendinginan.',c.refl[1]]]]},
{id:'level',n:'Tantangan bertingkat (level-up)',d:'Murid memilih level tantangan pada paspor misi dan naik level setelah diverifikasi teman atau guru.',
asm:'Paspor misi dan level yang tercapai; observasi ketekunan; refleksi naik level.',
rows:c=>[['Pembukaan',.1,[c.salam,c.buka[0],c.tujuan,c.warm1],[c.salamM,c.buka[1],'Pemanasan dan membaca paspor misi.']],
['Paspor misi',.1,['Membagikan paspor misi empat level: '+c.lv(0)+'; '+c.lv(1)+'; '+c.lv(2)+'; '+c.lv(3)+'.','Menjelaskan bahwa naik level butuh verifikasi teman atau guru.'],['Memilih level awal sesuai kesiapan.']],
['Misi berjenjang',.45,['Mendampingi murid di tiap level dan memberi umpan balik: '+c.k(0)+'.','Memberi tantangan tambahan bagi murid yang cepat naik level.'],['Mencoba misi, meminta verifikasi, dan naik level.','Membantu teman yang masih berlatih.']],
['Misi tim',.2,['Menantang tim menyelesaikan misi akhir: '+c.g(3)[0]+' – '+c.g(3)[1]+'.',c.last?'Menilai hasil dengan rubrik.':''],['Bekerja sama menyelesaikan misi tim.']],
['Penutup',.15,[c.cool,c.refl[0]],['Melakukan pendinginan.',c.refl[1]]]]},
{id:'proyek',n:'Proyek mini dan penyajian',d:'Murid merancang, mencoba, dan menyajikan hasil kerja kelompok yang relevan dengan kondisi sekolah.',
asm:'Produk proyek, observasi kolaborasi, dan umpan balik teman melalui galeri.',
rows:c=>[['Pembukaan dan masalah',.12,[c.salam,c.buka[0],'Menyampaikan tantangan proyek: '+c.pr(0)+'.',c.warm1],[c.salamM,c.buka[1],'Mendiskusikan kebutuhan kelompok.']],
['Merancang',.25,['Membagikan lembar rancangan dan kriteria keberhasilan.','Mengingatkan batas waktu dan keselamatan: '+c.aman+'.'],['Menyusun rancangan (tujuan, langkah, alat, peran).','Mengonsultasikan rancangan kepada guru.']],
['Mencoba dan merevisi',.3,['Memberi waktu uji coba dengan '+c.alat+'.','Mengajukan pertanyaan penuntun: apa yang perlu diperbaiki?'],['Menguji rancangan dan merevisinya.','Mencatat hasil uji.']],
['Penyajian',.18,['Mengatur galeri atau penampilan singkat tiap kelompok.',c.last?'Menilai produk dan penampilan dengan rubrik.':'Memberi umpan balik umum.'],['Menyajikan hasil secara singkat.','Memberi komentar membangun kepada kelompok lain.']],
['Penutup',.15,[c.cool,c.refl[0]],['Melakukan pendinginan.',c.refl[1]]]]},
{id:'seduc',n:'Musim mini (sport education)',d:'Kelas membentuk tim tetap dengan peran lengkap dan menjalani musim mini berisi latihan, pertandingan, dan festival.',
asm:'Observasi peran tim, catatan pencatat, penilaian fair play dan rubrik.',
rows:c=>[['Pembukaan',.1,[c.salam,c.buka[0],c.tujuan,c.warm1],[c.salamM,c.buka[1],'Pemanasan dipimpin kapten tim.']],
['Pertemuan tim',.12,['Mengatur peran tim: kapten, pelatih, wasit, pencatat, pembawa alat.','Membagikan kartu rencana latihan tim.'],['Menetapkan target tim dan membagi tugas.']],
['Latihan tim',.28,['Memberi fokus latihan: '+c.f+'.','Mengingatkan kunci: '+c.k(0)+'; '+c.k(1)+'.'],['Berlatih dipimpin pelatih tim.','Mengisi catatan latihan.']],
['Pertandingan mini',.35,['Memantau pertandingan: '+c.g(0)[0]+' – '+c.g(0)[1]+'.',c.last?'Mengambil penilaian akhir dengan rubrik.':'Mencatat keputusan wasit murid.'],['Bertanding dengan peran lengkap.','Mencatat skor dan fair play.']],
['Evaluasi dan penghargaan',.15,[c.cool,'Memberi penghargaan fair play dan kerja sama tim.',c.refl[0]],['Melakukan pendinginan.','Mengevaluasi performa tim.',c.refl[1]]]]},
{id:'jalur',n:'Pembelajaran berdiferensiasi (pilih jalur)',d:'Murid memilih jalur dasar, terampil, atau tantangan setelah diagnostik singkat; guru melayani kelompok kecil bergilir.',
asm:'Diagnostik awal, observasi per jalur, dan refleksi pilihan jalur.',
rows:c=>[['Pembukaan dan diagnostik',.15,[c.salam,c.buka[0],c.tujuan,'Melakukan diagnostik singkat (tantangan 1 menit) untuk memetakan kesiapan.'],[c.salamM,c.buka[1],'Mencoba tantangan diagnostik.']],
['Memilih jalur',.1,['Menjelaskan tiga jalur: Dasar (dibimbing), Terampil (mandiri), Tantangan (menciptakan).','Membantu murid memilih jalur yang sesuai tanpa menghakimi.'],['Memilih jalur dan menetapkan target.']],
['Belajar di jalur',.4,['Jalur Dasar: '+c.lv(0)+'; '+c.lv(1)+'.','Jalur Terampil: '+c.lv(2)+'.','Jalur Tantangan: '+c.lv(3)+'; '+c.pr(1)+'.','Mendampingi kelompok kecil secara bergilir.'],['Belajar sesuai jalur pilihan.','Berpindah jalur bila merasa siap.']],
['Berbagi lintas jalur',.18,['Mengajak murid berbagi: '+c.g(2)[0]+' – '+c.g(2)[1]+'.',c.last?'Menilai dengan rubrik sesuai jalur.':c.lvl],['Saling berbagi tips dan mengajar singkat.']],
['Penutup',.17,[c.cool,c.refl[0]],['Melakukan pendinginan.',c.refl[1]]]]},
{id:'analisis',n:'Analisis gerak dan umpan balik',d:'Murid mengamati (dengan rekaman HP bila ada) atau kartu pengamat, membandingkan dengan kriteria, lalu memperbaiki.',
asm:'Lembar analisis gerak; perbandingan sebelum–sesudah; unjuk kerja perbaikan.',
rows:c=>[['Pembukaan',.1,[c.salam,c.buka[0],c.tujuan,c.warm1],[c.salamM,c.buka[1],'Pemanasan dan menyiapkan lembar pengamat.']],
['Model dan kriteria',.15,['Memperagakan model gerak dan menetapkan tiga kriteria: '+c.k(0)+'; '+c.k(1)+'; '+c.k(2)+'.','Menjelaskan cara merekam dengan HP bila tersedia atau memakai pengamat berkartu.'],['Memahami kriteria.','Menyiapkan alat rekam atau kartu pengamat.']],
['Gerak awal dan analisis',.28,['Mengatur tugas: '+c.f+'.','Meminta murid membandingkan hasil dengan kriteria dan menemukan satu kesalahan umum: '+c.galat(0)+'.'],['Melakukan gerak awal dan direkam/diamati.','Menganalisis hasil memakai kriteria.']],
['Perbaikan dan uji ulang',.35,['Memberi satu fokus perbaikan per murid.',c.last?'Mencatat nilai akhir memakai rubrik.':c.lvl],['Berlatih memperbaiki dan mengulang gerak.','Membandingkan sebelum dan sesudah.']],
['Penutup',.12,[c.cool,c.refl[0]],['Melakukan pendinginan.',c.refl[1]]]]}
];
/* ---------- API ---------- */
function ctx(o){const pk=packFor(o.nm,o.grp||''),v=V[pk.mode]||V.fisik,sd=hs(o.nm+o.tk)+(o.seed||0)*13+(o.k||0)*7;
const cool=G(COOL[pk.mode==='fisik'?'fisik':'kajian'],sd),buka=G(BUKA(o.nm),sd+1),refl=G(REFL,sd+2);
const c={nm:o.nm,tk:o.tk,pk,v,first:!!o.first,last:!!o.last,f:o.f||o.nm,alat:pk.alat,aman:pk.aman,area:pk.area,galat:i=>G(pk.galat,sd+i),
 k:i=>G(pk.kunci,sd+i),g:i=>G(pk.games,sd+i),s:i=>G(pk.stasiun,sd+i),lv:i=>G(pk.level,i),pr:i=>G(pk.proyek,sd+i),
 salam:'Mengucap salam, memimpin doa, memeriksa kehadiran, serta memastikan kondisi murid, pakaian, '+pk.area+', dan alat aman ('+pk.aman+').',
 salamM:'Menjawab salam, berdoa, merapikan barisan, dan menyiapkan diri.',
 buka,refl,cool:v.cool+': '+cool,tujuan:'Menyampaikan tujuan dan kriteria keberhasilan: '+(o.f||o.nm)+'.',
 warm1:v.warm+': '+G(pk.warm,sd+3)+'; lalu '+G(pk.warm,sd+4)+'.',
 lvl:'Tingkat kelas '+o.tk+': '+(TKL[o.tk]||TKL.VII)+'.'};
return c}
function build(o){const c=ctx(o),m=MODEL[o.mi%MODEL.length];return{id:m.id,n:m.n,d:m.d,asm:m.asm+' '+ASM(c),alat:c.alat,aman:c.aman,rows:m.rows(c).map(r=>[r[0],r[1],r[2].filter(Boolean),r[3].filter(Boolean)])}}
function pick(nm,tk,k,n,seed,sel){/* pilih indeks model per pertemuan: sel=nilai pilihan manual atau 'auto' */
 if(sel!==undefined&&sel!==null&&sel!==''&&sel!=='auto'&&!isNaN(+sel))return +sel;
 const base=hs(nm+tk+(seed||0))%MODEL.length,step=[3,7,9,1][(hs(nm)+(seed||0))%4];return(base+k*step)%MODEL.length}
function prompts(o){const pk=packFor(o.nm,o.grp||''),en=o.lang==='en',st=o.style||'flat',
 ST={id:{flat:'ilustrasi vektor datar (flat vector) dengan warna cerah',cartoon:'ilustrasi kartun yang ramah anak dengan garis tegas',sketch:'sketsa cat air yang lembut dengan garis pensil',photo:'gaya foto realistis dengan cahaya alami',infog:'infografis bersih bergaya buku pelajaran'},
 en:{flat:'flat vector illustration with bright colors',cartoon:'child-friendly cartoon illustration with bold outlines',sketch:'soft watercolor sketch with pencil lines',photo:'realistic photo style with natural light',infog:'clean textbook-style infographic'}},
 s=(en?ST.en:ST.id)[st]||(en?ST.en.flat:ST.id.flat),V3=en?pk.en:pk.vis,K=pk.kunci.map((x,i)=>(i+1)+') '+x).join('; ');
 if(en)return[
 {j:'Cover illustration',p:'Create a '+s+': '+V3[0]+'. Diverse Indonesian junior high school students in modest sports uniforms, joyful and safe atmosphere. Landscape composition with empty space on top for a title. No text, no logos, no brand names.'},
 {j:'Key movement poster',p:'Create a vertical '+s+' poster showing '+pk.kunci.length+' key points for "'+o.nm+'" (Indonesian PE lesson). Use one simple icon per step, clean layout, high contrast, leave empty label areas (text will be added later). Key points: '+K+'.'},
 {j:'Top-down diagram',p:'Create a top-down diagram. Subject: '+V3[1]+'. Use blue circles for team A, red circles for team B, arrows for movement, orange cones as markers. '+s+', white background, clean like a textbook.'},
 {j:'Step storyboard',p:'Create a 4-panel storyboard in '+s+': '+V3[2]+'. Natural body proportions, safe and correct technique, no dangerous movement, no text.'},
 {j:'Safety and fair play poster',p:'Create a friendly '+s+' poster about safety and fair play for "'+o.nm+'": '+pk.aman+'. Show students helping each other. No text; leave empty space for captions.'}];
 return[
 {j:'Ilustrasi sampul',p:'Buat '+s+': '+V3[0]+'. Siswa SMP Indonesia beragam berseragam olahraga yang sopan, suasana ceria dan aman. Komposisi lanskap dengan ruang kosong di bagian atas untuk judul. Tanpa teks, tanpa logo, tanpa merek.'},
 {j:'Poster kunci gerak',p:'Buat poster vertikal bergaya '+s+' yang menampilkan '+pk.kunci.length+' kunci pada materi "'+o.nm+'" (pembelajaran PJOK SMP). Satu ikon sederhana untuk tiap langkah, tata letak rapi, warna kontras, sisakan area label kosong (teks akan ditambahkan sendiri). Kunci: '+K+'.'},
 {j:'Diagram tampak atas',p:'Buat diagram tampak atas (top-down) tentang '+V3[1]+'. Gunakan lingkaran biru untuk tim A, lingkaran merah untuk tim B, panah untuk arah gerak, dan kerucut oranye sebagai penanda. Gaya '+s+', latar putih, bersih seperti buku teks.'},
 {j:'Storyboard urutan gerak',p:'Buat storyboard 4 panel dalam gaya '+s+': '+V3[2]+'. Proporsi tubuh wajar, teknik aman dan benar, tidak ada gerakan berbahaya, tanpa teks.'},
 {j:'Poster keselamatan dan fair play',p:'Buat poster ramah dalam gaya '+s+' tentang keselamatan dan fair play pada materi "'+o.nm+'": '+pk.aman+'. Tampilkan siswa saling membantu. Tanpa teks; sisakan ruang untuk keterangan.'}]}
window.SKN={MODEL,build,pick,prompts,packFor,GRP,count:MODEL.length};
})();
