const projects = [
    {
        title: "To-Do App",
        description: "A task manager using Local Storage."
    },
    {
        title: "Quiz App",
        description: "Interactive quiz built with JavaScript."
    },
    {
        title: "Weather App",
        description: "Weather app using API integration."
    }
];

const container = document.getElementById("projectContainer");

projects.forEach(project => {
    const card = document.createElement("div");
    card.classList.add("project-card");
    card.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
    `;
    container.appendChild(card);
});

// Dark Mode Toggle
const toggle = document.getElementById("darkToggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// Form Validation
const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const msg = document.getElementById("message").value.trim();

    if (name === "" || email === "" || msg === "") {
        message.textContent = "All fields are required!";
        message.style.color = "red";
    } else {
        message.textContent = "Message sent successfully!";
        message.style.color = "green";
        form.reset();
    }
});