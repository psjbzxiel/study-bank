const searchInput=document.getElementById('searchInput');
const gradeFilter=document.getElementById('gradeFilter');
const subjectFilter=document.getElementById('subjectFilter');
const resourceList=document.getElementById('resourceList');
const emptyState=document.getElementById('emptyState');
const resultCount=document.getElementById('resultCount');
// Ganti nilai ini dengan tautan Google Form resmi sebelum tombol dibagikan.
const contributionFormUrl='GANTI_DENGAN_LINK_GOOGLE_FORM';
document.getElementById('navSubmit').href=contributionFormUrl;
document.getElementById('contributeLink').href=contributionFormUrl;
const icons={'Matematika':'➗','Fisika':'⚡','Kimia':'🧪','Biologi':'🌱','Bahasa Indonesia':'📚','Bahasa Inggris':'🔤','Geografi':'🌍','Sejarah':'🏛️','Ekonomi':'🪙','Sosiologi':'👥'};
function render(){
 const q=searchInput.value.trim().toLowerCase(),g=gradeFilter.value,s=subjectFilter.value;
 const items=(window.STUDY_RESOURCES||[]).filter(x=>(!g||x.grade===g)&&(!s||x.subject===s)&&[x.title,x.description,x.subject,x.topic].join(' ').toLowerCase().includes(q));
 resourceList.innerHTML=items.map(x=>`<article class="world-card"><div class="world-icon">${icons[x.subject]||'⭐'}</div><div><div class="meta">${x.grade} · ${x.subject}</div><h3>${x.title}</h3><p>${x.description}</p><a href="${x.url}" target="_blank" rel="noopener">BUKA MATERI ↗</a></div></article>`).join('');
 resultCount.textContent=items.length+' MATERI TERSEDIA';
 emptyState.hidden=items.length>0;
}
[searchInput,gradeFilter,subjectFilter].forEach(el=>el.addEventListener('input',render));
render();
