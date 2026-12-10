const D='<svg viewBox="0 0 200 160" role="img" aria-label="';
const IL=[
D+'Ibu, Ayah, dan Anak"><rect x="26" y="26" width="46" height="46" fill="none" stroke="#8a7a70" stroke-width="3" stroke-dasharray="6 5"/><path d="M72 49H118M60 72v12q0 30 60 30" fill="none" stroke="#8a7a70" stroke-width="3" stroke-dasharray="6 5"/><path d="M140 66v34" stroke="#e8b339" stroke-width="8"/><circle cx="140" cy="46" r="22" fill="#e8b339"/><circle cx="140" cy="116" r="18" fill="#b3201a"/><g style="font:700 13px system-ui" text-anchor="middle"><text x="140" y="51" fill="#1b1412">Ibu</text><text x="140" y="121" fill="#fff3dc">Anak</text><text x="42" y="92" fill="#b8aa9c">Ayah</text></g></svg>',
D+'Buku terbuka dan bulan sabit"><circle cx="100" cy="30" r="14" fill="#e8b339"/><circle cx="106" cy="26" r="12" fill="#130f0e"/><path d="M100 62C84 52 52 52 36 62v62c16-10 48-10 64 0z" fill="#fff3dc"/><path d="M100 62c16-10 48-10 64 0v62c-16-10-48-10-64 0z" fill="#efe3cc"/><path d="M100 62v62" stroke="#b3201a" stroke-width="4"/><path d="M46 78c14-3 32-1 44 6M46 92c14-3 32-1 44 6M46 106c14-3 32-1 44 6M110 84c12-7 30-9 44-6M110 98c12-7 30-9 44-6M110 112c12-7 30-9 44-6" stroke="#b3201a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
D+'Tumpukan koin"><g fill="#e8b339" stroke="#130f0e" stroke-width="2"><ellipse cx="66" cy="124" rx="34" ry="11"/><ellipse cx="66" cy="110" rx="34" ry="11"/><ellipse cx="66" cy="96" rx="34" ry="11"/><ellipse cx="136" cy="124" rx="34" ry="11"/><ellipse cx="136" cy="110" rx="34" ry="11"/></g><path d="M101 70V38M101 56c-10 0-16-8-16-16 10 0 16 6 16 16zM101 48c10 0 16-8 16-16-10 0-16 6-16 16z" stroke="#fff3dc" stroke-width="3" fill="none" stroke-linejoin="round"/></svg>',
D+'Sosok mamak berpakaian adat"><rect x="46" y="8" width="108" height="144" rx="14" fill="#b3201a"/><path d="M58 152c0-34 18-52 42-52s42 18 42 52z" fill="#130f0e"/><circle cx="100" cy="82" r="22" fill="#eab08a"/><path d="M76 74c0-22 12-32 24-32s24 10 24 32c-10-8-38-8-48 0z" fill="#130f0e"/><path d="M80 50h40l-6-16H86z" fill="#130f0e"/></svg>',
D+'Rumah Gadang"><path d="M20 78Q44 68 46 22Q56 52 78 62L100 40L122 62Q144 52 154 22Q156 68 180 78Z" fill="#e8b339"/><rect x="34" y="78" width="132" height="50" fill="#b3201a"/><path d="M26 78h148l-8 12H34z" fill="#8a1712"/><path d="M50 92v60M84 92v60M118 92v60M152 92v60" stroke="#fff3dc" stroke-width="4"/><rect x="90" y="100" width="20" height="28" fill="#130f0e"/></svg>'];

const MI=[
 {src:"assets/materi-matrilineal.jpeg",alt:"Busana adat Minangkabau dalam sebuah prosesi"},
 {src:"assets/materi-harta-pusaka.jpeg",alt:"Perhiasan emas sebagai contoh harta pusaka"},
 {src:"assets/materi-harta-pencaharian.jpeg",alt:"Perempuan memanen padi di sawah"},
 {src:"assets/materi-keluarga-kaum.jpeg",alt:"Musyawarah keluarga di dalam Rumah Gadang"},
 {src:"assets/materi-rumah-gadang.jpeg",alt:"Rumah Gadang dengan latar Gunung Marapi"}
];
const photo=p=>`<img src="${p.src}" alt="${p.alt}">`;
// [nama, ikon, slug, label kartu, pengantar, [[judul, isi] x4], sumber]
const T=[
["Sistem Matrilineal","i0","matrilineal","Sistem Matrilineal","Sistem kekerabatan matrilineal merupakan ciri penting adat Minangkabau. Garis keturunan dan keanggotaan suku ditelusuri melalui pihak ibu.",[["Garis keturunan","Keturunan dihitung dari pihak ibu, sehingga anak menjadi bagian dari suku ibunya."],["Suku dan pernikahan","Orang sesuku dianggap seketurunan. Adat melarang menikah sesama suku, bahkan jika berbeda nagari, sehingga pernikahan dilakukan dengan orang di luar suku."],["Peran ayah","Secara tradisional ayah (urang sumando) dipandang sebagai tamu di rumah istri, sedangkan pembinaan kemenakan dipimpin mamak. Perannya menguat karena merantau, pengaruh Islam, dan pendidikan, tanpa mengubah sistem menjadi patrilineal."],["Kaum dan jurai","Kaum (dahulu disebut paruik) adalah kelompok seketurunan dari nenek perempuan yang sama. Jurai adalah pecahan dari kaum."]],"Munir (2015); Sukmawati (2019); Saputri dkk."],
["Harta Pusaka Tinggi dan Rendah","i1","pusaka","Harta Pusaka","Harta pusaka dibedakan menurut asal-usul dan cara mewariskannya. Pusaka tinggi dimiliki bersama oleh kaum, sedangkan pusaka rendah berasal dari pencaharian.",[["Pusaka tinggi","Harta kaum seperti sawah, ladang, rumah gadang, dan tanah ulayat yang diwariskan turun-temurun dari mamak kepada kemenakan."],["Hak kelola, bukan milik pribadi","Mamak memelihara dan kemenakan perempuan memanfaatkan. Hasil garapan (ganggam bauntuak) menjadi milik pengelola, tetapi tanahnya tetap milik kaum."],["Dijual atau digadai","Pada prinsipnya tidak boleh. Pengecualian hanya keadaan mendesak: rumah gadang rusak, gadis dewasa belum menikah, pengurusan jenazah, atau pengangkatan penghulu, dengan persetujuan kaum, mamak kepala waris, dan penghulu."],["Pusaka rendah","Umumnya harta hasil pencaharian yang dimiliki penuh dan diwariskan kepada anak menurut hukum waris Islam. Istilahnya dapat berbeda antardaerah, dan jika terus dijaga lintas generasi dapat menjadi pusaka tinggi."]],"Afdillah dkk. (2024); Haron & Hanifuddin (2012); Sukmawati (2019)"],
["Harta Pencaharian","i2","pencaharian","Harta Pencaharian","Harta pencaharian diperoleh dari usaha sendiri atau usaha suami istri, dan dibedakan dari harta warisan kaum.",[["Hasil usaha","Diperoleh dari pekerjaan atau usaha, bukan dari warisan kaum secara turun-temurun."],["Harta sepencarian","Harta yang diperoleh suami istri selama perkawinan dibagi dua jika bercerai, tanpa melibatkan bagian kaum."],["Harta bawaan dan tepatan","Harta yang dibawa suami dari kaumnya kembali kepada kaumnya, sedangkan harta turun-temurun kaum istri tetap tinggal saat bercerai."],["Asal-usul harta","Istilah ini berkembang bersama ekonomi uang dan pengaruh Islam. Pembagiannya perlu menelusuri riwayat harta dan ketentuan setempat."]],"Haron & Hanifuddin (2012); Afdillah dkk. (2024)"],
["Keluarga dan Kaum","i3","kaum","Keluarga dan Kaum","Kehidupan kaum dijalankan bersama. Mamak, penghulu, dan musyawarah memiliki peran penting dalam urusan adat.",[["Mamak","Saudara laki-laki ibu yang membimbing dan melindungi kemenakan, serta berkewajiban menjaga dan menambah harta pusaka."],["Penghulu","Pemimpin kaum bergelar datuak yang menjaga adat dan memimpin musyawarah."],["Musyawarah","Urusan penting seperti pernikahan kemenakan dan pengelolaan harta dibahas bersama anggota kaum."],["Sehina semalu","Anggota kaum senasib: kabar baik dan buruk ditanggung bersama, dan malu seorang menjadi malu bersama."]],"Munir (2015); Sukmawati (2019); Saputri dkk."],
["Rumah Gadang dan Nilai Budaya","i4","rumah-gadang","Rumah Gadang","Rumah Gadang adalah rumah adat Minangkabau dengan atap gonjong yang menjadi lambang identitas dan kebersamaan.",[["Atap gonjong","Dikenal menyerupai tanduk kerbau. Pantun adat juga mengibaratkannya dengan rebung, anting yang disambar burung, dan elang yang membentangkan sayap."],["Rumah panggung","Rumah panggung kayu berbentuk persegi panjang. Jumlah lanjar (ruas) menentukan jenisnya, seperti lipek pandan, balah bubuang, dan gajah maharam."],["Pusat kehidupan kaum","Dihuni keluarga besar garis ibu dan menjadi tempat musyawarah serta upacara. Perempuan bersuami mendapat kamar, sedangkan laki-laki dewasa sering tidur di surau."],["Gadang karena fungsi","Disebut gadang bukan karena ukurannya, melainkan karena fungsinya sebagai lambang kaum dan pusat kehidupan."]],"Muhdaliha (2022); Sukmawati (2019)"]];
// [topik, soal, jawaban benar, salah1, salah2, salah3, penjelasan]
const Q=[
[0,"Garis keturunan masyarakat Minangkabau ditarik dari pihak…","Ibu","Ayah","Kakek dari pihak ayah","Mamak","Minangkabau menganut sistem matrilineal: keturunan mengikuti garis ibu."],
[0,"Pernikahan sesama suku dalam adat Minangkabau pada umumnya…","Dilarang adat karena dianggap masih seketurunan","Dianjurkan agar suku tetap murni","Diwajibkan bagi semua pemuda","Hanya boleh bagi penghulu","Orang sesuku dianggap seketurunan, sehingga adat melarang menikah sesama suku, bahkan jika berbeda nagari."],
[0,"Sebutan bagi suami yang tinggal atau berperan di keluarga istrinya adalah…","Urang sumando","Mamak kepala waris","Penghulu kaum bergelar datuak","Kemenakan dari pihak ibu","Secara tradisional urang sumando dipandang sebagai tamu di rumah istri; perannya menguat belakangan tanpa mengubah sistem matrilineal."],
[0,"Siapa yang meneruskan garis keturunan suku dalam keluarga?","Anak perempuan","Anak laki-laki tertua","Ayah","Tetangga","Suku diturunkan lewat ibu, sehingga anak perempuan meneruskan garis keturunan."],
[1,"Apa ciri umum harta pusaka tinggi dalam adat Minangkabau?","Harta kaum yang diwariskan turun-temurun","Barang yang pasti milik satu orang saja","Harta yang selalu dibeli kemarin","Penghasilan harian yang langsung habis","Harta pusaka tinggi umumnya merupakan harta kaum yang diwariskan antargenerasi menurut adat."],
[1,"Dalam keadaan apa harta pusaka tinggi boleh digadai atau dijual?","Hanya dalam keadaan mendesak, dengan persetujuan kaum","Ketika harga tanah sedang naik dan ada pembeli yang berminat","Ketika seorang anggota ingin memiliki tanah itu sendiri","Ketika ada anggota yang ingin membeli kendaraan baru","Pada prinsipnya tidak boleh. Pengecualian hanya untuk keadaan mendesak (rumah gadang rusak, gadis dewasa belum menikah, pengurusan jenazah, atau pengangkatan penghulu) dengan persetujuan kaum, mamak kepala waris, dan penghulu."],
[1,"Pusaka rendah umumnya dipahami sebagai…","Harta hasil pencaharian yang diwariskan kepada anak","Harta kaum yang diwariskan dari nenek moyang kepada kemenakan","Tanah ulayat nagari yang dikelola bersama seluruh kaum","Harta yang hanya boleh dikelola oleh mamak kepala waris","Dalam pemahaman umum, pusaka rendah berasal dari pencaharian orang tua yang diwariskan kepada anak; penerapannya dapat mengikuti ketentuan setempat."],
[1,"Harta pusaka tinggi pada umumnya…","Tidak boleh dijual atau digadai sembarangan","Boleh dijual kapan saja","Dibagi rata kepada semua anak","Menjadi milik ayah","Pusaka tinggi hanya boleh dilepas dalam keadaan mendesak dengan persetujuan kaum, mamak kepala waris, dan penghulu."],
[2,"Harta pencaharian adalah…","Harta hasil pekerjaan atau usaha sendiri","Harta turun-temurun yang dimiliki bersama oleh kaum","Gelar adat yang diwariskan kepada kemenakan laki-laki","Tanah ulayat yang dikuasai oleh nagari","Harta pencaharian berasal dari hasil kerja atau usaha, bukan warisan kaum."],
[2,"Ketika membicarakan pewarisan harta pencaharian, keluarga sebaiknya…","Memeriksa riwayat harta dan ketentuan yang berlaku","Mengabaikan semua bukti kepemilikan agar cepat selesai","Menyerahkan semuanya kepada tetangga yang paling dekat","Menjual semua harta lebih dulu lalu membagi uangnya","Asal-usul harta harus jelas agar pembagiannya adil dan sesuai aturan."],
[2,"Jika suami istri bercerai, harta sepencarian umumnya…","Dibagi dua antara suami dan istri","Seluruhnya menjadi milik mamak","Seluruhnya jatuh kepada kaum istri","Dikembalikan hanya kepada kaum suami","Harta yang diperoleh suami istri selama perkawinan dibagi dua tanpa melibatkan bagian kaum."],
[2,"Harta pencaharian yang diwariskan kepada anak kemudian dikenal sebagai…","Pusaka rendah","Pusaka tinggi","Harta ulayat","Harta sumbangan","Dalam pemahaman umum, harta pencaharian yang diwariskan kepada anak disebut pusaka rendah."],
[3,"Dalam adat Minangkabau, mamak adalah…","Saudara laki-laki ibu yang membimbing kemenakan","Suami dari bibi di pihak ayah yang tinggal serumah","Orang yang tidak memiliki hubungan keluarga dengan kaum","Guru yang mengajar di surau kampung","Mamak adalah saudara laki-laki ibu dan secara adat dapat membimbing kemenakan serta terlibat dalam urusan kaum."],
[3,"Pemimpin kaum yang bergelar datuak disebut…","Penghulu","Urang sumando","Kemenakan","Anak daro","Penghulu memimpin kaum dan mewakilinya dalam urusan adat."],
[3,"Keputusan penting dalam kaum diambil melalui…","Musyawarah untuk mufakat","Keputusan satu orang saja","Undian","Suara terbanyak tanpa diskusi","Musyawarah adalah dasar pengambilan keputusan dalam kehidupan masyarakat Minangkabau."],
[3,"Kemenakan bagi seorang mamak adalah…","Anak dari saudara perempuannya","Ayah dari ibu seorang mamak","Pemimpin nagari yang dipilih kaum","Tamu kehormatan di rumah gadang","Kemenakan adalah anak saudara perempuan, yang dibimbing oleh mamaknya."],
[4,"Atap bergonjong Rumah Gadang melengkung menyerupai…","Tanduk kerbau","Sirip ikan","Payung terbuka","Daun pisang","Bentuk gonjong dikenal menyerupai tanduk kerbau."],
[4,"Bentuk umum Rumah Gadang adalah…","Rumah panggung berbahan kayu","Rumah beton bertingkat dengan atap datar","Rumah tanpa tiang yang langsung di tanah","Rumah apung di atas sungai","Rumah Gadang berupa rumah panggung kayu dengan atap gonjong."],
[4,"Rumah Gadang pada umumnya dihuni oleh…","Keluarga besar dari garis keturunan ibu","Satu keluarga kecil dari garis ayah","Hanya penghulu","Hanya tamu","Rumah Gadang adalah rumah keluarga besar menurut garis ibu."],
[4,"Rumah Gadang disebut gadang terutama karena…","Fungsinya sebagai lambang kaum dan pusat kehidupan","Ukuran bangunannya yang selalu sangat besar dan megah","Jumlah pintu dan jendelanya yang sangat banyak","Biaya pembangunannya yang sangat mahal","Gadang bermakna besar karena fungsinya yang esensial, bukan sekadar ukuran fisik."]];
const QI={
 0:{src:"assets/kuis-garis-keturunan-1.jpeg",alt:"Rombongan perempuan Minangkabau mengenakan busana adat"},
 1:{src:"assets/kuis-pernikahan-adat.jpeg",alt:"Pasangan mengenakan busana adat dalam upacara pernikahan"},
 2:{src:"assets/kuis-garis-keturunan-2.jpeg",alt:"Perempuan Minangkabau mengenakan pakaian adat berwarna merah"},
 3:{src:"assets/kuis-kaum-adat.jpeg",alt:"Rombongan keluarga Minangkabau mengenakan pakaian adat"},
 4:{src:"assets/kuis-ciri-pusaka-tinggi.jpeg",alt:"Petani memanen padi di sawah sebagai gambaran harta pusaka kaum"},
 5:{src:"assets/kuis-pusaka-tinggi.jpeg",alt:"Rumah Gadang dan hamparan sawah di kawasan Minangkabau"},
 6:{src:"assets/kuis-harta-pusaka.jpeg",alt:"Koin emas sebagai gambaran harta pusaka"},
 7:{src:"assets/materi-harta-pusaka.jpeg",alt:"Perhiasan emas sebagai contoh harta pusaka"},
 8:{src:"assets/kuis-harta-pencaharian-hasil.jpeg",alt:"Keluarga mengumpulkan hasil panen sebagai gambaran harta pencaharian"},
 9:{src:"assets/kuis-harta-pencaharian-pasar-2.jpeg",alt:"Kegiatan jual beli hasil bumi di pasar"},
 10:{src:"assets/kuis-mata-pencaharian-panen.jpeg",alt:"Perempuan memetik hasil perkebunan di ladang"},
 11:{src:"assets/materi-harta-pencaharian.jpeg",alt:"Perempuan memanen hasil kebun sebagai harta pencaharian"},
 12:{src:"assets/kuis-mamak.jpeg",alt:"Para mamak dan pemuka adat duduk bersama dalam musyawarah"},
 13:{src:"assets/kuis-penghulu.jpeg",alt:"Para penghulu berkumpul dalam acara adat"},
 14:{src:"assets/kuis-musyawarah.jpeg",alt:"Para laki-laki bermusyawarah di dalam rumah"},
 15:{src:"assets/kuis-musyawarah-kaum.jpeg",alt:"Para pemuka adat duduk bermusyawarah"},
 16:{src:"assets/kuis-atap-gonjong.jpeg",alt:"Detail atap bergonjong pada Rumah Gadang"},
 17:{src:"assets/kuis-bentuk-rumah-gadang.jpeg",alt:"Rumah Gadang berpanggung dengan atap gonjong di Minangkabau"},
 18:{src:"assets/kuis-rumah-gadang-keluarga.jpeg",alt:"Deretan Rumah Gadang di tengah persawahan"},
 19:{src:"assets/materi-rumah-gadang.jpeg",alt:"Rumah Gadang dengan latar Gunung Marapi"}
};

const $=s=>document.querySelector(s),V=[...document.querySelectorAll(".v")],R=document.documentElement;
const rk=s=>s>=90?["Penghulu Budaya","Luar biasa! Pemahamanmu tentang adat Minangkabau sangat baik."]:s>=70?["Pandeka Nagari","Kuat sekali. Tinggal beberapa hal lagi untuk jadi penghulu budaya."]:s>=40?["Anak Nagari","Bagus, kamu sudah mengenal dasarnya. Baca materi lalu coba lagi."]:["Perantau Baru","Tidak apa-apa, setiap perantau mulai dari langkah pertama. Pelajari materi, lalu coba lagi."];
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const G={"mamak":"Saudara laki-laki ibu yang membimbing kemenakan dan terlibat dalam urusan kaum.","kemenakan":"Anak dari saudara perempuan, bagi seorang mamak.","urang sumando":"Suami yang datang ke rumah keluarga istri melalui perkawinan.","sumando":"Suami yang datang ke rumah keluarga istri melalui perkawinan.","penghulu":"Pemimpin kaum yang bergelar datuak.","datuak":"Gelar adat penghulu, diwariskan kepada kemenakan laki-laki.","kaum":"Kelompok seketurunan dari satu nenek perempuan; dahulu disebut paruik.","paruik":"Satuan keturunan dari satu nenek, kini disebut kaum.","jurai":"Pecahan dari kaum.","suku":"Kelompok besar seketurunan dari garis ibu, gabungan beberapa kaum.","pusaka tinggi":"Harta kaum yang diwariskan turun-temurun dan dikelola bersama.","pusaka rendah":"Umumnya harta hasil pencaharian yang diwariskan kepada anak.","ganggam bauntuak":"Hak memakai dan memungut hasil harta kaum yang dibagikan kepada tiap anggota.","ulayat":"Wilayah tanah milik bersama kaum atau nagari.","nagari":"Wilayah adat setingkat desa di Minangkabau.","matrilineal":"Sistem keturunan yang ditarik dari pihak ibu.","gonjong":"Puncak atap Rumah Gadang yang melengkung.","lanjar":"Ruas ruang Rumah Gadang yang berjajar dari depan ke belakang.","surau":"Tempat mengaji, belajar adat, dan tidur laki-laki dewasa.","musyawarah":"Pembahasan bersama untuk mencapai mufakat."};
const GR=new RegExp("\\b("+Object.keys(G).sort((a,b)=>b.length-a.length).join("|")+")\\b","gi");
const gl=s=>{const seen={};return s.replace(GR,m=>{const k=m.toLowerCase();if(seen[k])return m;seen[k]=1;return `<abbr class="gl" tabindex="0" data-d="${G[k]}">${m}</abbr>`})};
let S=null,first=true,via=0;

function mk(t){const pool=t==null?Q:t==="w"?S.log.filter(x=>!x.ok).map(x=>x.r):Q.filter(r=>r[0]===t);return{t,t0:Date.now(),q:sh(pool).slice(0,t==null?20:pool.length).map(r=>({r,o:sh([2,3,4,5])})),i:0,c:0,done:false,fin:false,log:[]}}
function persist(){try{if(!S||S.fin){localStorage.removeItem("jwm_quiz");return}ls.set("jwm_quiz",JSON.stringify({ts:Date.now(),t:S.t,t0:S.t0,i:S.i,c:S.c,done:S.done,pk:S.pk,pok:S.pok,q:S.q.map(x=>[Q.indexOf(x.r),x.o]),lg:S.log.map(x=>[Q.indexOf(x.r),x.j])}))}catch(e){}}
function restore(){try{const d=JSON.parse(ls.get("jwm_quiz")||"null");if(!d||Date.now()-d.ts>432e5)return;const q=d.q.map(([n,o])=>({r:Q[n],o}));if(q.some(x=>!x.r))return;const log=d.lg.map(([n,j])=>{const r=Q[n];return{t:r[0],q:r[1],you:r[j],ans:r[2],ok:j===2,e:r[6],r,j}});S={t:d.t,t0:d.t0,q,i:d.i,c:d.c,done:d.done,pk:d.pk,pok:d.pok,fin:false,log}}catch(e){}}
function confetti(){const c=document.createElement("canvas");c.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40";document.body.appendChild(c);const x=c.getContext("2d");c.width=innerWidth;c.height=innerHeight;const cl=["#e8b339","#b3201a","#fff3dc","#8a1712"],P=Array.from({length:130},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.6,w:6+Math.random()*6,h:8+Math.random()*8,vx:-1.5+Math.random()*3,vy:2+Math.random()*3.5,r:Math.random()*6,vr:-.2+Math.random()*.4,c:cl[Math.random()*4|0]}));let t=0;(function f(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()});if(++t<190)requestAnimationFrame(f);else c.remove()})()}
function pop(sc){const g=$(".score-ring"),n=$("#score-value");if(matchMedia("(prefers-reduced-motion:reduce)").matches){g.style.setProperty("--score",sc+"%");n.textContent=sc}else{requestAnimationFrame(()=>requestAnimationFrame(()=>g.style.setProperty("--score",sc+"%")));const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1000);n.textContent=Math.round(sc*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)}if(sc>=90)confetti()}
function share(){const N=S.q.length,sc=Math.round(S.c/N*100),rn=rk(sc)[0],c=document.createElement("canvas");c.width=c.height=1080;const x=c.getContext("2d"),g=x.createLinearGradient(0,0,0,1080);g.addColorStop(0,"#8a1712");g.addColorStop(1,"#130f0e");x.fillStyle=g;x.fillRect(0,0,1080,1080);x.fillStyle="#e8b339";for(let i=0;i<27;i++){x.beginPath();x.moveTo(i*40,0);x.lineTo(i*40+20,28);x.lineTo(i*40+40,0);x.fill();x.beginPath();x.moveTo(i*40,1080);x.lineTo(i*40+20,1052);x.lineTo(i*40+40,1080);x.fill()}
x.strokeStyle="#e8b339";x.lineWidth=4;x.strokeRect(60,70,960,940);x.textAlign="center";x.fillStyle="#fff3dc";x.font="46px Georgia,serif";x.fillText("Jelajah Warisan Minangkabau",540,190);x.lineWidth=26;x.lineCap="round";x.strokeStyle="rgba(255,243,220,.18)";x.beginPath();x.arc(540,480,200,0,7);x.stroke();x.strokeStyle="#e8b339";x.beginPath();x.arc(540,480,200,-Math.PI/2,-Math.PI/2+Math.PI*2*sc/100);x.stroke();x.fillStyle="#fff3dc";x.font="150px Georgia,serif";x.fillText(sc,540,525);x.font="30px system-ui,sans-serif";x.fillText(S.c+" dari "+N+" benar",540,580);x.fillStyle="#e8b339";x.font="bold 84px Georgia,serif";x.fillText(rn,540,790);x.fillStyle="#fff3dc";x.font="30px system-ui,sans-serif";x.fillText("Kuis Adat dan Warisan Minangkabau",540,860);x.fillText("Waktu "+Math.floor(S.dur/60)+" menit "+S.dur%60+" detik",540,910);
const u=c.toDataURL("image/png");$("#shr").innerHTML=`<p style="font:14px/1.6 var(--sf);margin:18px 0 8px">Tekan lama (ponsel) atau klik kanan (komputer) pada gambar untuk menyimpannya.</p><img alt="Kartu skor ${sc}, ${rn}" src="${u}" style="max-width:min(360px,100%);border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.3)"><p><a class="lnk" download="skor-kuis-minangkabau.png" href="${u}">Unduh gambar</a></p>`;c.toBlob(b=>{try{const f=new File([b],"skor.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],text:"Skor saya "+sc+" ("+rn+") di Jelajah Warisan Minangkabau"}).catch(()=>{})}catch(e){}})}
function start(t){S=mk(t);go("kuis")}
function go(n){location.hash==="#"+n?route():location.hash=n}

function route(){
 let n=location.hash.slice(1),ct=0;
 if(n.startsWith("materi-")){ct=Math.max(0,T.findIndex(t=>t[2]===n.slice(7)));n="materi"}
 else if(n==="materi")n="materi";
 if(!V.some(v=>v.id===n))n="beranda";
 if(n==="kuis")via=1;else if(n!=="materi")via=0;
 if(n==="kuis"&&(!S||S.fin))S=mk(null);
 if(n==="hasil"&&(!S||!S.fin))n="beranda";
 V.forEach(v=>v.hidden=v.id!==n);
 document.body.classList.toggle("showing-result",n==="hasil");
 if(n==="kuis")draw();if(n==="hasil")res();if(n==="materi")mat(ct);
 scrollTo(0,0);
 if(!first){const h=$("#"+n+" h1,#"+n+" h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
 first=false;
}

function mat(i){
 const t=T[i];
 $("#mp").innerHTML=`${via&&S&&!S.fin?"":`<a class="bk" href="#beranda">← Kembali ke beranda</a>`}${via&&S&&!S.fin?`<a class="btn b1" href="#kuis" style="padding:6px 14px;margin:0 0 22px ${via?0:10}px">▶ Lanjutkan kuis (soal ${S.i+1} dari ${S.q.length})</a>`:""}
 <div class="mh"><div class="pic">${photo(MI[i])}</div><div><h1>${t[0]}</h1><p>${gl(t[4])}</p>
 <button class="btn rd" type="button" data-q="${i}">Mulai kuis ${t[0]} (${Q.filter(r=>r[0]===i).length} soal)</button><button class="btn ol" type="button" data-q="r">Kuis acak semua kategori</button></div></div>
 <div class="pts">${t[5].map(p=>`<div class="pt"><h3>${p[0]}</h3><p>${gl(p[1])}</p></div>`).join("")}</div>
 <p class="src">Sumber: ${t[6]}. Daftar lengkap ada di halaman <a href="#sumber">Sumber Materi</a>.</p><p class="sub">Jelajahi kategori lain</p><div class="chips">${T.map((x,k)=>k===i?"":`<a href="#materi-${x[2]}">${x[0]}</a>`).join("")}</div>`;
}

function mark(){
 const it=S.q[S.i],ok=S.pok,tp=T[it.r[0]];
 [...$("#ops").children].forEach((b,i)=>{const j=it.o[i];
  if(j===2){b.classList.add("ok");b.lastChild.textContent="✓ Benar"}
  else if(i===S.pk){b.classList.add("no");b.lastChild.textContent="✕ Keliru"}});
 const fb=$("#fb");fb.hidden=false;fb.className="fb "+(ok?"ok":"no");
 fb.innerHTML=(ok?`<strong>Benar!</strong><br>`:`<strong>Kurang tepat.</strong><br>Jawaban yang benar: ${it.r[2]}. `)+gl(it.r[6])+` <a href="#materi-${tp[2]}">Baca materinya →</a>`;
 $("#nx").disabled=false;
}
function dots(){$("#dots").innerHTML=S.q.map((_,i)=>`<i class="${i<S.log.length?(S.log[i].ok?"ok":"no"):i===S.i?"cur":""}"></i>`).join("")}
function draw(){
 persist();
 const it=S.q[S.i],N=S.q.length,t=T[it.r[0]];
 $("#qn").textContent=`Soal ${S.i+1} dari ${N}`;$("#qs").textContent=`Benar: ${S.c}`;
 $("#qt").textContent=t[0];$("#qq").textContent=it.r[1];$("#qp").innerHTML=photo(QI[Q.indexOf(it.r)]||MI[it.r[0]]);
 $("#ops").innerHTML=it.o.map((j,k)=>`<button class="op" type="button" data-k="${k}"><b>${"ABCD"[k]}</b><span>${it.r[j]}</span><em></em></button>`).join("");
 const fb=$("#fb");fb.hidden=true;fb.className="fb";fb.innerHTML="";
 const nx=$("#nx");nx.disabled=true;nx.textContent=S.i===N-1?"Selesai":"Next";
 $("#pb").style.width=((S.i+(S.done?1:0))/N*100)+"%";
 if(S.done)mark();
 dots();
}
function pick(k){
 if(!S||S.done)return;S.done=true;
 const it=S.q[S.i],ok=it.o[k]===2;
 S.pk=k;S.pok=ok;if(ok)S.c++;
 S.log.push({t:it.r[0],q:it.r[1],you:it.r[it.o[k]],ans:it.r[2],ok,e:it.r[6],r:it.r,j:it.o[k]});
 $("#qs").textContent=`Benar: ${S.c}`;$("#pb").style.width=((S.i+1)/S.q.length*100)+"%";
 mark();dots();persist();$("#nx").focus();
}

function nxt(){
 if(!S||!S.done)return;
 if(S.i===S.q.length-1){S.fin=true;persist();S.dur=Math.round((Date.now()-S.t0)/1000);go("hasil")}else{S.i++;S.done=false;draw()}
}

function res(){
 const N=S.q.length,sc=Math.round(S.c/N*100),[rn,msg]=rk(sc);const key="jwm_best_"+(S.t==null?"r":S.t),w=S.t==="w";
 if(!w&&!S.saved){S.prev=+ls.get(key)||0;S.best=Math.max(S.prev,sc);ls.set(key,S.best);S.saved=1}
 const bt=w?"Ulangan soal yang salah tidak dihitung sebagai skor terbaik.":sc>=S.best?`Skor ini adalah yang terbaik sejauh ini: ${sc}`:`Skor terbaikmu sejauh ini: ${S.best}`;
 const cat=T.map((t,i)=>{const l=S.log.filter(x=>x.t===i),c=l.filter(x=>x.ok).length;return l.length?`<div class="cat"><span>${t[0]}</span><div class="bar"><i style="width:${c/l.length*100}%"></i></div><b>${c}/${l.length}</b></div>`:""}).join("");
 const bad=S.log.filter(x=>!x.ok);
 const reviews=bad.length?bad.map(x=>{const t=T[x.t];return `<article class="answer-review"><h3>${x.q}</h3><p class="answer-wrong"><b>Jawabanmu</b><span>${x.you}</span></p><p class="answer-correct"><b>Jawaban yang benar</b><span>${x.ans}</span></p><p class="answer-explanation">${gl(x.e)}</p><a class="material-link" href="#materi-${t[2]}">Pelajari materi: ${t[0]} →</a></article>`}).join(""):`<p class="perfect-review"><strong>Semua jawaban benar!</strong> Pertahankan pemahamanmu tentang adat Minangkabau.</p>`;
 const headline=sc>=90?"Luar biasa!":sc>=70?"Hebat, teruskan!":sc>=40?"Terus berkembang!":"Ayo belajar lagi!";
 $("#hs").innerHTML=`<div class="result-page">
  <section class="result-card" aria-labelledby="result-title">
   <p class="result-eyebrow">Perjalanan selesai</p>
   <div class="result-medal" aria-hidden="true">✦</div>
   <h2 class="result-title" id="result-title">${headline}</h2>
   <p class="result-message">${msg}</p>
   <div class="score-ring" style="--score:0%" role="img" aria-label="Skor ${sc} dari 100"><div class="score-center"><span id="score-value">0</span><small>Skor</small></div></div>
   <div class="score-stats" aria-label="Ringkasan jawaban">
    <div><strong>${S.c}</strong><span>Jawaban benar</span></div>
    <div><strong>${N-S.c}</strong><span>Jawaban salah</span></div>
    <div><strong>${N}</strong><span>Total soal</span></div>
   </div>
   <div class="earned-rank"><span>Gelar yang diraih</span><strong>${rn}</strong></div>
   <p class="result-thanks">Terima kasih telah menjelajahi warisan budaya Minangkabau!</p>
   <p class="result-meta"><strong>${bt}</strong><span>Waktu: ${Math.floor(S.dur/60)} menit ${S.dur%60} detik</span></p>
   <div class="result-actions"><button class="btn result-retry" type="button" data-q="r">Coba lagi</button><a class="btn result-home" href="#beranda">Kembali ke Beranda</a></div>
   <div class="result-secondary">${bad.length?`<button class="lnk" type="button" data-q="w">Ulangi soal yang salah (${bad.length})</button>`:""}<button class="lnk" type="button" id="shb">Bagikan skor</button></div>
   <div id="shr"></div>
  </section>
  <div class="result-reviews">
   <details class="result-fold" open><summary>Hasil per kategori</summary><div class="category-results">${cat||`<p>Belum ada hasil kategori untuk sesi ini.</p>`}</div></details>
   <details class="result-fold" open><summary>Ulasan materi <span>${bad.length?`${bad.length} perlu dipelajari`:"tuntas"}</span></summary><div class="answer-reviews">${reviews}</div></details>
  </div>
 </div>`;pop(sc);
}

/* tema */
const eff=()=>R.dataset.theme||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light");
const SUN='<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',MOON='<svg class="i" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';const ico=()=>{$("#ti").innerHTML=eff()==="dark"?SUN:MOON};
const sv=ls.get("jwm_theme");if(sv==="dark"||sv==="light")R.dataset.theme=sv;ico();
$("#th").onclick=()=>{const n=eff()==="dark"?"light":"dark";R.dataset.theme=n;ls.set("jwm_theme",n);ico()};
const setNavCurrent=()=>{$("#nv").querySelectorAll("a").forEach(a=>{if(a.hash===(location.hash||"#beranda"))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")})};
setNavCurrent();addEventListener("hashchange",setNavCurrent);
$("#sk").onclick=()=>$("#main").focus();
$("#up").onclick=()=>scrollTo({top:0});
const welcome=$("#welcome");
$("#welcome-start").onclick=()=>welcome.close();
$("#welcome-close").onclick=()=>welcome.close();
welcome.addEventListener("close",()=>document.body.classList.remove("welcome-open"));
addEventListener("scroll",()=>{const h=R.scrollHeight-innerHeight,y=scrollY;$("#rp").style.width=(h>0?y/h*100:0)+"%";$("#up").hidden=y<400},{passive:true});

/* event */
$("#cards").innerHTML=T.map(t=>`<a class="card" href="#materi-${t[2]}"><svg class="i"><use href="#${t[1]}"/></svg>${t[3]}</a>`).join("");
document.addEventListener("click",e=>{
 const c=e.target.closest("[data-q],.op,#nx,#shb");if(!c)return;
 if(c.dataset.q!=null){const q=c.dataset.q;start(q==="r"?null:q==="w"?"w":+q)}
 else if(c.classList.contains("op"))pick(+c.dataset.k);
 else if(c.id==="nx")nxt();
 else if(c.id==="shb")share();
});
document.addEventListener("keydown",e=>{
 if(location.hash!=="#kuis"||e.ctrlKey||e.metaKey||e.altKey)return;
 const k=e.key.toLowerCase(),i="abcd".indexOf(k)+1||"1234".indexOf(k)+1;
 if(k.length===1&&i>0)pick(i-1);
 else if(e.key==="Enter"&&e.target.tagName!=="BUTTON")nxt();
});
const HOME_FACT_IMAGES=["assets/rumah-gadang.jpeg","assets/materi-rumah-gadang.jpeg","assets/kuis-rumah-gadang-keluarga.jpeg"];
const homeFact=$("#beranda .home-fact");
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
 HOME_FACT_IMAGES.slice(1).forEach(src=>{const image=new Image();image.src=src});
 let homeFactImageIndex=0;
 setInterval(()=>{
  homeFact.classList.add("is-changing");
  setTimeout(()=>{
   homeFactImageIndex=(homeFactImageIndex+1)%HOME_FACT_IMAGES.length;
   homeFact.style.setProperty("--home-fact-image",`url("${HOME_FACT_IMAGES[homeFactImageIndex]}")`);
   homeFact.classList.remove("is-changing");
  },1000);
 },4000);
}
const FK=["Minangkabau dikenal sebagai salah satu masyarakat matrilineal terbesar di dunia.","Rumah Gadang disebut gadang bukan karena ukurannya, melainkan karena fungsinya sebagai pusat kehidupan kaum.","Orang sesuku dianggap seketurunan, sehingga adat melarang mereka saling menikah.","Pusaka tinggi pada prinsipnya tidak boleh dijual, kecuali dalam keadaan mendesak dan dengan persetujuan kaum.","Secara tradisional laki-laki dewasa belajar mengaji, adat, dan silat di surau.","Pantun adat mengibaratkan atap gonjong seperti rebung yang baru tumbuh."];let fi=0;
function fact(){const e=$("#fct");e.classList.add("o");setTimeout(()=>{e.innerHTML="<span><b style='color:var(--y)'>Tahukah kamu?</b> "+FK[fi++%FK.length]+"</span>";e.classList.remove("o")},matchMedia("(prefers-reduced-motion:reduce)").matches?0:350)}
$("#next-fact").onclick=fact;
function bestChip(){const b=+ls.get("jwm_best_r")||0,e=$("#bst");e.hidden=!b;if(b)e.textContent="Skor terbaikmu: "+b+" \u00b7 "+rk(b)[0]}
fact();setInterval(fact,7000);bestChip();addEventListener("hashchange",()=>{if(!location.hash||location.hash==="#beranda")bestChip()});
const glpos=e=>{const g=e.target.closest&&e.target.closest(".gl");if(g)g.classList.toggle("r",g.getBoundingClientRect().left>innerWidth/2)};document.addEventListener("mouseover",glpos);document.addEventListener("focusin",glpos);
restore();
const initialHash=location.hash;
if(!initialHash)history.replaceState(null,"",location.pathname+location.search+"#beranda");
addEventListener("hashchange",route);route();
if(!initialHash||initialHash==="#beranda"){
 document.body.classList.add("welcome-open");
 welcome.showModal();
}
