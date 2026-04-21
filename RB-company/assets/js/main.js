var owl = $(".hero-slider");

owl.owlCarousel({
    items: 1,
    loop: true,
    nav: false,
    dots: true,
    autoplay: true,
    autoplayTimeout: 5000,
    smartSpeed: 1200
});


/* animation instant restart on slide change */

owl.on("translate.owl.carousel", function () {

    $(".slide-item *").css("animation", "none");

    setTimeout(function () {

        $(".owl-item.active .corner-shape").css("animation", "fadeLeft 1.2s ease");
        $(".owl-item.active .container-img").css("animation", "dropDown 1.5s ease");
        $(".owl-item.active .truck-img").css("animation", "truckMove 1.6s ease");
        $(".owl-item.active .badge-img").css("animation", "bounceIn 1.8s ease");

        $(".owl-item.active .sub-title").css("animation", "fadeUp 0.8s ease");
        $(".owl-item.active h1").css("animation", "fadeUp 1s ease");
        $(".owl-item.active .desc").css("animation", "fadeUp 1.2s ease");
        $(".owl-item.active .btn-main").css("animation", "fadeUp 1.4s ease");

    }, 50);

});



const tabs = document.querySelectorAll(".why-tab");

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tabs.forEach(item => {
            item.classList.remove("active");
            item.querySelector(".tab-content").classList.remove("show");
        });

        tab.classList.add("active");
        tab.querySelector(".tab-content").classList.add("show");

    });

});




$('.clients-slider').owlCarousel({
    loop: true,
    margin: 40,
    nav: false,
    dots: false,
    autoplay: true,
    autoplayTimeout: 1000,
    autoplayHoverPause: true,
    responsive: {

        0: {
            items: 2
        },

        600: {
            items: 3
        },

        1000: {
            items: 5
        }

    }
});


/* COUNTER ANIMATION */


document.addEventListener("DOMContentLoaded", function () {

    const counters = document.querySelectorAll(".counter");
    const speed = 200;

    const startCounter = (counter) => {

        const target = +counter.getAttribute("data-target");

        let count = 0;

        const update = () => {

            const increment = target / speed;

            if (count < target) {

                count += increment;
                counter.innerText = Math.ceil(count);

                requestAnimationFrame(update);

            } else {

                counter.innerText = target;

            }

        };

        update();
    };


    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                startCounter(entry.target);

                observer.unobserve(entry.target);

            }

        });

    }, { threshold: 0.2 }); // lower threshold fixes trigger issue


    counters.forEach(counter => observer.observe(counter));

});




/* RUN WHEN SECTION VISIBLE */

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            counters.forEach(counter => startCounter(counter));

            observer.disconnect();

        }

    });

}, {
    threshold: 0.6
});


observer.observe(document.querySelector('.exp-right'));




document.addEventListener("DOMContentLoaded", function () {

    const header = document.querySelector(".top-header");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 80) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }

    });

});





document.querySelectorAll(".faq-question").forEach(item => {
    item.addEventListener("click", () => {

        let parent = item.parentElement;
        let icon = item.querySelector(".icon");

        parent.classList.toggle("active");

        icon.textContent = parent.classList.contains("active") ? "−" : "+";
    });
});









window.addEventListener("scroll", function () {
  const btn = document.getElementById("backToTop");

  if (window.scrollY > 300) {
    btn.classList.add("show");
  } else {
    btn.classList.remove("show");
  }
});
