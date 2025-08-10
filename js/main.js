
//   فلترة الصور
document.querySelectorAll('.filter button').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.getAttribute('data-filter');
    document.querySelectorAll('.modle .box').forEach(box => {
      if (filter === 'all' || box.classList.contains(filter)) {
        box.style.display = 'block'; 
      } else {
        box.style.display = 'none'; 
      }
    });
  });
});


// الهيرو
document.addEventListener('DOMContentLoaded', function () {
  window.addEventListener('scroll', function () {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
});
// كتابة الاسم
const mytext="i am lobna ghaly work as free time and remotly";
const typing=document.getElementById("typing");
let index=0;

// تابع الكتابة
function type(){
  if (index<mytext.length){
typing.textContent +=mytext.charAt(index);
index++
setTimeout(type,120)
  }
}
type();
  

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
// إضافة للأزرار
document.querySelectorAll('.view-btn').forEach(button => {
  button.addEventListener('click', (e) => {
    const imgSrc = e.target.previousElementSibling.getAttribute('src');
    document.querySelector('.lightbox img').setAttribute('src', imgSrc);
    document.querySelector('.lightbox').style.display = 'flex';
  });
});

// زر الإغلاق
document.querySelector('.lightbox .close').addEventListener('click', () => {
  document.querySelector('.lightbox').style.display = 'none';
});
 
// زر للاعلى 

function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");

  let delay = 0;

  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint && !reveals[i].classList.contains("active")) {
    
      reveals[i].style.transitionDelay = `${delay}s`;
      reveals[i].classList.add("active");
      delay += 0.2; 
    }
  }
}



const socialBtn = document.getElementById('socialBtn');
const socialIcons = document.getElementById('socialIcons');
let isIconsVisible = false;


socialBtn.addEventListener('click', () => {
  isIconsVisible = !isIconsVisible;
  socialIcons.style.display = isIconsVisible ? 'flex' : 'none';
});

// تبديل الوضع للايت
let lightMode=localStorage.getItem('LightMode')
const themeSwazitch=document.getElementById('theme-switc')

const enableLightMode=()=>{
  document.body.classList.add('LightMode');
  localStorage.setItem('LightMode','Active')
}

const disableLightMode=()=>{
  document.body.classList.remove('LightMode');
  localStorage.setItem('LightMode',null)
}
 
if(lightMode ==="Active") enableLightMode();

themeSwazitch.addEventListener("click",() =>{
  lightMode = localStorage.getItem('LightMode'); 
  lightMode !=="Active" ? enableLightMode() : disableLightMode();

})




