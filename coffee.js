// ===== Testimonial Slider =====
const slider = document.getElementById('testimonial-slider');
let index = 0;
const total = slider.children.length;
setInterval(() => {
  index++;
  if(index >= total) index = 0;
  slider.style.transform = `translateX(-${index * 100}%)`;
}, 4000);

// ===== Scroll Animations =====
const faders = document.querySelectorAll('.fade');

const appearOptions = { threshold: 0.3, rootMargin: "0px 0px -50px 0px" };
const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

// ===== Menu Slider =====
const track = document.querySelector(".menu-track");
const items = document.querySelectorAll(".menu-item");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");
let menuIndex = 0;

function updateMenu() {
  track.style.transform = `translateX(-${menuIndex * 100}%)`;
}

next.onclick = () => {
  menuIndex = (menuIndex + 1) % items.length;
  updateMenu();
};

prev.onclick = () => {
  menuIndex = (menuIndex - 1 + items.length) % items.length;
  updateMenu();
};

// ===== Newsletter Subscribe Toast Message =====
const newsletterForm = document.getElementById('newsletter-form');
const toast = document.getElementById('toast');

newsletterForm.addEventListener('submit', function(e){
  e.preventDefault(); // Page reload na ho

  const emailInput = newsletterForm.querySelector('input[type="email"]');
  const email = emailInput.value;

  // Toast show karna
  toast.textContent = `Thank you for subscribing, ${email}! ☕`;
  toast.classList.add('show');

  // 3 seconds me hide ho jaye
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);

  // Input field clear ho jaye
  emailInput.value = '';
});
const orderForm = document.getElementById("order-now-form");
const orderToast = document.getElementById("order-toast");

orderForm.addEventListener("submit", function(e) {
  e.preventDefault(); // prevent page reload

  // Show toast message
  orderToast.classList.add("show");

  // Hide after 3 seconds
  setTimeout(() => {
    orderToast.classList.remove("show");
  }, 3000);

  // Reset form
  orderForm.reset();
});



