const galleryItems = document.querySelectorAll(".gallery-item img");

const lightbox = document.querySelector(".lightbox");

const lightboxImg = document.querySelector(".lightbox-img");

const closeBtn = document.querySelector(".close-lightbox");

galleryItems.forEach(image=>{

    image.addEventListener("click",()=>{

        lightbox.style.display="flex";

        lightboxImg.src=image.src;

    });

});

closeBtn.addEventListener("click",()=>{

    lightbox.style.display="none";

});

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

});

const cards = document.querySelectorAll(".testimonial-card");
const dots = document.querySelectorAll(".dot");

const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let current = 0;
let interval;

function showSlide(index){

    cards.forEach(card=>card.classList.remove("active"));
    dots.forEach(dot=>dot.classList.remove("active"));

    cards[index].classList.add("active");
    dots[index].classList.add("active");

    current=index;

}

next.addEventListener("click",()=>{

    let index=current+1;

    if(index>=cards.length){

        index=0;

    }

    showSlide(index);

});

prev.addEventListener("click",()=>{

    let index=current-1;

    if(index<0){

        index=cards.length-1;

    }

    showSlide(index);

});

dots.forEach((dot,index)=>{

    dot.addEventListener("click",()=>{

        showSlide(index);

    });

});

function autoSlide(){

    interval=setInterval(()=>{

        let index=current+1;

        if(index>=cards.length){

            index=0;

        }

        showSlide(index);

    },5000);

}

autoSlide();

const container=document.querySelector(".testimonial-container");

container.addEventListener("mouseenter",()=>{

    clearInterval(interval);

});

container.addEventListener("mouseleave",()=>{

    autoSlide();

});

const reservationForm = document.getElementById("reservationForm");

const popup = document.querySelector(".success-popup");

reservationForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    popup.classList.add("show");

    reservationForm.reset();

    setTimeout(()=>{

        popup.classList.remove("show");

    },3000);

});

/*==========================
    SCROLL REVEAL
==========================*/

const reveals = document.querySelectorAll(".reveal");

function revealSections(){

    reveals.forEach(section=>{

        const windowHeight = window.innerHeight;

        const top = section.getBoundingClientRect().top;

        const revealPoint = 120;

        if(top < windowHeight - revealPoint){

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();

/*==========================
      NAVBAR SCROLL
==========================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        navbar.classList.add("scrolled");

    }

    else{

        navbar.classList.remove("scrolled");

    }

});