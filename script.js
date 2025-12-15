/* Hero Animations */
gsap.from(".intro", { opacity: 0, y: 10, duration: 1 });
gsap.from(".name span", {
  opacity: 0,
  y: 40,
  stagger: 0.15,
  duration: 1.2,
  delay: 0.2
});
gsap.from(".subtitle", { opacity: 0, y: 20, duration: 1, delay: 0.6 });
gsap.from(".cta", { opacity: 0, duration: 1, delay: 1 });
gsap.from(".hero-actions", { opacity: 0, duration: 1, delay: 1.2 });

/* Tab Scroll */
const tabs = document.querySelectorAll(".tab");
const sections = document.querySelectorAll(".section");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    document
      .getElementById(tab.dataset.target)
      .scrollIntoView({ behavior: "smooth" });
  });
});

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    if (pageYOffset >= section.offsetTop - 200) {
      current = section.id;
    }
  });

  tabs.forEach(tab => {
    tab.classList.toggle("active", tab.dataset.target === current);
  });
});

/* Background Waves */
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
resize();
addEventListener("resize", resize);

let t = 0;
function draw() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle = "rgba(255,255,255,0.05)";
  for (let y = 0; y < canvas.height; y += 18) {
    ctx.beginPath();
    for (let x = 0; x < canvas.width; x += 20) {
      ctx.lineTo(x, y + Math.sin((x + t) * 0.01 + y * 0.02) * 18);
    }
    ctx.stroke();
  }
  t += 0.6;
  requestAnimationFrame(draw);
}
draw();



