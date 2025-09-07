// Insert current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Load employee data after page loads
window.addEventListener("DOMContentLoaded", () => {
  fetch("employees.json")
    .then(response => response.json())
    .then(data => {
      const container = document.getElementById("employee-list");

      for (let dept in data) {
        const section = document.createElement("div");
        section.classList.add("department");

        const h4 = document.createElement("h4");
        h4.textContent = dept;
        section.appendChild(h4);

        const ul = document.createElement("ul");
        data[dept].forEach(name => {
          const li = document.createElement("li");
          li.textContent = name;
          ul.appendChild(li);
        });

        section.appendChild(ul);
        container.appendChild(section);
      }
    });
});