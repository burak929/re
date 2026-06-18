let grafik;

function menuAc(id){

const menuler=[
"menuDongu",
"menuAgri",
"menuGecmis",
"menuTakvim",
"menuIstatistik",
"menuProfil"
];

menuler.forEach(menu=>{

const el=document.getElementById(menu);

if(el){
el.style.display="none";
}

});

document.getElementById(id).style.display="block";

if(id==="menuTakvim"){
takvimGoster();
}

if(id==="menuIstatistik"){
istatistikGoster();
}

}

function kayitOl(){

document.getElementById("girisEkrani").style.display="none";
document.getElementById("kayitDetay").style.display="block";

}

function kayitTamamla(){

const user={

username:document.getElementById("username").value,
password:document.getElementById("password").value,
yas:document.getElementById("yas").value,
boy:document.getElementById("boy").value,
kilo:document.getElementById("kilo").value,
su:0

};

localStorage.setItem(
"user",
JSON.stringify(user)
);

alert("Kayıt tamamlandı");

document.getElementById("kayitDetay").style.display="none";
document.getElementById("girisEkrani").style.display="block";

}

function girisYap(){

const username=
document.getElementById("username").value;

const password=
document.getElementById("password").value;

const user=
JSON.parse(localStorage.getItem("user"));

if(
user &&
user.username===username &&
user.password===password
){

document.getElementById("girisEkrani").style.display="none";
document.getElementById("anaPanel").style.display="block";

paneliGuncelle();
profiliGuncelle();
suGuncelle();
agriAnalizi();
grafikCiz();
gecmisiGoster();
bildirimKontrol();

}
else{

alert("Hatalı giriş");

}

}

function reglKaydet(){

const tarih=
document.getElementById("reglTarihi").value;

if(!tarih){
alert("Tarih seç");
return;
}

let user=
JSON.parse(localStorage.getItem("user"));

user.reglTarihi=tarih;

localStorage.setItem(
"user",
JSON.stringify(user)
);

paneliGuncelle();

}

function paneliGuncelle(){

const user=
JSON.parse(localStorage.getItem("user"));

if(!user.reglTarihi){
return;
}

const sonRegl=
new Date(user.reglTarihi);

const bugun=
new Date();

const fark=
Math.floor(
(bugun-sonRegl)/(1000*60*60*24)
);

const gun=
(fark%28)+1;

const kalan=
28-(fark%28);

let fertilite=20;
let durum="Normal Dönem";

if(gun>=11 && gun<=16){

fertilite=90;
durum="🥚 Ovülasyon";

}
else if(gun>=9 && gun<=18){

fertilite=60;
durum="🌸 Doğurganlık";

}

document.getElementById("yuvarlakPanel")
.innerHTML=

`
<div class="circlePanel">
<div>${gun}. Gün</div>
<div style="font-size:14px">${durum}</div>
<div>%${fertilite}</div>
</div>
`;

document.getElementById("panelBilgi")
.innerHTML=

`
<p>🌸 Döngü Günü: ${gun}</p>
<p>⏳ Kalan Gün: ${kalan}</p>
<p>🥚 Doğurganlık: %${fertilite}</p>
`;

}

function profiliGuncelle(){

const user=
JSON.parse(localStorage.getItem("user"));

const boy=
parseFloat(user.boy)/100;

const bmi=
(
parseFloat(user.kilo)/
(boy*boy)
).toFixed(1);

document.getElementById("profilBilgi")
.innerHTML=

`
<p>👤 ${user.username}</p>
<p>🎂 Yaş: ${user.yas}</p>
<p>📏 Boy: ${user.boy} cm</p>
<p>⚖️ Kilo: ${user.kilo} kg</p>
<p>📊 BMI: ${bmi}</p>
`;

}

function bmiHesapla(){

const boy=
parseFloat(
document.getElementById("profilBoy").value
);

const kilo=
parseFloat(
document.getElementById("profilKilo").value
);

if(!boy || !kilo){
return;
}

const bmi=
(
kilo/
((boy/100)*(boy/100))
).toFixed(1);

document.getElementById("bmiSonuc")
.innerHTML=

`<h3>BMI: ${bmi}</h3>`;

let user=
JSON.parse(localStorage.getItem("user"));

user.boy=boy;
user.kilo=kilo;

localStorage.setItem(
"user",
JSON.stringify(user)
);

profiliGuncelle();

}

function sifreDegistir(){

const yeni=
document.getElementById("yeniSifre").value;

if(!yeni){
return;
}

let user=
JSON.parse(localStorage.getItem("user"));

user.password=yeni;

localStorage.setItem(
"user",
JSON.stringify(user)
);

alert("Şifre güncellendi");

}

function suEkle(){

let user=
JSON.parse(localStorage.getItem("user"));

user.su=(user.su||0)+1;

localStorage.setItem(
"user",
JSON.stringify(user)
);

suGuncelle();

}

function suSifirla(){

let user=
JSON.parse(localStorage.getItem("user"));

user.su=0;

localStorage.setItem(
"user",
JSON.stringify(user)
);

suGuncelle();

}

function suGuncelle(){

let user=
JSON.parse(localStorage.getItem("user"));

document.getElementById("suSayac")
.innerHTML=
`${user.su||0} / 8 Bardak`;

}

function bildirimKontrol(){

let user=
JSON.parse(localStorage.getItem("user"));

if((user.su||0)<4){

setTimeout(()=>{

alert("💧 Bugün daha fazla su içmeyi unutma");

},1500);

}

}

function agriKaydet(){

const agri=
document.getElementById("agri").value;

const belirti=
document.getElementById("belirti").value;

let gecmis=
JSON.parse(localStorage.getItem("gecmis")) || [];

gecmis.push({

tarih:new Date().toLocaleDateString("tr-TR"),
agri:agri,
belirti:belirti

});

localStorage.setItem(
"gecmis",
JSON.stringify(gecmis)
);

agriAnalizi();
grafikCiz();
gecmisiGoster();

}

function agriAnalizi(){

let gecmis=
JSON.parse(localStorage.getItem("gecmis")) || [];

if(gecmis.length===0){
return;
}

const son=
parseInt(
gecmis[gecmis.length-1].agri
);

let renk="green";

if(son>=4) renk="orange";
if(son>=7) renk="red";

document.getElementById("agriBar")
.innerHTML=

`
<div class="agriBarDis">
<div
class="agriBarIc"
style="
width:${son*10}%;
background:${renk};
">
</div>
</div>
`;

document.getElementById("oneriler")
.innerHTML=

`<p>Ağrı Seviyesi: ${son}/10</p>`;

}

function gecmisiGoster(){

let gecmis=
JSON.parse(localStorage.getItem("gecmis")) || [];

let html="";

for(let i=gecmis.length-1;i>=0;i--){

html+=

`
<div class="kayitKart">

<button
class="silBtn"
onclick="kayitSil(${i})">
❌
</button>

<p>${gecmis[i].tarih}</p>

<p>💢 ${gecmis[i].agri}/10</p>

<p>${gecmis[i].belirti}</p>

</div>
`;

}

document.getElementById("gecmisListe")
.innerHTML=html;

}

function kayitSil(index){

let gecmis=
JSON.parse(localStorage.getItem("gecmis")) || [];

gecmis.splice(index,1);

localStorage.setItem(
"gecmis",
JSON.stringify(gecmis)
);

gecmisiGoster();
grafikCiz();

}

function tumKayitlariSil(){

localStorage.removeItem("gecmis");

gecmisiGoster();
grafikCiz();

}

function grafikCiz(){

const gecmis=
JSON.parse(localStorage.getItem("gecmis")) || [];

const labels=
gecmis.map(x=>x.tarih);

const data=
gecmis.map(x=>x.agri);

const ctx=
document.getElementById("agriGrafik");

if(!ctx){
return;
}

if(grafik){
grafik.destroy();
}

grafik=
new Chart(ctx,{

type:"line",

data:{

labels:labels,

datasets:[{

label:"Ağrı",

data:data,

borderWidth:3

}]

}

});

}

function takvimGoster(){

const user=
JSON.parse(localStorage.getItem("user"));

const alan=
document.getElementById("takvimBilgi");

const bugun=
new Date();

const yil=
bugun.getFullYear();

const ay=
bugun.getMonth();

const ilkGun=
new Date(yil,ay,1).getDay();

const toplamGun=
new Date(yil,ay+1,0).getDate();

let reglGun=[];
let ovulasyonGun=-1;

if(user && user.reglTarihi){

const sonRegl=
new Date(user.reglTarihi);

const fark=
Math.floor(
(bugun-sonRegl)/(1000*60*60*24)
);

const donguGunu=
(fark%28)+1;

const sonrakiRegl=
new Date(bugun);

sonrakiRegl.setDate(
bugun.getDate()+(28-donguGunu)
);

for(let i=0;i<5;i++){

let g=
new Date(sonrakiRegl);

g.setDate(g.getDate()+i);

if(
g.getMonth()===ay &&
g.getFullYear()===yil
){

reglGun.push(g.getDate());

}

}

let ovu=
new Date(sonrakiRegl);

ovu.setDate(ovu.getDate()-14);

if(
ovu.getMonth()===ay &&
ovu.getFullYear()===yil
){

ovulasyonGun=
ovu.getDate();

}

}

let html=`

<div style="
display:grid;
grid-template-columns:repeat(7,1fr);
gap:5px;
text-align:center;
">

<div>Pzt</div>
<div>Sal</div>
<div>Çar</div>
<div>Per</div>
<div>Cum</div>
<div>Cmt</div>
<div>Paz</div>

`;

for(let i=1;i<(ilkGun===0?7:ilkGun);i++){

html+=`<div></div>`;

}

for(let gun=1;gun<=toplamGun;gun++){

let renk="#fff";

if(reglGun.includes(gun)){

renk="#ff6b81";

}

if(gun===ovulasyonGun){

renk="#7bed9f";

}

html+=`

<div style="
padding:10px;
border-radius:12px;
background:${renk};
box-shadow:0 1px 4px rgba(0,0,0,.1);
">
${gun}
</div>

`;

}

html+=`</div>

<br>

<p>🩸 kırmızı = Regl Tahmini</p>
<p>🥚 Yeşil = Ovülasyon</p>

`;

alan.innerHTML=html;

}


document.getElementById("takvimBilgi")
.innerHTML=html;


function istatistikGoster(){

const gecmis=
JSON.parse(localStorage.getItem("gecmis")) || [];

if(gecmis.length===0){

document.getElementById("istatistikBilgi")
.innerHTML="Veri yok";

return;

}

let toplam=0;

gecmis.forEach(k=>{

toplam+=parseInt(k.agri);

});

const ortalama=
(toplam/gecmis.length).toFixed(1);

document.getElementById("istatistikBilgi")
.innerHTML=

`
<p>📊 Toplam Kayıt: ${gecmis.length}</p>
<p>💢 Ortalama Ağrı: ${ortalama}</p>
`;

}

function veriIndir(){

const veri={

user:JSON.parse(localStorage.getItem("user")),
gecmis:JSON.parse(localStorage.getItem("gecmis"))

};

const blob=
new Blob(
[JSON.stringify(veri,null,2)],
{type:"application/json"}
);

const a=
document.createElement("a");

a.href=
URL.createObjectURL(blob);

a.download=
"regl-verileri.json";

a.click();

}

setTimeout(()=>{

const btn=
document.getElementById("temaBtn");

if(btn){

btn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});

}

},100);

function cikisYap(){

document.getElementById("anaPanel").style.display="none";

document.getElementById("girisEkrani").style.display="block";

alert("Çıkış yapıldı");

}

function veriYukle(){

const dosya=
document.getElementById("dosyaSec").files[0];

if(!dosya){

alert("Dosya seç");

return;

}

const okuyucu=
new FileReader();

okuyucu.onload=function(e){

const veri=
JSON.parse(e.target.result);

if(veri.user){

localStorage.setItem(
"user",
JSON.stringify(veri.user)
);

}

if(veri.gecmis){

localStorage.setItem(
"gecmis",
JSON.stringify(veri.gecmis)
);

}

alert("Veriler yüklendi");

};

okuyucu.readAsText(dosya);

}