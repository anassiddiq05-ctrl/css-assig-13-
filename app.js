// dropdown product function (6 function)
$(document).ready(function(){
    $('#down').click(function(){
        $('#items').slideDown()
    })
})

$(document).ready(function(){
    $('#down').click(function(){
        $('#up').show()
    })
})

$(document).ready(function(){
    $('#down').click(function(){
        $('#down').hide()
    })
})

$(document).ready(function(){
    $('#up').click(function(){
        $('#items').slideUp()
    })
})

$(document).ready(function(){
    $('#up').click(function(){
        $('#down').show()
    })
})

$(document).ready(function(){
    $('#up').click(function(){
        $('#up').hide()
    })
})

// <!-- Crausal Slider -->

const slides = document.querySelector(".slides");
const slide = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
let index = 0;

function showSlide(i) {
  if (i >= slide.length) index = 0;
  if (i < 0) index = slide.length - 1;
  slides.style.transform = `translateX(${-index * 100}%)`;
}

next.addEventListener("click", () => {
  index++;
  showSlide(index);
});

prev.addEventListener("click", () => {
  index--;
  showSlide(index);
});

// Auto-slide every 3.5 seconds
setInterval(() => {
  index++;
  showSlide(index);
}, 3500);

