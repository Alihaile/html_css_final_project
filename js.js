// using scroll event and getBoundingClientRect()
const home = document.querySelector('#home')
const header = document.querySelector("#main-header");

window.addEventListener("scroll", () => {

    console.log("before: ", home.getBoundingClientRect().bottom)
    const bottom = home.getBoundingClientRect().bottom;
    if (bottom < 0) {
        console.log("after: ", home.getBoundingClientRect().bottom)

        header.classList.add("sticky-background");

    } else if (bottom > 0) {

        header.classList.remove("sticky-background");

    }

});

// modern: using IntersctionObserver
// const header = document.querySelector('#main-header');
// const home = document.querySelector('#home')

// const observer = new IntersectionObserver((enteries) => {

//     const entery = enteries[0];

//     // alert('yes')
//     if (!entery.isIntersecting) {
//         header.classList.add('sticky-background');
//     } else {
//         header.classList.remove('sticky-background');
//     }
// });

// observer.observe(home);

//  menu triggers
const bars = document.querySelector(".menu-trigger .fa-bars");
const times = document.querySelector(".menu-trigger .fa-times");
const menu = document.querySelector(".main-menu");

bars.addEventListener("click", () => {
    bars.dataset.vissible = bars.dataset.vissible === "true" ? "false" : "true";
    times.dataset.vissible = times.dataset.vissible === "false" ? "true" : "false";
    menu.dataset.vissible = menu.dataset.vissible === "false" ? "true" : "false";
})

times.addEventListener("click", () => {
    times.dataset.vissible = times.dataset.vissible === "false" ? "true" : "false";
    bars.dataset.vissible = bars.dataset.vissible === "true" ? "false" : "true";
    menu.dataset.vissible = menu.dataset.vissible === "false" ? "true" : "false";
})
