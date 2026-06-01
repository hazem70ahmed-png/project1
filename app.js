/* ==========================================
   HAZEM MOTORS DATA
========================================== */

const cars = [
{
id:1,
category:"luxury",
brand:"Mercedes-Benz",
name:"S-Class Maybach",
price:"12,500,000 EGP",
image:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80",
description:"The pinnacle of luxury, craftsmanship and innovation.",
specs:{
power:"630 HP",
speed:"250 KM/H",
engine:"V12"
}
},

{
id:2,
category:"sport",
brand:"Ferrari",
name:"SF90 Stradale",
price:"18,900,000 EGP",
image:"https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&q=80",
description:"Hybrid performance masterpiece built for speed.",
specs:{
power:"986 HP",
speed:"340 KM/H",
engine:"V8 Hybrid"
}
},

{
id:3,
category:"suv",
brand:"Range Rover",
name:"Autobiography",
price:"9,750,000 EGP",
image:"https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&q=80",
description:"Luxury SUV with exceptional comfort and capability.",
specs:{
power:"530 HP",
speed:"250 KM/H",
engine:"V8"
}
},

{
id:4,
category:"electric",
brand:"Tesla",
name:"Model S Plaid",
price:"6,800,000 EGP",
image:"https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200&q=80",
description:"The future of electric performance.",
specs:{
power:"1020 HP",
speed:"322 KM/H",
engine:"Electric"
}
},

{
id:5,
category:"sport",
brand:"Lamborghini",
name:"Huracán EVO",
price:"16,500,000 EGP",
image:"https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=80",
description:"Aggressive Italian engineering at its finest.",
specs:{
power:"640 HP",
speed:"325 KM/H",
engine:"V10"
}
},

{
id:6,
category:"luxury",
brand:"Rolls-Royce",
name:"Ghost",
price:"21,000,000 EGP",
image:"https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80",
description:"Ultimate handcrafted luxury experience.",
specs:{
power:"563 HP",
speed:"250 KM/H",
engine:"V12"
}
}
];

/* ==========================================
   BRANDS
========================================== */

const brands = [
"Mercedes-Benz",
"BMW",
"Audi",
"Porsche",
"Ferrari",
"Lamborghini",
"Bentley",
"Rolls-Royce",
"Tesla",
"Range Rover",
"Maserati",
"Bugatti"
];

/* ==========================================
   TESTIMONIALS
========================================== */

const testimonials = [
{
name:"Ahmed Hassan",
role:"Business Owner",
text:"Exceptional service from beginning to delivery. Kareem Motors exceeded every expectation."
},
{
name:"Omar Khaled",
role:"Entrepreneur",
text:"The finest showroom in Egypt. Professional team and incredible vehicle selection."
},
{
name:"Mohamed Adel",
role:"CEO",
text:"Purchased my dream Ferrari here. Every detail was handled perfectly."
},
{
name:"Karim Mostafa",
role:"Investor",
text:"Premium experience that truly feels world class."
},
{
name:"Youssef Ali",
role:"Architect",
text:"Excellent after-sales support and unmatched professionalism."
},
{
name:"Mahmoud Tarek",
role:"Engineer",
text:"Luxury experience from start to finish. Highly recommended."
}
];

/* ==========================================
   RENDER CARS
========================================== */

const carsGrid = document.getElementById("carsGrid");

function renderCars(category = "all") {

carsGrid.innerHTML = "";

const filtered =
category === "all"
? cars
: cars.filter(car => car.category === category);

filtered.forEach(car => {

carsGrid.innerHTML += `
<div class="car-card reveal"
onclick="openCar(${car.id})">

<div class="car-img">
<img src="${car.image}" alt="${car.name}">
</div>

<div class="car-body">

<div class="car-brand">
${car.brand}
</div>

<h3 class="car-title">
${car.name}
</h3>

<p class="car-desc">
${car.description}
</p>

<div class="car-specs">

<div class="car-spec">
<span>${car.specs.power}</span>
Power
</div>

<div class="car-spec">
<span>${car.specs.speed}</span>
Speed
</div>

<div class="car-spec">
<span>${car.specs.engine}</span>
Engine
</div>

</div>

<div class="car-price">
${car.price}
</div>

</div>

</div>
`;

});

observeReveal();
}

/* ==========================================
   FILTER BUTTONS
========================================== */

document.querySelectorAll(".filter-btn")
.forEach(button => {

button.addEventListener("click", () => {

document
.querySelectorAll(".filter-btn")
.forEach(btn => btn.classList.remove("active"));

button.classList.add("active");

renderCars(
button.dataset.filter
);

});

});
/* ==========================================
   CAR MODAL
========================================== */

const modal = document.getElementById("modal");

function openCar(id){

const car = cars.find(item => item.id === id);

document.getElementById("modalImg").src =
car.image;

document.getElementById("modalBrand").innerHTML =
car.brand;

document.getElementById("modalTitle").innerHTML =
car.name;

document.getElementById("modalDesc").innerHTML =
car.description;

document.getElementById("modalPrice").innerHTML =
car.price;

document.getElementById("modalSpecs").innerHTML = `
<div class="car-spec">
<span>${car.specs.power}</span>
Power
</div>

<div class="car-spec">
<span>${car.specs.speed}</span>
Speed
</div>

<div class="car-spec">
<span>${car.specs.engine}</span>
Engine
</div>
`;

modal.classList.add("active");

document.body.style.overflow = "hidden";

}

function closeModal(){

modal.classList.remove("active");

document.body.style.overflow = "auto";

}

modal.addEventListener("click",(e)=>{

if(e.target === modal){
closeModal();
}

});

/* ==========================================
   BRANDS TRACK
========================================== */

const brandsTrack =
document.getElementById("brandsTrack");

function renderBrands(){

const doubledBrands = [
...brands,
...brands
];

brandsTrack.innerHTML =
doubledBrands
.map(brand => `
<div class="brand-item">
${brand}
</div>
`)
.join("");

}

renderBrands();

/* ==========================================
   TESTIMONIALS
========================================== */

const testimonialsGrid =
document.getElementById("testimonialsGrid");

function renderTestimonials(){

testimonialsGrid.innerHTML =
testimonials.map(item => `

<div class="testimonial-card reveal">

<div class="testimonial-stars">
★★★★★
</div>

<div class="testimonial-text">
"${item.text}"
</div>

<div class="testimonial-user">

<div class="testimonial-avatar">
${item.name.charAt(0)}
</div>

<div>
<div class="testimonial-name">
${item.name}
</div>

<div class="testimonial-role">
${item.role}
</div>
</div>

</div>

</div>

`).join("");

}

renderTestimonials();

/* ==========================================
   CUSTOM CURSOR
========================================== */

const cursor =
document.getElementById("cursor");

const cursorRing =
document.getElementById("cursorRing");

document.addEventListener("mousemove",(e)=>{

cursor.style.left =
e.clientX + "px";

cursor.style.top =
e.clientY + "px";

cursorRing.style.left =
e.clientX + "px";

cursorRing.style.top =
e.clientY + "px";

});

/* Hover Effects */

document
.querySelectorAll(
"a,button,.car-card"
)
.forEach(el=>{

el.addEventListener("mouseenter",()=>{

cursorRing.style.width = "70px";
cursorRing.style.height = "70px";

});

el.addEventListener("mouseleave",()=>{

cursorRing.style.width = "40px";
cursorRing.style.height = "40px";

});

});

/* ==========================================
   NAVBAR SCROLL EFFECT
========================================== */

const navbar =
document.getElementById("navbar");

window.addEventListener("scroll",()=>{

if(window.scrollY > 100){

navbar.classList.add("scrolled");

}else{

navbar.classList.remove("scrolled");

}

});
/* ==========================================
   LANGUAGE TOGGLE
========================================== */

let currentLang = "en";

const langToggle =
document.getElementById("langToggle");

function switchLanguage(){

currentLang =
currentLang === "en"
? "ar"
: "en";

document.documentElement.lang =
currentLang;

document.documentElement.dir =
currentLang === "ar"
? "rtl"
: "ltr";

langToggle.textContent =
currentLang === "en"
? "عربي"
: "English";

/* Text Elements */

document
.querySelectorAll(
"[data-en][data-ar]"
)
.forEach(el=>{

if(
el.hasAttribute("data-en") &&
el.hasAttribute("data-ar")
){

el.innerHTML =
currentLang === "en"
? el.dataset.en
: el.dataset.ar;

}

});

/* Placeholders */

document
.querySelectorAll(
"[data-placeholder-en]"
)
.forEach(el=>{

el.placeholder =
currentLang === "en"
? el.dataset.placeholderEn
: el.dataset.placeholderAr;

});

}

langToggle.addEventListener(
"click",
switchLanguage
);

/* ==========================================
   REVEAL ON SCROLL
========================================== */

function observeReveal(){

const reveals =
document.querySelectorAll(".reveal");

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add(
"active"
);

}

});

},

{
threshold:0.15
}

);

reveals.forEach(item=>{

observer.observe(item);

});

}

observeReveal();

/* ==========================================
   SMOOTH NAVIGATION
========================================== */

document
.querySelectorAll(
'nav a[href^="#"]'
)
.forEach(link=>{

link.addEventListener(
"click",
function(e){

e.preventDefault();

const target =
document.querySelector(
this.getAttribute("href")
);

if(target){

target.scrollIntoView({
behavior:"smooth"
});

}

});

});

/* ==========================================
   COUNTER ANIMATION
========================================== */

const counters =
document.querySelectorAll(".stat-num");

const counterObserver =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(!entry.isIntersecting)
return;

const counter =
entry.target;

const targetText =
counter.innerText;

const target =
parseInt(
targetText.replace(/\D/g,'')
);

let current = 0;

const update = ()=>{

current += Math.ceil(
target / 60
);

if(current >= target){

counter.innerHTML =
targetText;

}else{

counter.innerHTML =
current;

requestAnimationFrame(
update
);

}

};

update();

counterObserver.unobserve(
counter
);

});

},

{
threshold:0.5
}

);

counters.forEach(counter=>{

counterObserver.observe(
counter
);

});

/* ==========================================
   CONTACT FORM
========================================== */

function handleSubmit(e){

e.preventDefault();

const btn = e.target;

const oldText =
btn.innerHTML;

btn.innerHTML =
currentLang === "en"
? "Sending..."
: "جارٍ الإرسال...";

btn.disabled = true;

setTimeout(()=>{

btn.innerHTML =
currentLang === "en"
? "Message Sent ✓"
: "تم الإرسال ✓";

setTimeout(()=>{

btn.innerHTML =
oldText;

btn.disabled = false;

},2500);

},1500);

}

/* ==========================================
   HERO PARALLAX
========================================== */

const heroImage =
document.querySelector(".hero-img");

window.addEventListener(
"scroll",
()=>{

const scrolled =
window.pageYOffset;

if(heroImage){

heroImage.style.transform =
`translateY(${scrolled * 0.2}px)`;

}

}
);

/* ==========================================
   INITIALIZE
========================================== */

document.addEventListener(
"DOMContentLoaded",
()=>{

renderCars();

renderBrands();

renderTestimonials();

observeReveal();

}
);