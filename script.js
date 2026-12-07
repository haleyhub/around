
const continents = {
  "Asia": ["Malaysia", "South Korea", "Japan", "China", "India", "Singapore", "Thailand"],
  "Europe": ["United Kingdom", "France", "Germany", "Italy", "Spain"],
  "Africa": ["South Africa", "Egypt", "Kenya", "Nigeria"],
  "North America": ["United States", "Canada", "Mexico"],
  "South America": ["Brazil", "Argentina", "Chile", "Colombia"],
  "Oceania": ["Australia", "New Zealand", "Fiji"]
};

const buttons = document.querySelectorAll(".continent-grid button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const continent = button.textContent.replace(/🌏|🌍|🌎/g, "").trim();

    showCountries(continent);
  });
});

function showCountries(continent) {
  const section = document.querySelector(".world-section");

  let oldList = document.getElementById("country-list");

  if (oldList) oldList.remove();

  const container = document.createElement("div");
  container.id = "country-list";

  const heading = document.createElement("h2");
  heading.textContent = continent + " — Choose a country";

  container.appendChild(heading);

  continents[continent].forEach(country => {
    const button = document.createElement("button");
    button.textContent = country;

    button.addEventListener("click", () => {
      alert("Selected: " + country);
    });

    container.appendChild(button);
  });

  section.appendChild(container);
}

