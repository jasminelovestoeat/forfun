/* Start of Hero 1 */
const icarus = document.querySelector('.icarus');
const shadow = document.querySelector('.shadow');
const toggleBtn = document.querySelector('.toggle-btn');
const animateBtn = document.querySelector('.animate-btn');
const buttonGroup = document.querySelector('.button-group');
let isVisible = true;

window.addEventListener('scroll', () => {
  if (!isVisible) return;
  const scrollY = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const progress = scrollY / docHeight;
  const fallRange = window.innerHeight * 0.8;
  const fallY = progress * fallRange;
  icarus.style.top = fallY + 'px';
  const scale = 0.7 + progress * 0.8;
  const opacity = 0.2 + progress * 0.5;
  shadow.style.transform = `translateX(-50%) scale(${scale})`;
  shadow.style.opacity = opacity;
});

toggleBtn.addEventListener('click', () => {
  if (isVisible) {
    icarus.classList.add('hide');
    shadow.classList.add('hide');
    toggleBtn.textContent = "Show Icarus";
    buttonGroup.classList.add('collapsed');
    isVisible = false;
  } else {
    icarus.classList.remove('hide');
    shadow.classList.remove('hide');
    toggleBtn.textContent = "Hide Icarus";
    buttonGroup.classList.remove('collapsed');
    isVisible = true;
  }
});

function triggerFall() {
  if (!isVisible) return;
  icarus.classList.add('animate');
  icarus.style.animation = "buttonFall 3s ease-in forwards";
  icarus.addEventListener('animationend', () => {
    icarus.style.animation = "";
    icarus.style.top = "0px";
  }, { once: true });
}

animateBtn.addEventListener('click', triggerFall);
window.addEventListener("load", triggerFall);

const heroIcarus = document.querySelector('.hero-icarus');
buttonGroup.style.display = "none";

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    buttonGroup.style.display = entry.isIntersecting ? "flex" : "none";
  });
}, { threshold: 0.3 });

observer.observe(heroIcarus);

const lines = ["Reduce waste.", "Refresh wardrobes.", "Rebuild communities."];
const container2 = document.getElementById("hero-text");
let lineIndex = 0, charIndex = 0;

function typeWriter() {
  if (lineIndex < lines.length) {
    if (charIndex < lines[lineIndex].length) {
      container2.innerHTML += lines[lineIndex].charAt(charIndex);
      charIndex++;
      setTimeout(typeWriter, 120);
    } else {
      container2.innerHTML += "<br>";
      lineIndex++;
      charIndex = 0;
      setTimeout(typeWriter, 400);
    }
  }
}

window.onload = typeWriter;
/* End of Hero 1 */

/* Start of Hero 2 */
// Cutting Shirt
const stages = document.querySelectorAll('.stage');

stages.forEach(stage => {
  let interval;
  let isCutting = false;
  const pretty = stage.querySelector('.pretty');

  stage.addEventListener('click', () => {
    if (!isCutting) {
      isCutting = true;
      stage.classList.remove('cuttingDone');
      stage.classList.add('cutting');

      interval = setInterval(() => {
        stage.classList.toggle('snip');
      }, 220);

      setTimeout(() => {
        clearInterval(interval);
        stage.classList.remove('snip');
        stage.classList.remove('cutting');
        stage.classList.add('cuttingDone');

        setTimeout(() => {
          isCutting = false;
        }, 800);
      }, 2500);
    }
  });

  stage.addEventListener('mousedown', () => {
    pretty.classList.add('cutline');
  });
  stage.addEventListener('mouseup', () => {
    pretty.classList.remove('cutline');
  });
});

// Combine fabrics
const stage2 = document.getElementById("stage2");
const fabric1 = document.getElementById("fabric1");
const fabric2 = document.getElementById("fabric2");

stage2.addEventListener("click", () => {
  stage2.classList.toggle("combined");
});

// Flip result
const stage3 = document.getElementById("stage3");
stage3.addEventListener("click", () => {
    stage3.classList.toggle("flipped");
});

/* Start of Hero 3 */
const coverflow = document.getElementById("coverflow");
const viewport  = document.getElementById("viewport");
const cards     = [...viewport.querySelectorAll(".card")];
const nextBtn   = document.getElementById("next");
const prevBtn   = document.getElementById("prev");

let index = 0;
let lastClickTime = 0;
let lastCardIndex = -1;
let wasDragging = false;

nextBtn?.addEventListener("click", e => { e.stopPropagation(); next(); });
prevBtn?.addEventListener("click", e => { e.stopPropagation(); prev(); });

function updateCoverflow() {
  if (coverflow.classList.contains("collapsed")) {
    cards.forEach((card, i) => {
      const active = i === index;
      card.style.transform = `translateX(0) scale(${active ? 1.2 : 0})`;
      card.style.opacity   = active ? 1 : 0;
      card.style.zIndex    = active ? 3 : 0;
    });
    return;
  }

  cards.forEach((card, i) => {
    const offset = i - index;
    if (offset === 0) {
      card.style.transform = `translateX(0) scale(1.2)`;
      card.style.zIndex = 3;
      card.style.opacity = 1;
    } else {
      const translateX = offset * 220;
      const rotateY    = offset * -30;
      card.style.transform = `translateX(${translateX}px) scale(0.85) rotateY(${rotateY}deg)`;
      card.style.zIndex = 2 - Math.abs(offset);
      card.style.opacity = Math.abs(offset) > 2 ? 0 : 0.6;
    }
  });
}

function next() { index = (index + 1) % cards.length; updateCoverflow(); }
function prev() { index = (index - 1 + cards.length) % cards.length; updateCoverflow(); }
function collapse() { coverflow.classList.add("collapsed"); updateCoverflow(); }

window.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft")  prev();
});

cards.forEach((card, i) => {
  card.addEventListener("click", e => {
    e.stopPropagation();

    if (coverflow.classList.contains("collapsed")) {
      index = i;
      coverflow.classList.remove("collapsed");
      updateCoverflow();
      return;
    }

    if (wasDragging) {
      wasDragging = false;
      return;
    }

    if (index === i) {
      if (lastCardIndex === i && Date.now() - lastClickTime < 400) collapse();
      lastClickTime = Date.now();
      lastCardIndex = i;
    } else {
      index = i;
      updateCoverflow();
    }
  });
});

document.querySelectorAll(".slider").forEach(slider => {
  const holo   = slider.querySelector("img.holo");
  const handle = slider.querySelector(".slider-handle");

  let dragging = false;
  let offsetX  = 0;

  function setFromClientX(clientX) {
    const rect = slider.getBoundingClientRect();
    let pos = Math.max(0, Math.min(rect.width, clientX - rect.left - offsetX));
    const percent = (pos / rect.width) * 100;

    holo.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
    handle.style.left = percent + "%";
  }

  function start(e) {
    dragging = true;
    wasDragging = false;
    e.stopPropagation();
    if (e.cancelable) e.preventDefault();

    const handleRect = handle.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    offsetX = clientX - (handleRect.left + handleRect.width / 2);

    setFromClientX(clientX);
  }

  function move(e) {
    if (!dragging) return;
    wasDragging = true;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    setFromClientX(clientX);
  }

  function end() { dragging = false; }

  handle.addEventListener("mousedown", start);
  window.addEventListener("mousemove", move);
  window.addEventListener("mouseup", end);

  handle.addEventListener("touchstart", start, { passive: false });
  window.addEventListener("touchmove", move, { passive: false });
  window.addEventListener("touchend", end);

  const mid = slider.getBoundingClientRect().left + slider.getBoundingClientRect().width / 2;
  setFromClientX(mid);
});

updateCoverflow();

/* Reveal and Hide Text */
/* Outside Card */
document.addEventListener("DOMContentLoaded", () => {
  const hint = document.getElementById("coverflow-hint");
  const coverflow = document.getElementById("coverflow");

  const observer = new MutationObserver(() => {
    if (coverflow.classList.contains("collapsed")) {
      hint.classList.remove("hidden");
    } else {
      hint.classList.add("hidden");
    }
  });

  observer.observe(coverflow, { attributes: true, attributeFilter: ["class"] });
});

/* Inside Card */
document.addEventListener("DOMContentLoaded", () => {
  const topHint = document.getElementById("coverflow-hint-top");
  const hintText = document.getElementById("hint-top-text");
  const toggleBtn = document.getElementById("hint-toggle");
  const coverflow = document.getElementById("coverflow");

  const messages = [
    "If you think that's cool, slide the heart.",
    "You can exit by clicking the card twice."
  ];
  let currentIndex = 0;

  hintText.textContent = messages[currentIndex];

  const observer = new MutationObserver(() => {
    if (coverflow.classList.contains("collapsed")) {
      topHint.classList.add("hidden");
    } else {
      topHint.classList.remove("hidden");
      currentIndex = 0;
      hintText.textContent = messages[currentIndex];

      setTimeout(() => {
        if (!coverflow.classList.contains("collapsed")) {
          currentIndex = 1;
          hintText.textContent = messages[currentIndex];
        }
      }, 3000);
    }
  });
  observer.observe(coverflow, { attributes: true, attributeFilter: ["class"] });

  toggleBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % messages.length;
    hintText.textContent = messages[currentIndex];
  });
});
/* End of Hero 3 */

/* Start of Hero 4 */
const boxes = document.querySelectorAll(".donation-hero .box");
const letterCard = document.querySelector("#letter1");
const letterImage = document.querySelector("#letter-image");
let activeBox = null;

boxes.forEach(box => {
  box.addEventListener("click", () => {
    const boxImg = box.querySelector(".box-img");

    // If clicking the same box again → close
    if (activeBox === box) {
      boxImg.src = "src/assets/boxclose.png";
      letterCard.classList.remove("active");
      letterImage.classList.remove("active");
      activeBox = null;
      return;
    }

    // Close previous box if any
    if (activeBox) {
      activeBox.querySelector(".box-img").src = "src/assets/boxclose.png";
    }

    // Open current box
    boxImg.src = "src/assets/boxopen.png";
    activeBox = box;

    // Update letter text
    const message = box.getAttribute("data-message");
    letterCard.querySelector("p").innerHTML = message;

    // Show letter card and image
    letterCard.classList.add("active");
    letterImage.src = box.getAttribute("data-image");
    letterImage.className = "letter-image active"; // ensures it shows
  });
});
/* End of Hero 4 */