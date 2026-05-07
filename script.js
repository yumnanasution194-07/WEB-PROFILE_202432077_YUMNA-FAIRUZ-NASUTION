// script.js

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

  navLinks.classList.toggle("show");

});

window.addEventListener("load",()=>{

  document
  .getElementById("loader")
  .classList.add("hide");

});

const darkBtn =
document.getElementById("darkToggle");

/* cek mode sebelumnya */

if(localStorage.getItem("theme") === "dark"){

  document.body.classList.add("dark");

}

/* tombol dark mode */

if(darkBtn){

  darkBtn.onclick = ()=>{

    document.body.classList.toggle("dark");

    /* simpan mode */

    if(document.body.classList.contains("dark")){

      localStorage.setItem(
      "theme",
      "dark"
      );

    }else{

      localStorage.setItem(
      "theme",
      "light"
      );

    }

  };

}

window.addEventListener("scroll",()=>{

  const scrollY=window.scrollY;

  document.querySelector(".fish1")
  .style.transform=
  `translateY(${scrollY * 0.08}px)`;

  document.querySelector(".fish2")
  .style.transform=
  `translateY(${scrollY * -0.06}px)`;

  document.querySelector(".whale")
  .style.transform=
  `translateX(${scrollY * 0.05}px)`;

});

const hiddenCards=
  document.querySelectorAll(
  ".card,.timeline-card,.achievement-card,.app-card"
  );

window.addEventListener("scroll",()=>{

  hiddenCards.forEach(card=>{

    const top=
    card.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){
      card.classList.add("show-card");
      card.classList.remove("hidden-card");
    }

  });

});

hiddenCards.forEach(card=>{
  card.classList.add("hidden-card");
});

