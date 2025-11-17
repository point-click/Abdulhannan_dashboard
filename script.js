// script.js

// -----------------------------
// 1. Skill Progress Bar Animation
// -----------------------------
document.addEventListener("DOMContentLoaded", () => {
  const progressBars = document.querySelectorAll("progress");

  progressBars.forEach(bar => {
    let targetValue = bar.value;
    bar.value = 0; // start from 0
    let current = 0;

    const animate = setInterval(() => {
      if (current < targetValue) {
        current++;
        bar.value = current;
      } else {
        clearInterval(animate);
      }
    }, 20); // speed of animation
  });
});
// theme.js

document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("theme-toggle");
    const body = document.body;

    // Default theme: light
    let isDark = false;

    toggleBtn.addEventListener("click", () => {
        isDark = !isDark;

        if (isDark) {
            body.classList.add("dark-mode");
            body.classList.remove("light-mode");
            toggleBtn.textContent = "Switch to Light Mode";
        } else {
            body.classList.add("light-mode");
            body.classList.remove("dark-mode");
            toggleBtn.textContent = "Switch to Dark Mode";
        }
    });

    // Initialize with light mode
    body.classList.add("light-mode");
});

// -----------------------------
// 2. Form Validation
// -----------------------------
function validateForm(event) {
  event.preventDefault(); // prevent submission until validated

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  let valid = true;
  let errorMsg = "";

  // Name validation
  if (name.value.trim() === "") {
    valid = false;
    errorMsg += "Name is required.\n";
  }

  // Email validation (basic regex)
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.value.match(emailPattern)) {
    valid = false;
    errorMsg += "Please enter a valid email.\n";
  }

  // Message validation
  if (message.value.trim().length < 10) {
    valid = false;
    errorMsg += "Message must be at least 10 characters long.\n";
  }

  if (!valid) {
    alert(errorMsg);
  } else {
    alert("Form submitted successfully!");
    // You can add actual form submission logic here
  }
}

// Attach validation to form
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", validateForm);
  }
});

// -----------------------------
// 3. Digital Clock + Countdown Timer
// -----------------------------
function updateClock() {
  const clock = document.getElementById("clock");
  if (clock) {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString();
  }
}

// Update clock every second
setInterval(updateClock, 1000);

// Countdown timer when leaving page
window.addEventListener("beforeunload", (event) => {
  const leaveTime = 5; // seconds countdown
  let counter = leaveTime;

  const countdown = setInterval(() => {
    console.log(`Leaving in ${counter} seconds...`);
    counter--;
    if (counter < 0) {
      clearInterval(countdown);
    }
  }, 1000);
});
