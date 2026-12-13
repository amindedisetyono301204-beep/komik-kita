const comics=[
 {title:'Arsip Senja',type:'Manhwa',genre:'Fantasi · Petualangan',chapter:'Bab 24',rating:'9.6',icon:'☼',a:'#d9a66d',b:'#3e5046',glow:'#edc87e',tag:'PILIHAN EDITOR',time:'12 menit lalu',weekReads:9800,monthReads:38900},
 {title:'Hujan di Hari Minggu',type:'Manga',genre:'Drama · Slice of Life',chapter:'Bab 18',rating:'9.2',icon:'☂',a:'#7098a1',b:'#292d42',glow:'#b5d2c8',tag:'BARU',time:'38 menit lalu',weekReads:7200,monthReads:31600},
 {title:'Raja Terakhir',type:'Manhua',genre:'Aksi · Fantasi',chapter:'Bab 67',rating:'9.4',icon:'⚔',a:'#a64c39',b:'#25242e',glow:'#e4a14b',tag:'POPULER',time:'1 jam lalu',weekReads:12500,monthReads:52200},
 {title:'Surat untuk Bintang',type:'Manhwa',genre:'Romansa · Drama',chapter:'Bab 32',rating:'9.1',icon:'✦',a:'#bc7783',b:'#403949',glow:'#ecb7ae',tag:'TAMAT',time:'2 jam lalu',weekReads:6800,monthReads:28000},
 {title:'Kota Tanpa Peta',type:'Manga',genre:'Misteri · Petualangan',chapter:'Bab 12',rating:'8.9',icon:'⌖',a:'#63726a',b:'#242a32',glow:'#adb891',tag:'KOMIK BARU',time:'3 jam lalu',weekReads:5400,monthReads:21700},
 {title:'Koki dari Dunia Lain',type:'Manhua',genre:'Komedi · Fantasi',chapter:'Bab 41',rating:'9.0',icon:'✿',a:'#b77945',b:'#41433a',glow:'#e9d48c',tag:'RILIS BARU',time:'5 jam lalu',weekReads:8100,monthReads:34400},
 {title:'Frekuensi Hati',type:'Manhwa',genre:'Romansa · Musik',chapter:'Bab 09',rating:'8.8',icon:'♫',a:'#816d9d',b:'#272c3c',glow:'#c8b4d7',tag:'BARU',time:'kemarin',weekReads:4300,monthReads:18800},
 {title:'Naga Kecil Penjaga',type:'Manga',genre:'Fantasi · Komedi',chapter:'Bab 53',rating:'9.3',icon:'龍',a:'#628d77',b:'#323d36',glow:'#c5c67e',tag:'FAVORIT',time:'kemarin',weekReads:7600,monthReads:29700}
];
const KEYS={want:'komik-kita-want',read:'komik-kita-read'};
const grid=document.querySelector('#comic-grid');
const genreSelect=document.querySelector('#genre-filter');
let activeFilter='Semua',activeLibrary='all',activeGenre='Semua',query='',popularPeriod='week';
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function readStore(key,fallback=[]){try{const value=JSON.parse(localStorage.getItem(key)||'null');return Array.isArray(value)?value:fallback}catch{return fallback}}
function writeStore(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{notify('Penyimpanan browser tidak tersedia.')}}
const wanted=()=>readStore(KEYS.want);
const history=()=>readStore(KEYS.read);
const comicByTitle=title=>comics.find(c=>c.title===title);
function initGenres(){const genres=[...new Set(comics.flatMap(c=>c.genre.split(' · ')))].sort((a,b)=>a.localeCompare(b,'id'));genreSelect.insertAdjacentHTML('beforeend',genres.map(g=>`<option value="${esc(g)}">${esc(g)}</option>`).join(''))}
function cardMarkup(c,rank=null){const isWanted=wanted().includes(c.title),record=history().find(item=>item.title===c.title),isRead=!!record?.completed;return `<article class="comic-card"><div class="cover" style="--cover-a:${c.a};--cover-b:${c.b};--glow:${c.glow}">${rank?`<span class="rank-badge">#${rank}</span>`:''}<span class="cover-tag">${esc(c.tag)}</span><div class="cover-actions"><button class="bookmark ${isWanted?'saved':''}" aria-label="${isWanted?'Hapus dari':'Simpan ke'} Ingin dibaca: ${esc(c.title)}" data-save="${esc(c.title)}">${isWanted?'♥':'♡'}</button><button class="mark-read ${isRead?'is-read':''}" aria-label="Tandai ${esc(c.title)} ${isRead?'belum dibaca':'sudah dibaca'}" data-mark-read="${esc(c.title)}">${isRead?'✓':'✓'}</button></div><div class="cover-graphic">${c.icon}</div><div class="cover-title"><small>${c.type.toUpperCase()}</small>${esc(c.title.toUpperCase())}</div>${isRead?'<span class="read-badge">SUDAH DIBACA</span>':''}</div><div class="comic-meta"><strong>${esc(c.title)}</strong><span class="rating">★ ${c.rating}</span></div><div class="comic-detail"><span>${esc(c.genre)}</span><span>${c.chapter}</span></div></article>`}
function render(){const wantSet=wanted(),readSet=history();const items=comics.filter(c=>(activeFilter==='Semua'||c.type===activeFilter)&&(activeGenre==='Semua'||c.genre.split(' · ').includes(activeGenre))&&c.title.toLowerCase().includes(query)&&(activeLibrary==='all'||(activeLibrary==='want'&&wantSet.includes(c.title))||(activeLibrary==='read'&&readSet.some(r=>r.title===c.title&&r.completed))));grid.innerHTML=items.length?items.map(c=>cardMarkup(c)).join(''):'<div class="no-results">Belum ada komik di pilihan ini. Coba filter lain atau simpan judul dari katalog.</div>';document.querySelector('#want-count').textContent=wantSet.length;document.querySelector('#read-count').textContent=readSet.filter(r=>r.completed).length;document.querySelectorAll('.library-tab').forEach(b=>b.classList.toggle('selected',b.dataset.library===activeLibrary));renderShelves()}
function renderShelves(){const wantSet=wanted(),readSet=history();const wantEl=document.querySelector('#want-list'),readEl=document.querySelector('#read-list');wantEl.innerHTML=wantSet.length?wantSet.map(title=>{const c=comicByTitle(title);if(!c)return'';return `<div class="shelf-row"><div class="shelf-icon" style="--a:${c.a};--b:${c.b}">${c.icon}</div><div class="shelf-copy"><strong>${esc(c.title)}</strong><span>${c.type} · ${c.chapter}</span></div><button class="shelf-action" data-continue="${esc(c.title)}">Baca ↗</button><button class="shelf-remove" aria-label="Hapus ${esc(c.title)} dari daftar simpanan" data-save="${esc(c.title)}">×</button></div>`}).join(''):'<p class="shelf-empty">Simpan judul dari tombol ♡ di katalog.</p>';readEl.innerHTML=readSet.length?readSet.slice(0,5).map(item=>{const c=comicByTitle(item.title);if(!c)return'';const when=new Date(item.time).toLocaleDateString('id-ID',{day:'numeric',month:'short'});return `<div class="shelf-row"><div class="shelf-icon" style="--a:${c.a};--b:${c.b}">${c.icon}</div><div class="shelf-copy"><strong>${esc(c.title)}</strong><span>${item.completed?'Sudah dibaca':'Terakhir dibuka'} · ${c.chapter} · ${when}</span></div><button class="shelf-action" data-continue="${esc(c.title)}">Lanjutkan ↗</button><button class="shelf-remove" aria-label="Hapus ${esc(c.title)} dari riwayat" data-remove-read="${esc(c.title)}">×</button></div>`}).join(''):'<p class="shelf-empty">Komik yang kamu buka atau tandai selesai akan muncul di sini.</p>'}
function renderPopular(){const field=popularPeriod==='week'?'weekReads':'monthReads';const sorted=[...comics].sort((a,b)=>b[field]-a[field]).slice(0,4);document.querySelector('#popular-grid').innerHTML=sorted.map((c,i)=>cardMarkup(c,i+1)).join('');document.querySelectorAll('.period-tab').forEach(b=>b.classList.toggle('selected',b.dataset.period===popularPeriod))}
function toggleWant(title){const list=wanted();const next=list.includes(title)?list.filter(x=>x!==title):[title,...list];writeStore(KEYS.want,next);render();renderPopular();notify(next.includes(title)?'Ditambahkan ke daftar Ingin dibaca.':'Dihapus dari daftar simpanan.')}
function recordRead(title,completed=false){const previous=history().find(item=>item.title===title);const item={title,chapter:comicByTitle(title)?.chapter||'Bab 1',time:Date.now(),completed:completed||!!previous?.completed};const next=[item,...history().filter(x=>x.title!==title)];writeStore(KEYS.read,next);render();renderPopular()}
const toast=document.querySelector('#toast');let toastTimer;function notify(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2400)}
function markCardClick(e){const save=e.target.closest('[data-save]');if(save){toggleWant(save.dataset.save);return true}const mark=e.target.closest('[data-mark-read]');if(mark){const title=mark.dataset.markRead;const existing=history().find(x=>x.title===title);if(existing?.completed){writeStore(KEYS.read,history().map(x=>x.title===title?{...x,completed:false}:x));render();renderPopular();notify('Status bacaan diperbarui.')}else{recordRead(title,true);notify('Ditandai sudah dibaca dan disimpan di riwayat.')}return true}const cont=e.target.closest('[data-continue]');if(cont){openReader(cont.dataset.continue);return true}const remove=e.target.closest('[data-remove-read]');if(remove){writeStore(KEYS.read,history().filter(x=>x.title!==remove.dataset.removeRead));render();notify('Riwayat bacaan dihapus.');return true}return false}
function openReader(title){recordRead(title,false);document.querySelector('#reader-title').textContent=title;document.querySelector('#reader').showModal()}
function handleGridClick(e){if(markCardClick(e))return;const cover=e.target.closest('.cover');if(cover)openReader(cover.querySelector('.cover-title').innerText.split('\n').slice(1).join(' '))}
initGenres();render();renderPopular();
document.querySelectorAll('.chip').forEach(btn=>btn.addEventListener('click',()=>{document.querySelector('.chip.selected')?.classList.remove('selected');btn.classList.add('selected');activeFilter=btn.dataset.filter;render()}));
document.querySelectorAll('.library-tab').forEach(btn=>btn.addEventListener('click',()=>{activeLibrary=btn.dataset.library;render()}));
genreSelect.addEventListener('change',()=>{activeGenre=genreSelect.value;render()});
document.querySelectorAll('.period-tab').forEach(btn=>btn.addEventListener('click',()=>{popularPeriod=btn.dataset.period;renderPopular()}));
grid.addEventListener('click',handleGridClick);document.querySelector('#popular-grid').addEventListener('click',handleGridClick);document.querySelector('.shelf-section').addEventListener('click',e=>{markCardClick(e)});
document.querySelector('#reader').addEventListener('click',e=>{if(e.target.id==='reader')e.target.close()});document.querySelector('.reader-close').addEventListener('click',()=>document.querySelector('#reader').close());document.querySelector('.reader-next').addEventListener('click',()=>{const title=document.querySelector('#reader-title').textContent;recordRead(title,true);document.querySelector('#reader').close();notify('Ditandai sudah dibaca dan disimpan di riwayat.')});
document.querySelector('.search-toggle').addEventListener('click',()=>{let input=document.querySelector('#catalog-search');if(!input){input=document.createElement('input');input.id='catalog-search';input.type='search';input.placeholder='Cari judul komik';input.setAttribute('aria-label','Cari judul komik');input.className='catalog-search';document.querySelector('.top-actions').prepend(input);input.addEventListener('input',()=>{query=input.value.trim().toLowerCase();render();document.querySelector('#katalog').scrollIntoView({behavior:'smooth',block:'start'})});input.addEventListener('keydown',e=>{if(e.key==='Escape'){input.remove();query='';render()}})}input.focus()});
document.querySelector('#show-all').addEventListener('click',e=>{e.preventDefault();activeLibrary='all';activeFilter='Semua';activeGenre='Semua';genreSelect.value='Semua';document.querySelector('[data-filter="Semua"]').click()});
document.querySelector('#newsletter-form').addEventListener('submit',e=>{e.preventDefault();notify('Form demo — hubungkan ke layanan newsletter untuk mengaktifkan pendaftaran.');e.target.reset()});
document.querySelector('#update-list').innerHTML=comics.slice(0,5).map(c=>`<div class="update-row"><div class="mini-cover" style="--a:${c.a};--b:${c.b}">${c.icon}</div><div><div class="update-name">${esc(c.title)}</div><div class="update-sub">${c.type} · ${c.chapter}</div></div><div class="update-time">${c.time}</div></div>`).join('');
const sampleStories={
 'Arsip Senja':['Di stasiun yang tak tercatat di peta, Raka menemukan tiket bertanggal esok hari.','“Kereta ini hanya berhenti untuk orang yang kehilangan sesuatu,” kata sang kondektur.','Saat peluit berbunyi, bayangan di jendela melambaikan tangan lebih dulu.'],
 'Hujan di Hari Minggu':['Mira selalu membawa payung cadangan, meski langit tampak cerah.','Satu payung tertinggal di halte. Di gagangnya tertulis: “Untuk siapa pun yang menunggu.”','Besoknya, seseorang datang membawa dua cangkir teh dan senyum kecil.'],
 'Raja Terakhir':['Gerbang batu terbuka. Mahkota tua itu memanggil nama Arka.','“Takhta ini bukan hadiah,” ujar penjaga. “Ini janji yang harus kau tepati.”','Arka mengangkat pedang. Di balik awan, naga pertama terbangun.'],
 'Surat untuk Bintang':['Di observatorium, Hana menemukan surat yang terselip di teleskop tua.','“Jika kau juga melihat bintang jatuh, buatlah satu permintaan untukku.”','Hana menatap langit malam, lalu mulai menulis balasannya.'],
 'Kota Tanpa Peta':['Jalan itu muncul hanya setelah tengah malam, di antara dua gedung lama.','Sebuah kompas menunjuk ke gang buntu—dan jarumnya terus berputar.','Nara membuka pintu kecil di dinding. Dari dalam terdengar namanya.'],
 'Koki dari Dunia Lain':['Portal terbuka tepat di atas panci sup yang sedang mendidih.','Seekor naga mungil jatuh ke meja dan meminta semangkuk kari.','“Masakanmu bisa menyelamatkan kerajaan,” katanya. “Tambah cabai sedikit.”'],
 'Frekuensi Hati':['Di sela statis radio kampus, Dira mendengar seseorang menyenandungkan lagu.','Ia membalas dengan tiga nada. Sinyal itu menjawab dengan melodi yang sama.','“Besok, jam yang sama,” bisik suara itu. Dira tersenyum.'],
 'Naga Kecil Penjaga':['Telur di kebun belakang retak dan seekor naga kecil mengintip keluar.','Ia menggigit sendok kayu, lalu bersin hingga daun-daun beterbangan.','Naga itu meringkuk di saku jaket. Petualangan mereka baru dimulai.']
};
function addReadButtons(root){
 root.querySelectorAll('.comic-card').forEach(function(card){
  if(card.querySelector('[data-read]'))return;
  const title=card.querySelector('.comic-meta strong')?.textContent;
  if(!title)return;
  const button=document.createElement('button');
  button.type='button';button.className='card-read-button';button.dataset.read=title;button.setAttribute('aria-label','Baca komik '+title);
  button.textContent='Baca komik →';card.append(button);
 });
}
const renderWithCards=render;
render=function(){renderWithCards();addReadButtons(grid)};
const renderPopularWithCards=renderPopular;
renderPopular=function(){renderPopularWithCards();addReadButtons(document.querySelector('#popular-grid'))};
addReadButtons(grid);addReadButtons(document.querySelector('#popular-grid'));
const readerContent=document.querySelector('.reader-content');
const readerPage=document.querySelector('.reader-page');
const readerErrorBox=document.createElement('div');
readerErrorBox.className='reader-error';readerErrorBox.setAttribute('role','alert');readerErrorBox.hidden=true;
readerContent.prepend(readerErrorBox);
const readerIntro=readerContent.querySelector('p');
if(readerIntro)readerIntro.textContent='Contoh bab interaktif dengan naskah orisinal. Halaman komik berlisensi dapat ditambahkan oleh pemilik situs.';
const oldNext=document.querySelector('.reader-next');
const nextButton=oldNext.cloneNode(true);
oldNext.replaceWith(nextButton);
nextButton.textContent='Berikutnya →';
const prevButton=document.createElement('button');
prevButton.type='button';prevButton.className='reader-page-prev';prevButton.textContent='← Sebelumnya';
const pageCounter=document.createElement('span');
pageCounter.className='reader-page-counter';
const readerControls=document.createElement('div');
readerControls.className='reader-controls';
readerControls.append(prevButton,pageCounter);
readerPage.after(readerControls);
let activeReaderTitle='',activeReaderPage=0;
const baseOpenReader=openReader;
function displayReaderPage(){
 const pages=sampleStories[activeReaderTitle];
 if(!pages||!pages[activeReaderPage])throw new Error('Halaman contoh tidak ditemukan.');
 const chapter=comicByTitle(activeReaderTitle)?.chapter||'Bab 1';
 readerPage.replaceChildren();
 const sfx=document.createElement('span');sfx.textContent=['✳','…','✦'][activeReaderPage%3];
 const text=document.createElement('b');text.textContent=pages[activeReaderPage];
 const label=document.createElement('i');label.textContent=chapter+' · HALAMAN '+(activeReaderPage+1);
 readerPage.append(sfx,text,label);
 pageCounter.textContent=(activeReaderPage+1)+' / '+pages.length;
 prevButton.disabled=activeReaderPage===0;
 nextButton.textContent=activeReaderPage===pages.length-1?'Selesai membaca ✓':'Berikutnya →';
}
function showReaderFailure(error){
 console.error('Kesalahan pembaca komik:',error);
 readerErrorBox.hidden=false;
 readerErrorBox.textContent='Halaman komik gagal dimuat. Tutup pembaca lalu coba buka lagi.';
}
openReader=function(title){
 try{
  activeReaderTitle=title;activeReaderPage=0;
  readerErrorBox.hidden=true;readerErrorBox.textContent='';
  baseOpenReader(title);
  displayReaderPage();
 }catch(error){showReaderFailure(error);notify('Ada kesalahan saat membuka komik.')}
};
prevButton.addEventListener('click',function(){
 try{if(activeReaderPage>0){activeReaderPage--;displayReaderPage()}}catch(error){showReaderFailure(error)}
});
nextButton.addEventListener('click',function(){
 try{
  const pages=sampleStories[activeReaderTitle];
  if(!pages)throw new Error('Konten bab tidak tersedia.');
  if(activeReaderPage<pages.length-1){activeReaderPage++;displayReaderPage();return}
  recordRead(activeReaderTitle,true);reader.close();notify('Bab selesai dan tersimpan di riwayat bacaan.');
 }catch(error){showReaderFailure(error);notify('Ada kesalahan saat membuka halaman berikutnya.')}
});
document.addEventListener('click',function(event){
 const button=event.target.closest('[data-read]');
 if(button)openReader(button.dataset.read);
});
document.addEventListener('keydown',function(event){
 if(!reader.open)return;
 if(event.key==='ArrowRight')nextButton.click();
 if(event.key==='ArrowLeft')prevButton.click();
});
window.addEventListener('error',function(event){
 if(reader.open)showReaderFailure(event.error||event.message);
});
window.addEventListener('unhandledrejection',function(event){
 if(reader.open)showReaderFailure(event.reason);
});
