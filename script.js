// ===== THREE JS BACKGROUND =====
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#bg"),
  alpha: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

camera.position.z = 5;

// PARTICLES
const geo = new THREE.BufferGeometry();
const vertices = [];

for (let i = 0; i < 900; i++) {
  vertices.push(
    (Math.random() - 0.5) * 10,
    (Math.random() - 0.5) * 10,
    (Math.random() - 0.5) * 10
  );
}

geo.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(vertices, 3)
);

const mat = new THREE.PointsMaterial({
  color: 0x38bdf8,
  size: 0.02
});

const particles = new THREE.Points(geo, mat);
scene.add(particles);

// ANIMATION
function animate() {
  requestAnimationFrame(animate);
  particles.rotation.y += 0.0008;
  renderer.render(scene, camera);
}
animate();

// RESPONSIVE FIX
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ===== TYPING EFFECT =====
const roles = [
  "Frontend Developer",
  "Computer Science and Engineering Student ",
  "Creative Coder"
];

let i = 0;
let j = 0;
let isDeleting = false;

const typingElement = document.querySelector(".typing");

function typeEffect() {
  if (!typingElement) return;

  let current = roles[i];

  if (!isDeleting) {
    typingElement.textContent = current.substring(0, j++);
    if (j > current.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
      return;
    }
  } else {
    typingElement.textContent = current.substring(0, j--);
    if (j === 0) {
      isDeleting = false;
      i = (i + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

// START ONLY ONCE 
typeEffect();



// SCROLL ANIMATION
const items = document.querySelectorAll(".timeline-item");

function showOnScroll() {
  const trigger = window.innerHeight * 0.85;

  items.forEach(item => {
    if (item.getBoundingClientRect().top < trigger) {
      item.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showOnScroll);
showOnScroll();


// FULL MODAL FUNCTION
function openModal(src) {
  const modal = document.getElementById("certModal");
  const img = document.getElementById("modalImg");

  modal.style.display = "block";
  img.src = src;
}

function closeModal() {
  document.getElementById("certModal").style.display = "none";
}

// CLOSE ON OUTSIDE CLICK
window.onclick = function(e) {
  const modal = document.getElementById("certModal");
  if (e.target === modal) {
    modal.style.display = "none";
  }
};


