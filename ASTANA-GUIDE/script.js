const places = [
 {id:1,name:"Бәйтерек",district:"Сол жағалау",category:"architecture",tag:"СӘУЛЕТ",description:"Елорда келбетін айқындайтын танымал монумент және қаланың символдарының бірі.",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3TWguPyV-wScpzyRhxU_dwuiVxcnQbCZLltr9SgxuBg&s=10",map:"Бәйтерек монументі Астана"},
 {id:2,name:"Хан Шатыр",district:"Сол жағалау",category:"architecture",tag:"СӘУЛЕТ",description:"Ерекше шатыр пішініндегі заманауи сауда және ойын-сауық орталығы.",image:"https://s.zagranitsa.com/images/guides/20806/original/97e82fb7d5f68558503a496da87d93f4.jpg?1453281283 ",map:"Хан Шатыр Астана"},
 {id:3,name:"Нұр Әлем",district:"Сол жағалау",category:"culture",tag:"ҒЫЛЫМ ЖӘНЕ МӘДЕНИЕТ",description:"Болашақ энергиясы тақырыбымен танылған ерекше сфералық ғимарат.",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV-Xti6uv4iYoGBfYha2p2xESSI-C62SlghMf7jn62ow&s=10",map:"Нұр Әлем музейі Астана"},
 {id:4,name:"Ұлттық музей",district:"Сол жағалау",category:"culture",tag:"МӘДЕНИЕТ",description:"Қазақстан тарихы, өнері және мәдени мұрасымен танысуға арналған орын.",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOLe2OMN_4jYuOlOM511ll5vdCjLGxELyea1BGvIJgDw&s=10",map:"Қазақстан Республикасының Ұлттық музейі Астана"},
 {id:5,name:"Ботаникалық бақ",district:"Сол жағалау",category:"nature",tag:"ТАБИҒАТ",description:"Қаланың қарбаласынан үзіліс жасап, серуендеуге болатын жасыл кеңістік.",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY3xJK1OEF_0DADX9TfwIlY6DmGIlfPkpDLKO2EpqrCg&s=10",map:"Астана Ботаникалық бағы"},
 {id:6,name:"Бейбітшілік және келісім сарайы",district:"Сол жағалау",category:"architecture",tag:"СӘУЛЕТ",description:"Пирамида пішініндегі сәулеттік нысан және мәдени іс-шаралар өтетін орын.",image:"https://astana.citypass.kz/_next/image?url=https%3A%2F%2Fais.citypass.kz%2Fmedia%2Fattractions%2F%25D0%25BF%25D0%25B8%25D1%2580%25D0%25B0%25D0%25BC%25D0%25B8%25D0%25B4%25D0%25B01_DZrmbM3.jpg&w=3840&q=75",map:"Бейбітшілік және келісім сарайы Астана"},
 {id:7,name:"Атамекен",district:"Оң жағалау",category:"culture",tag:"МӘДЕНИЕТ",description:"Қазақстанның көрнекті орындарын шағын форматта таныстыратын этно-мемориалдық кешен.",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj1cLzWfwiYsNg9Wv3e4UQq20sgvJ8_SvDn64Qcqpw5g&s=10",map:"Атамекен Қазақстан картасы Астана"},
 {id:8,name:"Орталық саябақ",district:"Оң жағалау",category:"nature",tag:"ТАБИҒАТ",description:"Серуендеуге және ашық ауада уақыт өткізуге арналған қалалық демалыс орны.",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFT_dfYumcpC-6IijT7I9x93FAcG1qnXY7vikqts9l2g&s=10",map:"Орталық саябақ Астана"}
];
const grid=document.querySelector("#placesGrid"), search=document.querySelector("#searchInput"), count=document.querySelector("#resultCount"), empty=document.querySelector("#emptyState");
let activeFilter="all";
const saved=new Set(JSON.parse(localStorage.getItem("astanaSaved")||"[]"));
function render(){
 const term=search.value.trim().toLocaleLowerCase("kk");
 const filtered=places.filter(p=>(activeFilter==="all"||p.category===activeFilter)&&(`${p.name} ${p.district} ${p.description} ${p.tag}`).toLocaleLowerCase("kk").includes(term));
 count.textContent=String(filtered.length).padStart(2,"0")+" ОРЫН";
 empty.hidden=filtered.length!==0;
 grid.innerHTML=filtered.map((p,i)=>`<article class="place-card fade-in" style="animation-delay:${i*45}ms">
  <div class="place-image-wrap"><img class="place-image" src="${p.image}" alt="${p.name}" loading="lazy"><span class="place-tag">${p.tag}</span>
  <button class="save-place ${saved.has(p.id)?"saved":""}" data-save="${p.id}" aria-label="Таңдаулыларға қосу">${saved.has(p.id)?"♥":"♡"}</button></div>
  <div class="place-info"><div class="place-meta"><span>${p.district.toUpperCase()}</span><span>0${p.id}</span></div><h3>${p.name}</h3><p>${p.description}</p>
  <a class="place-link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.map)}" target="_blank" rel="noopener">КАРТАДАН ҚАРА ↗</a></div></article>`).join("");
}
document.querySelectorAll(".filter-chip").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll(".filter-chip").forEach(b=>b.classList.remove("active"));
 btn.classList.add("active");activeFilter=btn.dataset.filter;render();
}));
search.addEventListener("input",render);
grid.addEventListener("click",e=>{
 const btn=e.target.closest("[data-save]");if(!btn)return;
 const id=Number(btn.dataset.save);saved.has(id)?saved.delete(id):saved.add(id);
 localStorage.setItem("astanaSaved",JSON.stringify([...saved]));render();
});
document.querySelectorAll("[data-district-link]").forEach(link=>link.addEventListener("click",()=>{
 const district=link.dataset.districtLink;
 search.value=district==="left"?"Сол жағалау":"Оң жағалау";
 activeFilter="all";document.querySelectorAll(".filter-chip").forEach(b=>b.classList.toggle("active",b.dataset.filter==="all"));render();
}));
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".desktop-nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}));
render();