// DATA WEBSITE: ubah bagian ini untuk memperbarui informasi sekolah.
const announcements = [
  {day:"04",month:"DES",title:"Pengingat kegiatan belajar",desc:"Siswa diharapkan hadir tepat waktu dan membawa perlengkapan belajar sesuai jadwal.",category:"Informasi"},
  {day:"06",month:"DES",title:"Pembaruan informasi kelas",desc:"Periksa kembali informasi dari wali kelas untuk mengetahui perubahan kegiatan.",category:"Pengingat"},
  {day:"09",month:"DES",title:"Jaga kebersihan lingkungan",desc:"Mari menjaga kebersihan kelas dan area sekolah bersama-sama.",category:"Kegiatan"}
];

const schedule = [
  ["Senin","07.00–08.30","Bahasa Indonesia","Kelas"],
  ["Senin","08.30–10.00","Matematika","Kelas"],
  ["Selasa","07.00–08.30","Bahasa Inggris","Kelas"],
  ["Selasa","08.30–10.00","Produktif Kejuruan","Lab"],
  ["Rabu","07.00–08.30","Pendidikan Pancasila","Kelas"],
  ["Kamis","07.00–08.30","PJOK","Lapangan"],
  ["Jumat","07.00–08.00","Kegiatan keagamaan","Aula"]
];

const materials = [
  {icon:"▤",title:"Bahasa Indonesia",desc:"Catatan dan bahan belajar Bahasa Indonesia.",url:"#",label:"Buka materi"},
  {icon:"✎",title:"Matematika",desc:"Kumpulan materi dan latihan matematika.",url:"#",label:"Buka materi"},
  {icon:"⚗",title:"Materi Kejuruan",desc:"Bahan belajar sesuai program keahlian.",url:"#",label:"Buka materi"},
  {icon:"◎",title:"Bahasa Inggris",desc:"Materi vocabulary dan percakapan.",url:"#",label:"Buka materi"},
  {icon:"✦",title:"Pendidikan Pancasila",desc:"Ringkasan materi pembelajaran.",url:"#",label:"Buka materi"},
  {icon:"＋",title:"Materi lainnya",desc:"Tambahkan tautan materi dari guru.",url:"#",label:"Atur tautan"}
];

const events = [
  {date:"2026-12-06",title:"Pengingat belajar",detail:"Persiapkan perlengkapan sekolah"},
  {date:"2026-12-09",title:"Kegiatan kebersihan",detail:"Bersih-bersih lingkungan kelas"},
  {date:"2026-12-15",title:"Evaluasi pembelajaran",detail:"Periksa pengumuman resmi sekolah"}
];

const $ = (selector) => document.querySelector(selector);
const announcementMarkup = (item) => `
  <article class="announcement-item">
    <div class="announcement-date"><b>${item.day}</b><small>${item.month}</small></div>
    <div class="announcement-text"><h3>${item.title}</h3><p>${item.desc}</p><span class="tag">${item.category}</span></div>
  </article>`;

function renderAnnouncements(list = announcements) {
  const markup = list.length ? list.map(announcementMarkup).join("") : '<div class="empty-state">Informasi tidak ditemukan.</div>';
  $("#announcementList").innerHTML = markup;
  $("#allAnnouncementList").innerHTML = markup;
}
function renderSchedule() {
  $("#scheduleBody").innerHTML = schedule.map(row => `<tr>${row.map(cell=>`<td>${cell}</td>`).join("")}</tr>`).join("");
}
function renderMaterials() {
  $("#materialList").innerHTML = materials.map(item => `
    <article class="material-card"><span class="material-icon">${item.icon}</span><h3>${item.title}</h3><p>${item.desc}</p><a href="${item.url}" data-material="${item.title}">${item.label} →</a></article>
  `).join("");
}
function updateCounts() {
  $("#announcementCount").textContent = announcements.length;
  $("#agendaCount").textContent = events.length;
  $("#materialCount").textContent = materials.length;
}

let calendarDate = new Date();
let selectedDate = new Date();
const monthNames = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
}
function renderCalendar() {
  const year = calendarDate.getFullYear(), month = calendarDate.getMonth();
  $("#monthLabel").textContent = `${monthNames[month]} ${year}`;
  const firstDay = new Date(year,month,1).getDay();
  const days = new Date(year,month+1,0).getDate();
  const todayKey = dateKey(new Date());
  const headers = ["Min","Sen","Sel","Rab","Kam","Jum","Sab"].map(d=>`<span>${d}</span>`).join("");
  let cells = "";
  for(let i=0;i<firstDay;i++) cells += "<span></span>";
  for(let d=1;d<=days;d++){
    const date = new Date(year,month,d), key = dateKey(date);
    const classes = [key===todayKey?"today":"",key===dateKey(selectedDate)?"selected":"",events.some(e=>e.date===key)?"has-event":""].filter(Boolean).join(" ");
    cells += `<button class="${classes}" data-date="${key}" aria-label="${d} ${monthNames[month]}">${d}</button>`;
  }
  $("#calendarGrid").innerHTML = headers + cells;
  renderAgenda(dateKey(selectedDate));
}
function renderAgenda(key) {
  const dayEvents = events.filter(e=>e.date===key);
  const date = new Date(`${key}T12:00:00`);
  $("#agendaList").innerHTML = `<h3>${date.getDate()} ${monthNames[date.getMonth()]} ${date.getFullYear()}</h3>` +
    (dayEvents.length ? dayEvents.map(e=>`<div class="agenda-entry"><i></i><div><b>${e.title}</b><small>${e.detail}</small></div></div>`).join("") : '<div class="empty-state">Belum ada agenda pada tanggal ini.</div>');
}
function showToast(message) {
  const toast = $("#toast"); toast.textContent = message; toast.classList.add("show");
  clearTimeout(showToast.timer); showToast.timer = setTimeout(()=>toast.classList.remove("show"),2400);
}

renderAnnouncements(); renderSchedule(); renderMaterials(); updateCounts(); renderCalendar();
const now = new Date();
$("#todayDate").textContent = now.toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
$("#year").textContent = now.getFullYear();

$("#prevMonth").addEventListener("click",()=>{calendarDate.setMonth(calendarDate.getMonth()-1);renderCalendar()});
$("#nextMonth").addEventListener("click",()=>{calendarDate.setMonth(calendarDate.getMonth()+1);renderCalendar()});
$("#calendarGrid").addEventListener("click",e=>{
  const button=e.target.closest("button[data-date]"); if(!button)return;
  selectedDate=new Date(`${button.dataset.date}T12:00:00`); calendarDate=new Date(selectedDate); renderCalendar();
});
$("#globalSearch").addEventListener("input",e=>{
  const q=e.target.value.toLowerCase().trim();
  const filtered=announcements.filter(a=>(a.title+" "+a.desc+" "+a.category).toLowerCase().includes(q));
  renderAnnouncements(filtered);
  $("#materialList").querySelectorAll(".material-card").forEach(card=>card.style.display=card.textContent.toLowerCase().includes(q)?"":"none");
});
$("#showAllAnnouncements").addEventListener("click",e=>{
  e.preventDefault(); $("#semua-pengumuman").classList.toggle("visible");
  if($("#semua-pengumuman").classList.contains("visible")) $("#semua-pengumuman").scrollIntoView({behavior:"smooth"});
});
$("#materialList").addEventListener("click",e=>{
  const link=e.target.closest("a[data-material]"); if(!link)return;
  if(link.getAttribute("href")==="#"){e.preventDefault();showToast("Tambahkan tautan materi asli di file script.js.");}
});
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$("#mainNav").addEventListener("click",e=>{
  if(e.target.closest("a")) $("#mainNav").classList.remove("open");
});
const sections=[...document.querySelectorAll("main section[id]")];
window.addEventListener("scroll",()=>{
  let current="beranda";
  sections.forEach(section=>{if(window.scrollY>=section.offsetTop-150)current=section.id});
  document.querySelectorAll(".nav-link").forEach(link=>link.classList.toggle("active",link.dataset.page===current));
},{passive:true});
