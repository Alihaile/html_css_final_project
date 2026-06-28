// using scroll event and getBoundingClientRect()
// const home = document.querySelector('#home')
// const header = document.querySelector("#main-header");

// window.addEventListener("scroll", () => {

//     // console.log("before: ", home.getBoundingClientRect().bottom)
//     const bottom = home.getBoundingClientRect().bottom;
//     if (bottom < 0) {
//         // console.log("after: ", home.getBoundingClientRect().bottom)

//         header.classList.add("sticky-background");

//     } else if (bottom > 0) {

//         header.classList.remove("sticky-background");

//     }

// });

// modern: using IntersctionObserver
const header = document.querySelector('#main-header');
const home = document.querySelector('#home-start')

const observer = new IntersectionObserver((enteries) => {

    const entery = enteries[0];

    console.log("Top: ", entery.boundingClientRect.top)
    console.log("Bottom: ", entery.boundingClientRect.bottom)
    const top = entery.boundingClientRect.top;
    const bottom = entery.boundingClientRect.bottom;
    // alert('yes')
    header.classList.toggle("sticky-background", !entery.isIntersecting);

});

observer.observe(home);

//  menu triggers
const bars = document.querySelector(".menu-trigger .fa-bars");
const trigger = document.querySelector(".menu-trigger");
const times = document.querySelector(".menu-trigger .fa-times");
const menu = document.querySelector(".main-menu");

bars.addEventListener("click", (e) => {
    e.preventDefault();
});

bars.addEventListener("click", (e) => {
    e.preventDefault();

    bars.dataset.vissible = bars.dataset.vissible === "true" ? "false" : "true";
    times.dataset.vissible = times.dataset.vissible === "false" ? "true" : "false";
    menu.dataset.vissible = menu.dataset.vissible === "false" ? "true" : "false";
})

times.addEventListener("click", (e) => {
    e.preventDefault();

    times.dataset.vissible = times.dataset.vissible === "false" ? "true" : "false";
    bars.dataset.vissible = bars.dataset.vissible === "true" ? "false" : "true";
    menu.dataset.vissible = menu.dataset.vissible === "false" ? "true" : "false";
})
