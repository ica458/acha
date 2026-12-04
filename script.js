const materials = [
 {id:1,category:"Farmakologi",icon:"💊",title:"Pengantar Farmakologi",desc:"Mengenal pengertian obat, farmakologi, dan istilah dasar.",sections:[["Apa itu farmakologi?","Farmakologi adalah ilmu yang mempelajari obat, termasuk asal, sifat, cara kerja, manfaat, dan efeknya pada makhluk hidup."],["Istilah dasar","Obat: zat yang digunakan untuk pencegahan, pengobatan, atau membantu diagnosis sesuai ketentuan. Efek terapi: efek yang diharapkan. Efek samping: efek lain yang dapat muncul selain efek utama."],["Hal yang perlu diingat","Penggunaan obat harus mengikuti aturan dan informasi resmi. Jangan menentukan pilihan atau dosis obat sendiri tanpa arahan tenaga kesehatan yang berwenang."]]},
 {id:2,category:"Farmakologi",icon:"🧾",title:"Penggolongan Obat",desc:"Mengenal kelompok obat dan penandaan pada kemasan.",sections:[["Mengapa obat digolongkan?","Penggolongan membantu membedakan aturan penyerahan, penggunaan, dan pengawasan obat."],["Kelompok yang dipelajari","Dalam pembelajaran dasar, siswa dapat mengenal obat bebas, obat bebas terbatas, obat keras, serta kelompok khusus seperti narkotika dan psikotropika."],["Perhatikan penandaan","Pelajari simbol dan keterangan pada kemasan melalui buku atau sumber resmi BPOM. Penandaan bukan pengganti membaca aturan pakai dan informasi produk."]]},
 {id:3,category:"Farmakologi",icon:"🫀",title:"Farmakokinetika Dasar",desc:"Memahami perjalanan obat di dalam tubuh melalui ADME.",sections:[["Empat proses ADME","Absorpsi: proses masuknya obat ke sirkulasi. Distribusi: penyebaran obat ke jaringan. Metabolisme: perubahan kimia obat di dalam tubuh. Ekskresi: pengeluaran obat atau hasil metabolisme."],["Mengapa penting?","ADME membantu menjelaskan mengapa setiap obat memiliki karakteristik kerja dan lama keberadaan di tubuh yang berbeda."],["Ingat","Pembahasan ini adalah konsep dasar. Keputusan terapi dan dosis merupakan kewenangan tenaga kesehatan sesuai kompetensinya."]]},
 {id:4,category:"Farmasetika",icon:"🧴",title:"Bentuk Sediaan Obat",desc:"Mengenal bentuk padat, cair, semi-padat, dan sediaan khusus.",sections:[["Sediaan padat","Contohnya tablet, kapsul, serbuk, dan granul."],["Sediaan cair dan semi-padat","Contoh sediaan cair antara lain larutan, suspensi, dan emulsi. Contoh semi-padat antara lain salep, krim, dan gel."],["Pemilihan bentuk sediaan","Bentuk sediaan berkaitan dengan karakteristik zat aktif, tujuan penggunaan, dan kebutuhan pasien. Penggunaannya harus sesuai petunjuk produk dan tenaga kesehatan."]]},
 {id:5,category:"Farmasetika",icon:"⚗️",title:"Dasar Peracikan dan Alat",desc:"Mengenal alat laboratorium farmasi dan fungsinya secara umum.",sections:[["Contoh alat","Mortir dan stamper digunakan untuk menghaluskan atau mencampur bahan sesuai prosedur. Gelas ukur membantu mengukur volume cairan. Timbangan digunakan untuk pengukuran massa."],["Keselamatan kerja","Gunakan alat pelindung diri sesuai instruksi, jaga kebersihan area kerja, beri label bahan, dan ikuti SOP laboratorium."],["Penting","Praktik peracikan hanya dilakukan di bawah pengawasan guru atau pembimbing dengan prosedur resmi."]]},
 {id:6,category:"Kimia Farmasi",icon:"🧪",title:"Larutan dan Konsentrasi",desc:"Pengertian larutan, pelarut, zat terlarut, dan konsentrasi.",sections:[["Pengertian","Larutan adalah campuran homogen yang terdiri dari pelarut dan zat terlarut."],["Istilah penting","Pelarut adalah komponen yang melarutkan. Zat terlarut adalah komponen yang dilarutkan. Konsentrasi menyatakan banyaknya zat terlarut dalam sejumlah larutan atau pelarut."],["Satuan konsentrasi","Contoh satuan yang dipelajari antara lain persen, molaritas, dan bagian per sejuta (ppm). Pastikan memahami satuan sebelum mengerjakan soal." ]]},
 {id:7,category:"Kimia Farmasi",icon:"🧬",title:"Karbohidrat, Protein, dan Lemak",desc:"Mengenal tiga kelompok senyawa penting dalam biokimia.",sections:[["Karbohidrat","Karbohidrat merupakan senyawa organik yang berperan sebagai sumber energi. Contohnya glukosa, sukrosa, dan pati."],["Protein","Protein tersusun dari asam amino dan memiliki fungsi beragam, misalnya sebagai enzim, struktur, dan pengangkut zat."],["Lemak","Lemak atau lipid merupakan kelompok senyawa yang umumnya tidak larut dalam air. Fungsinya antara lain sebagai cadangan energi dan komponen membran sel."]]},
 {id:8,category:"Kimia Farmasi",icon:"🔗",title:"Polimer",desc:"Pengertian polimer, monomer, dan contoh pemanfaatannya.",sections:[["Pengertian","Polimer adalah molekul besar yang tersusun dari unit-unit berulang yang disebut monomer."],["Jenis polimer","Polimer dapat dibedakan berdasarkan asalnya menjadi polimer alam dan sintetis. Contoh polimer alam adalah selulosa dan protein; contoh sintetis antara lain polietilena."],["Dalam bidang farmasi","Bahan polimer dapat dimanfaatkan sebagai bahan pembentuk, pengental, penyalut, atau pengatur pelepasan dalam formulasi tertentu. Pemilihan bahan mengikuti standar dan formulasi yang berlaku."]]},
 {id:9,category:"Farmakognosi",icon:"🌿",title:"Pengantar Farmakognosi",desc:"Mempelajari bahan alam yang digunakan sebagai bahan obat.",sections:[["Pengertian","Farmakognosi adalah bidang ilmu yang mempelajari bahan alam, terutama yang berasal dari tumbuhan, hewan, dan mineral, yang berkaitan dengan bahan obat."],["Simplisia","Simplisia adalah bahan alam yang digunakan sebagai bahan obat dan belum mengalami pengolahan lebih lanjut, kecuali proses sederhana tertentu seperti pengeringan."],["Mutu bahan","Identitas, kebersihan, penyimpanan, dan mutu bahan harus diperhatikan. Tidak semua bahan alami otomatis aman digunakan."]]},
 {id:10,category:"Farmakognosi",icon:"🍃",title:"Simplisia dan Bagian Tumbuhan",desc:"Mengenal contoh simplisia berdasarkan bagian tanaman.",sections:[["Berdasarkan bagian tanaman","Daun (folium), akar (radix), rimpang (rhizoma), kulit batang (cortex), bunga (flos), buah (fructus), dan biji (semen)."],["Contoh pengenalan","Daun merupakan bagian tumbuhan yang dapat menjadi bahan simplisia. Rimpang adalah batang yang tumbuh mendatar di bawah atau dekat permukaan tanah."],["Catatan","Identifikasi bahan harus tepat dan menggunakan sumber pembelajaran yang dapat dipercaya. Jangan mengonsumsi tanaman yang belum teridentifikasi dengan benar."]]},
 {id:11,category:"Perbekalan Farmasi",icon:"📦",title:"Penyimpanan Obat",desc:"Prinsip dasar penyimpanan dan menjaga mutu perbekalan farmasi.",sections:[["Tujuan penyimpanan","Menjaga mutu, keamanan, dan ketersediaan obat selama penyimpanan."],["Hal yang diperhatikan","Ikuti kondisi penyimpanan pada label, perhatikan suhu, kelembapan, cahaya, kebersihan, dan keamanan tempat penyimpanan."],["Pengelolaan stok","Penerapan prinsip seperti FEFO (First Expired, First Out) membantu memprioritaskan produk dengan tanggal kedaluwarsa lebih dekat untuk dikeluarkan lebih dahulu sesuai prosedur."]]},
 {id:12,category:"Perbekalan Farmasi",icon:"🗂️",title:"Administrasi Perbekalan Farmasi",desc:"Mengenal pencatatan stok, penerimaan, dan pemeriksaan barang.",sections:[["Penerimaan","Barang yang diterima perlu diperiksa kesesuaian jenis, jumlah, kondisi kemasan, nomor bets, dan tanggal kedaluwarsa berdasarkan dokumen serta SOP."],["Pencatatan stok","Pencatatan membantu mengetahui persediaan masuk, keluar, dan sisa stok."],["Ketelitian","Jika ditemukan ketidaksesuaian atau kerusakan, laporkan kepada penanggung jawab dan ikuti prosedur tempat praktik."]]}
];

const grid = document.getElementById("materialsGrid");
const search = document.getElementById("searchInput");
const empty = document.getElementById("emptyState");
let activeFilter = "Semua";

function render(){
 const term = search.value.trim().toLowerCase();
 const shown = materials.filter(m => (activeFilter === "Semua" || m.category === activeFilter) &&
   (m.title+" "+m.desc+" "+m.category+" "+m.sections.map(s=>s.join(" ")).join(" ")).toLowerCase().includes(term));
 grid.innerHTML = shown.map(m => `
  <article class="material-card">
   <div class="card-top"><span class="card-icon">${m.icon}</span><span class="card-tag">${m.category}</span></div>
   <h3>${m.title}</h3><p>${m.desc}</p>
   <button class="read-link" data-id="${m.id}">Baca materi <span>→</span></button>
  </article>`).join("");
 empty.hidden = shown.length !== 0;
 document.getElementById("totalMateri").textContent = materials.length;
}
document.getElementById("filters").addEventListener("click", e=>{
 const btn=e.target.closest("button[data-filter]"); if(!btn)return;
 activeFilter=btn.dataset.filter;
 document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));
 render();
});
search.addEventListener("input",render);

const dialog=document.getElementById("materialDialog");
grid.addEventListener("click",e=>{
 const btn=e.target.closest("button[data-id]");if(!btn)return;
 const m=materials.find(x=>x.id===Number(btn.dataset.id));if(!m)return;
 document.getElementById("dialogContent").innerHTML=`
  <span class="dialog-tag">${m.category.toUpperCase()}</span>
  <h2 class="dialog-title">${m.icon} ${m.title}</h2>
  <div class="dialog-body">${m.sections.map((s,i)=>`<section><h4>${i+1}. ${s[0]}</h4><p>${s[1]}</p></section>`).join("")}
  <div class="dialog-note">Gunakan materi ini sebagai pengantar. Cocokkan kembali dengan buku ajar, modul, dan penjelasan guru di sekolah.</div></div>`;
 dialog.showModal();
});
document.getElementById("closeDialog").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
render();
