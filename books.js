// Data 60 Buku
const booksData = [
    { title: "Sapiens", author: "Yuval Noah Harari", genre: "Sejarah", year: 2011, rating: 9.0, desc: "Sejarah singkat umat manusia dari zaman batu hingga era modern, mengeksplorasi bagaimana Homo sapiens menjadi spesies dominan di Bumi. Harari membahas revolusi kognitif, pertanian, dan sains yang membentuk peradaban manusia. Buku ini mengajak pembaca untuk melihat masa lalu dengan perspektif baru dan mempertanyakan asumsi dasar tentang kemanusiaan kita.", gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
    { title: "Atomic Habits", author: "James Clear", genre: "Self-Help", year: 2018, rating: 9.6, desc: "Panduan praktis untuk membangun kebiasaan baik dan menghilangkan kebiasaan buruk dengan perubahan kecil yang memberikan hasil luar biasa. James Clear menjelaskan bagaimana perubahan kecil dapat menghasilkan hasil yang signifikan dengan sistem empat hukum perubahan perilaku.", gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" },
    { title: "Educated", author: "Tara Westover", genre: "Memoir", year: 2018, rating: 9.4, desc: "Memoar yang menakjubkan tentang seorang gadis yang tumbuh dalam keluarga survivalis di pegunungan Idaho dan perjuangannya untuk mendapatkan pendidikan. Tara Westover tidak pernah menginjak sekolah formal hingga usia 17 tahun, namun berhasil masuk ke Universitas Cambridge.", gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)" },
    { title: "1984", author: "George Orwell", genre: "Fiksi Dystopia", year: 1949, rating: 8.8, desc: "Novel dystopia klasik tentang masyarakat totaliter yang dikuasai oleh Big Brother dan propaganda yang merajalela. George Orwell melukiskan dunia di mana kebebasan berpikir tidak ada, sejarah ditulis ulang, dan bahasa dimanipulasi untuk mengontrol pikiran.", gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)" },
    { title: "The Alchemist", author: "Paulo Coelho", genre: "Fiksi", year: 1988, rating: 8.6, desc: "Kisah magis seorang gembala muda Andalusia bernama Santiago yang bermimpi tentang harta karun di Piramida Mesir dan memutuskan untuk mengikuti mimpinya. Sepanjang perjalanan, ia belajar untuk mendengarkan hatinya, membaca pertanda, dan memahami bahwa harta sejati seringkali berada di tempat yang tidak terduga.", gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)" },
    { title: "The Power of Habit", author: "Charles Duhigg", genre: "Self-Help", year: 2012, rating: 8.7, desc: "Mengungkap sains di balik kebiasaan dan bagaimana kita dapat mengubahnya. Duhigg menjelaskan mengapa kebiasaan ada dan bagaimana mereka dapat diubah dengan memahami loop kebiasaan: isyarat, rutinitas, dan hadiah.", gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)" },
    { title: "Deep Work", author: "Cal Newport", genre: "Produktivitas", year: 2016, rating: 9.1, desc: "Panduan untuk fokus tanpa gangguan di dunia yang penuh distraksi. Newport berpendapat bahwa kemampuan untuk berkonsentrasi tanpa gangguan adalah keterampilan yang semakin langka namun semakin berharga di ekonomi kita.", gradient: "linear-gradient(135deg, #96fbc4 0%, #f9f586 100%)" },
    { title: "The 7 Habits", author: "Stephen Covey", genre: "Self-Help", year: 1989, rating: 8.5, desc: "Tujuh kebiasaan yang mengubah hidup untuk efektivitas pribadi dan profesional. Covey mengajarkan prinsip-prinsip yang berpusat pada karakter untuk memecahkan masalah pribadi dan profesional dengan perspektif yang berpusat pada prinsip.", gradient: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)" },
    { title: "The Lean Startup", author: "Eric Ries", genre: "Bisnis", year: 2011, rating: 8.4, desc: "Metode revolusioner untuk membangun bisnis dan meluncurkan produk. Ries mengajarkan bagaimana menggunakan inovasi berkelanjutan untuk menciptakan bisnis yang sukses dengan menguji visi secara terus-menerus dan beradaptasi.", gradient: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)" },
    { title: "Steve Jobs", author: "Walter Isaacson", genre: "Biografi", year: 2011, rating: 8.8, desc: "Biografi resmi pendiri Apple yang visioner. Berdasarkan wawancara dengan Jobs dan orang-orang terdekatnya, buku ini mengungkap kepribadian yang kompleks, obsesinya pada kesempurnaan, dan dampaknya pada teknologi modern.", gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)" },
    { title: "Zero to One", author: "Peter Thiel", genre: "Bisnis", year: 2014, rating: 8.6, desc: "Catatan tentang startup dan bagaimana membangun masa depan. Thiel menantang pemikiran konvensional tentang inovasi dan kompetisi, berpendapat bahwa kemajuan sejati datang dari menciptakan sesuatu yang benar-benar baru.", gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
    { title: "Homo Deus", author: "Yuval Noah Harari", genre: "Sejarah", year: 2015, rating: 8.7, desc: "Visi Harari tentang masa depan umat manusia. Setelah menjelajahi masa lalu kita di Sapiens, Harari memandang ke depan untuk mempertimbangkan bagaimana teknologi akan membentuk takdir spesies kita.", gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" },
    { title: "The Subtle Art", author: "Mark Manson", genre: "Self-Help", year: 2016, rating: 8.3, desc: "Pendekatan kontroversial untuk hidup yang baik. Manson berpendapat bahwa kunci untuk orang yang lebih kuat dan lebih bahagia adalah menangani kesulitan dengan lebih baik dan berhenti mencoba menjadi positif sepanjang waktu.", gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)" },
    { title: "Quiet", author: "Susan Cain", genre: "Psikologi", year: 2012, rating: 8.9, desc: "Kekuatan introvert di dunia yang tak bisa berhenti berbicara. Cain berpendapat bahwa kita secara dramatis meremehkan introvert dan menunjukkan betapa mereka adalah kunci untuk segala hal mulai dari kepemimpinan hingga inovasi.", gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)" },
    { title: "Outliers", author: "Malcolm Gladwell", genre: "Psikologi", year: 2008, rating: 8.5, desc: "Cerita tentang kesuksesan dan apa yang membuatnya mungkin. Gladwell melihat faktor-faktor yang berkontribusi pada tingkat kesuksesan yang tinggi dan berpendapat bahwa kesuksesan lebih tentang peluang dan waktu yang tepat.", gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)" },
    { title: "Shoe Dog", author: "Phil Knight", genre: "Memoir", year: 2016, rating: 9.0, desc: "Memoar pendiri Nike tentang perjalanan membangun salah satu merek paling ikonik di dunia. Knight menceritakan kisah yang jujur tentang perjuangan, kegagalan, dan kemenangan dalam membangun kerajaan bisnis global.", gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)" },
    { title: "The Hard Thing", author: "Ben Horowitz", genre: "Bisnis", year: 2014, rating: 8.7, desc: "Membangun bisnis ketika tidak ada jawaban yang mudah. Horowitz berbagi pengalamannya sebagai CEO dan memberikan nasihat praktis tentang mengelola tantangan tersulit dalam menjalankan perusahaan.", gradient: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)" },
    { title: "Principles", author: "Ray Dalio", genre: "Bisnis", year: 2017, rating: 8.9, desc: "Prinsip hidup dan kerja dari salah satu investor paling sukses. Dalio berbagi prinsip-prinsip yang telah membantunya mencapai kesuksesan dan menciptakan budaya kebenaran radikal di perusahaannya.", gradient: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)" },
    { title: "The Gene", author: "Siddhartha Mukherjee", genre: "Sains", year: 2016, rating: 8.8, desc: "Sejarah intim dari gen dan dampaknya pada kehidupan manusia. Mukherjee menceritakan kisah pencarian untuk memahami gen, dari penemuan awal hingga revolusi genomik modern.", gradient: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)" },
    { title: "Born a Crime", author: "Trevor Noah", genre: "Memoir", year: 2016, rating: 9.1, desc: "Kisah masa kecil di Afrika Selatan di bawah apartheid. Noah menceritakan dengan humor dan kejujuran tentang tumbuh dewasa sebagai anak berkulit campuran di negara di mana keberadaannya sendiri adalah kejahatan.", gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)" },
    { title: "Bad Blood", author: "John Carreyrou", genre: "Non-Fiksi", year: 2018, rating: 8.9, desc: "Kisah di balik kebangkitan dan kejatuhan Theranos. Carreyrou mengungkap penipuan besar-besaran di Silicon Valley dan bagaimana satu wanita menipu investor, karyawan, dan pasien dengan teknologi yang tidak pernah berhasil.", gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
    { title: "The Body", author: "Bill Bryson", genre: "Sains", year: 2019, rating: 8.7, desc: "Panduan untuk menghuni tubuh manusia. Bryson membawa pembaca dalam tur menakjubkan melalui tubuh manusia, menjelaskan bagaimana semua bagian bekerja bersama dengan humor khasnya.", gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)" },
    { title: "The Code Breaker", author: "Walter Isaacson", genre: "Biografi", year: 2021, rating: 8.8, desc: "Kisah Jennifer Doudna dan editing gen. Isaacson menceritakan bagaimana Doudna dan timnya menemukan CRISPR, teknologi yang dapat mengedit DNA dan berpotensi mengubah masa depan umat manusia.", gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)" },
    { title: "Dune", author: "Frank Herbert", genre: "Fiksi Ilmiah", year: 1965, rating: 9.0, desc: "Epik fiksi ilmiah tentang politik, agama, dan ekologi di planet gurun. Herbert menciptakan dunia yang kompleks dan kaya yang mengeksplorasi tema-tema abadi tentang kekuasaan, takdir, dan kelangsungan hidup manusia.", gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)" },
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Fiksi", year: 1925, rating: 8.7, desc: "Kritik terhadap American Dream di era Jazz Age. Fitzgerald menangkap kemewahan dan kehampaan tahun 1920-an melalui kisah Jay Gatsby yang tragis dan obsesinya terhadap masa lalu.", gradient: "linear-gradient(135deg, #fdcbf1 0%, #e6dee9 100%)" },
    { title: "Brave New World", author: "Aldous Huxley", genre: "Fiksi Ilmiah", year: 1932, rating: 8.8, desc: "Dystopia tentang masyarakat yang dikendalikan melalui teknologi dan kondisioning. Huxley membayangkan masa depan di mana manusia direkayasa secara genetik dan dikondisikan untuk menerima peran mereka dalam masyarakat yang stabil namun tanpa jiwa.", gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)" },
    { title: "Animal Farm", author: "George Orwell", genre: "Fiksi", year: 1945, rating: 8.9, desc: "Alegori politik tentang kekuasaan yang korup. Orwell menggunakan hewan ternak untuk menceritakan kisah revolusi yang berubah menjadi tirani, mengkritik totalitarianisme dengan tajam.", gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
    { title: "One Hundred Years", author: "Gabriel García Márquez", genre: "Fiksi", year: 1967, rating: 9.0, desc: "Saga multi-generasi keluarga Buendía di Macondo. Márquez menciptakan realisme magis yang memukau, menceritakan sejarah Amerika Latin melalui kisah keluarga yang luar biasa.", gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" },
    { title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasi", year: 1937, rating: 8.8, desc: "Petualangan Bilbo Baggins untuk merebut kembali harta karun. Tolkien menciptakan cerita petualangan yang menawan yang menjadi pendahulu untuk The Lord of the Rings.", gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)" },
    { title: "Ender's Game", author: "Orson Scott Card", genre: "Fiksi Ilmiah", year: 1985, rating: 8.9, desc: "Cerita tentang anak jenius yang dilatih untuk perang melawan alien. Card mengeksplorasi tema kepemimpinan, moralitas perang, dan empati dalam petualangan fiksi ilmiah yang menegangkan.", gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)" },
    { title: "Foundation", author: "Isaac Asimov", genre: "Fiksi Ilmiah", year: 1951, rating: 8.6, desc: "Saga tentang kejatuhan dan kebangkitan peradaban galaksi. Asimov menciptakan visi besar tentang masa depan yang mengeksplorasi psikosejarah dan takdir umat manusia di antara bintang-bintang.", gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)" },
    { title: "Neuromancer", author: "William Gibson", genre: "Fiksi Ilmiah", year: 1984, rating: 8.5, desc: "Novel cyberpunk yang mendefinisikan genre. Gibson membayangkan masa depan di mana dunia maya dan teknologi implant otak mengubah realitas, menciptakan visi yang mempengaruhi budaya pop hingga hari ini.", gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)" },
    { title: "The Martian", author: "Andy Weir", genre: "Fiksi Ilmiah", year: 2011, rating: 9.1, desc: "Kisah survival seorang astronot yang tertinggal di Mars. Weir menggabungkan sains yang akurat dengan humor dan ketegangan dalam cerita bertahan hidup yang menghibur dan mendidik.", gradient: "linear-gradient(135deg, #96fbc4 0%, #f9f586 100%)" },
    { title: "Project Hail Mary", author: "Andy Weir", genre: "Fiksi Ilmiah", year: 2021, rating: 9.3, desc: "Misi penyelamatan manusia yang luar biasa. Weir menghadirkan cerita fiksi ilmiah yang menghangatkan hati tentang persahabatan, pemecahan masalah, dan harapan dalam menghadapi kehancuran.", gradient: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)" },
    { title: "Ready Player One", author: "Ernest Cline", genre: "Fiksi Ilmiah", year: 2011, rating: 8.4, desc: "Petualangan di dunia virtual yang penuh referensi budaya pop. Cline menciptakan distopia yang menarik di mana realitas virtual menjadi pelarian dari dunia nyata yang suram.", gradient: "linear-gradient(135deg, #fdcbf1 0%, #e6dee9 100%)" },
    { title: "The Road", author: "Cormac McCarthy", genre: "Fiksi", year: 2006, rating: 8.7, desc: "Perjalanan pasca-apokaliptik seorang ayah dan anak. McCarthy menciptakan kisah yang menyayat hati tentang cinta, kelangsungan hidup, dan harapan di dunia yang telah hancur.", gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)" },
    { title: "Life of Pi", author: "Yann Martel", genre: "Fiksi", year: 2001, rating: 8.6, desc: "Kisah luar biasa tentang anak laki-laki yang selamat di laut dengan harimau Bengal. Martel mengeksplorasi tema iman, kelangsungan hidup, dan sifat kebenaran dalam petualangan yang memukau.", gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
    { title: "The Kite Runner", author: "Khaled Hosseini", genre: "Fiksi", year: 2003, rating: 9.0, desc: "Kisah persahabatan dan penebusan di Afghanistan. Hosseini menceritakan kisah yang kuat tentang pengkhianatan, rasa bersalah, dan kemungkinan penebusan yang membentang selama beberapa dekade.", gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" },
    { title: "The Book Thief", author: "Markus Zusak", genre: "Fiksi Sejarah", year: 2005, rating: 8.9, desc: "Kisah gadis yang mencuri buku di Jerman Nazi. Zusak menceritakan dari perspektif Kematian dalam kisah yang mengharukan tentang kekuatan kata-kata dan kemanusiaan di masa perang.", gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)" },
    { title: "The Giver", author: "Lois Lowry", genre: "Fiksi Dystopia", year: 1993, rating: 8.5, desc: "Masyarakat sempurna yang menyembunyikan kebenaran gelap. Lowry mengeksplorasi tema memori, emosi, dan pilihan dalam dystopia yang tampaknya utopis.", gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)" },
    { title: "Catch-22", author: "Joseph Heller", genre: "Fiksi", year: 1961, rating: 8.6, desc: "Satir gelap tentang absurditas perang. Heller menciptakan situasi catch-22 yang ikonik dalam kritik tajam terhadap birokrasi militer dan irasionalitas perang.", gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)" },
    { title: "War and Peace", author: "Leo Tolstoy", genre: "Fiksi Sejarah", year: 1869, rating: 9.0, desc: "Epik tentang Rusia selama invasi Napoleon. Tolstoy menciptakan panorama luas kehidupan Rusia dengan karakter yang tak terlupakan dan refleksi tentang sejarah dan takdir.", gradient: "linear-gradient(135deg, #fdcbf1 0%, #e6dee9 100%)" },
    { title: "Anna Karenina", author: "Leo Tolstoy", genre: "Fiksi", year: 1878, rating: 8.8, desc: "Tragedi romansa dalam masyarakat Rusia abad ke-19. Tolstoy mengeksplorasi tema cinta, pernikahan, dan moralitas sosial melalui kisah Anna yang tragis.", gradient: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)" },
    { title: "The Odyssey", author: "Homer", genre: "Epik", year: -800, rating: 8.7, desc: "Epik Yunani kuno tentang perjalanan pulang Odysseus. Homer menceritakan kisah petualangan, kesetiaan, dan ketekunan yang telah mempengaruhi sastra selama ribuan tahun.", gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
    { title: "The Iliad", author: "Homer", genre: "Epik", year: -750, rating: 8.6, desc: "Epik tentang Perang Troya dan kehormatan heroik. Homer mengeksplorasi tema kebanggaan, kemarahan, dan takdir manusia dalam pertempuran epik antara Yunani dan Troya.", gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" },
    { title: "Moby-Dick", author: "Herman Melville", genre: "Fiksi", year: 1851, rating: 8.5, desc: "Obsesi Kapten Ahab terhadap paus putih. Melville menciptakan alegori yang kaya tentang obsesi, takdir, dan pertempuran manusia melawan alam.", gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)" },
    { title: "Jane Eyre", author: "Charlotte Brontë", genre: "Fiksi", year: 1847, rating: 8.9, desc: "Kisah seorang guru yang mencari cinta dan independensi. Brontë menciptakan protagonis feminis yang kuat dalam romansa gothic yang mengeksplorasi kelas, seksualitas, dan moralitas.", gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)" },
    { title: "Dracula", author: "Bram Stoker", genre: "Horor", year: 1897, rating: 8.6, desc: "Novel gothic yang mendefinisikan legenda vampir modern. Stoker menciptakan Count Dracula yang ikonik dalam kisah horor yang masih menakutkan hingga kini.", gradient: "linear-gradient(135deg, #fdcbf1 0%, #e6dee9 100%)" },
    { title: "The Trial", author: "Franz Kafka", genre: "Fiksi", year: 1925, rating: 8.6, desc: "Nightmare birokrasi dan sistem hukum yang absurd. Kafka menciptakan alegori yang menakutkan tentang kekuasaan, rasa bersalah, dan ketidakberdayaan individu.", gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)" },
    { title: "Of Mice and Men", author: "John Steinbeck", genre: "Fiksi", year: 1937, rating: 8.7, desc: "Kisah persahabatan dan impian yang hancur. Steinbeck mengeksplorasi tema kesepian, impian, dan compassion dalam novella yang kuat tentang pekerja migran.", gradient: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)" },
    { title: "East of Eden", author: "John Steinbeck", genre: "Fiksi", year: 1952, rating: 8.8, desc: "Saga keluarga yang membentang dua generasi di California. Steinbeck menceritakan kembali kisah Kain dan Abel dalam eksplorasi mendalam tentang baik dan jahat, pilihan bebas, dan warisan.", gradient: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)" },
    { title: "As I Lay Dying", author: "William Faulkner", genre: "Fiksi", year: 1930, rating: 8.6, desc: "Perjalanan keluarga untuk mengubur ibu mereka. Faulkner menciptakan narasi multi-vokal yang mengeksplorasi tema kematian, keluarga, dan absurditas kehidupan.", gradient: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)" },
    { title: "Beloved", author: "Toni Morrison", genre: "Fiksi", year: 1987, rating: 9.0, desc: "Novel tentang warisan perbudakan dan trauma. Morrison menciptakan kisah yang menghantui tentang Sethe dan hantu masa lalunya, mengeksplorasi dampak perbudakan pada kemanusiaan.", gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)" },
    { title: "Invisible Man", author: "Ralph Ellison", genre: "Fiksi", year: 1952, rating: 8.8, desc: "Eksplorasi identitas dan rasisme di Amerika. Ellison menciptakan narasi yang kuat tentang invisibilitas sosial dan pencarian identitas dalam masyarakat yang rasis.", gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" },
    { title: "The Bell Jar", author: "Sylvia Plath", genre: "Fiksi", year: 1963, rating: 8.6, desc: "Novel semi-otobiografi tentang penyakit mental. Plath mengeksplorasi tema depresi, identitas, dan tekanan sosial pada wanita dengan kejujuran yang menyakitkan.", gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)" },
    { title: "The Awakening", author: "Kate Chopin", genre: "Fiksi", year: 1899, rating: 8.5, desc: "Kebangkitan seksual dan artistik seorang wanita. Chopin menciptakan karya feminis pionir yang mengeksplorasi keinginan, kemerdekaan, dan batasan sosial pada wanita.", gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)" },
    { title: "Mrs. Dalloway", author: "Virginia Woolf", genre: "Fiksi", year: 1925, rating: 8.7, desc: "Satu hari dalam kehidupan seorang wanita London. Woolf menggunakan aliran kesadaran untuk mengeksplorasi tema waktu, memori, dan kesadaran dalam potret yang intim tentang kehidupan batin.", gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)" },
    { title: "Ulysses", author: "James Joyce", genre: "Fiksi", year: 1922, rating: 8.4, desc: "Satu hari di Dublin diceritakan dengan gaya modernist. Joyce menciptakan paralel dengan Odyssey Homer dalam eksplorasi mendalam tentang kesadaran, bahasa, dan kehidupan perkotaan modern.", gradient: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)" },
    { title: "One Flew Over", author: "Ken Kesey", genre: "Fiksi", year: 1962, rating: 8.9, desc: "Pemberontakan melawan otoritas di rumah sakit jiwa. Kesey mengeksplorasi tema konformitas, kebebasan, dan kewarassn dalam kritik tajam terhadap institusi mental.", gradient: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)" },
    { title: "The Stranger", author: "Albert Camus", genre: "Fiksi", year: 1942, rating: 8.7, desc: "Eksplorasi absurdisme dan alienasi. Camus menciptakan protagonis yang detached dalam kisah yang menantang konvensi moral dan mencari makna dalam dunia yang absurd.", gradient: "linear-gradient(135deg, #fdcbf1 0%, #e6dee9 100%)" },
    { title: "The Plague", author: "Albert Camus", genre: "Fiksi", year: 1947, rating: 8.8, desc: "Alegori tentang epidemi dan kondisi manusia. Camus mengeksplorasi tema solidaritas, pemberontakan, dan pencarian makna dalam menghadapi penderitaan kolektif.", gradient: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)" }
];

// Fungsi untuk mendapatkan class rating berdasarkan angka
function getRatingClass(rating) {
    return `rating-${Math.round(rating)}`;
}

// Fungsi untuk membuat HTML buku
function createBookHTML(book, isLarge = false) {
    const ratingClass = getRatingClass(book.rating);
    const cardClass = isLarge ? 'book-card book-card-large' : 'book-card book-card-full';
    
    return `
        <div class="${cardClass}">
            <div class="book-image">
                <div class="book-cover" style="background: ${book.gradient};">
                    <div class="book-title-cover">${book.title.toUpperCase()}</div>
                </div>
            </div>
            <div class="book-content">
                <div class="book-header">
                    <h2>${book.title}</h2>
                    <div class="book-meta">
                        <span class="rating ${ratingClass}">⭐ ${book.rating}</span>
                        <span class="genre">${book.genre}</span>
                        <span class="year">${book.year}</span>
                        <span class="author">${book.author}</span>
                    </div>
                </div>
                <p class="description">${book.desc}</p>
            </div>
        </div>
    `;
}

// Fungsi untuk render semua buku
function renderBooks() {
    const container = document.getElementById('bookContainer');
    let html = '';
    
    // Ambil hanya 40 buku pertama
    const booksToShow = booksData.slice(0, 60);
    
    // 2 buku pertama besar (row 1)
    html += createBookHTML(booksToShow[0], true);
    html += createBookHTML(booksToShow[1], true);
    
    // Sisanya 1 per row
    for (let i = 2; i < booksToShow.length; i++) {
        html += createBookHTML(booksToShow[i], false);
    }
    
    container.innerHTML = html;
}

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    renderBooks();
});
