const get = id => document.getElementById(id);
const fields = [
  "name", "title", "phone", "email", "linkedin",
  "profile", "skills", "interests",
  "projects", "certificates", "activities"
];

function update() {
  fields.forEach(id => {
    const fallback = id === "name" ? "Your Name" :
      id === "title" ? "Your course or role" : "";

    get("out-" + id).textContent =
      get(id).value || fallback;
  });

  renderEducation();
}

get("details").addEventListener("input", update);
get("details").addEventListener("submit", e => e.preventDefault());

get("template").addEventListener("change", e => {
  get("resume").className = e.target.value;
});

get("photo").addEventListener("change", e => {
  const file = e.target.files[0];
  const img = get("out-photo");
  if (!file) {
    img.hidden = true;
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    img.src = reader.result;
    img.hidden = false;
  };
  reader.readAsDataURL(file);
});

get("pdf").addEventListener("click", () => window.print());
update();
function selectTemplate(name) {
    document.getElementById("template").value = name;
    document.getElementById("resume").className = name;
}
function addEducation() {
  const list = document.getElementById("education-list");

  const entry = document.createElement("div");
  entry.className = "education-entry";

  entry.innerHTML = `
    <input type="text" placeholder="Degree / Course">
    <input type="text" placeholder="College / School">
    <input type="text" placeholder="Year">
    <input type="text" placeholder="Percentage / CGPA">
    <button type="button" onclick="this.parentElement.remove()">
      Remove
    </button>
  `;

  list.appendChild(entry);
}
function renderEducation() {
  const list = document.querySelectorAll(".education-entry");
  const preview = document.getElementById("out-education");

  preview.innerHTML = "";

  list.forEach(entry => {
    const inputs = entry.querySelectorAll("input");

    const degree = inputs[0].value;
    const college = inputs[1].value;
    const year = inputs[2].value;
    const marks = inputs[3].value;

    if (degree || college || year || marks) {
      const item = document.createElement("div");
      item.style.marginBottom = "15px";

      const heading = document.createElement("strong");
      heading.textContent = degree;

      const details = document.createElement("p");
      details.textContent =
        [college, year, marks].filter(Boolean).join(" | ");

      item.appendChild(heading);
      item.appendChild(details);
      preview.appendChild(item);
    }
  });
}

document.getElementById("education-list")
  .addEventListener("input", renderEducation);
  function downloadResume() {
    window.print();
}