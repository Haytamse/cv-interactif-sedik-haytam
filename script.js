const faders = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
    faders.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            el.classList.add('show');
        }
    });
});

function toggleMore() {
    let sec = document.getElementById("more");
    sec.style.display = sec.style.display === "none" ? "block" : "none";
}

function animateCounter(id, max) {
    let count = 0;
    let speed = 20;
    let obj = document.getElementById(id);

    let interval = setInterval(() => {
        if (count >= max) clearInterval(interval);
        obj.innerText = count++;
    }, speed);
}

window.onload = () => {
    animateCounter("stat1", 12);
    animateCounter("stat2", 5);
    animateCounter("stat3", 2);
};

window.addEventListener("scroll", () => {
    const links = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section");

    let current = "";

    sections.forEach((sec) => {
        let top = sec.offsetTop - 150;
        if (scrollY >= top) current = sec.getAttribute("id");
    });

    links.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
});
