
const continents = {
  "Asia": ["Malaysia", "South Korea", "Japan", "China", "India", "Singapore", "Thailand"],
  "Europe": ["United Kingdom", "France", "Germany", "Italy", "Spain"],
  "Africa": ["South Africa", "Egypt", "Kenya", "Nigeria"],
  "North America": ["United States", "Canada", "Mexico"],
  "South America": ["Brazil", "Argentina", "Chile", "Colombia"],
  "Oceania": ["Australia", "New Zealand", "Fiji"]
};

const regions = {
  "Malaysia": [
    "Johor", "Kedah", "Kelantan", "Melaka",
    "Negeri Sembilan", "Pahang", "Penang",
    "Perak", "Perlis", "Sabah", "Sarawak",
    "Selangor", "Terengganu",
    "Kuala Lumpur", "Putrajaya", "Labuan"
  ],

  "South Korea": [
    "Seoul", "Busan", "Incheon", "Daegu",
    "Daejeon", "Gwangju", "Ulsan",
    "Sejong", "Gyeonggi", "Gangwon",
    "Chungcheongbuk", "Chungcheongnam",
    "Jeollabuk", "Jeollanam",
    "Gyeongsangbuk", "Gyeongsangnam",
    "Jeju"
  ]
};

const section = document.querySelector(".world-section");

function createButton(label, action) {
  const button = document.createElement("button");
  button.textContent = label;
  button.className = "choice-button";
  button.addEventListener("click", action);
  return button;
}

function showContinents() {
  section.innerHTML = `
    <h2>Explore by continent</h2>
    <div id="continent-list" class="continent-grid"></div>
  `;

  const list = document.getElementById("continent-list");

  Object.keys(continents).forEach(continent => {
    list.appendChild(
      createButton(continent, () => showCountries(continent))
    );
  });
}

function showCountries(continent) {
  section.innerHTML = `
    <button id="back-button">← Back</button>
    <h2>${continent} — Choose a country</h2>
    <div id="country-list"></div>
  `;

  document.getElementById("back-button").onclick = showContinents;

  const list = document.getElementById("country-list");

  continents[continent].forEach(country => {
    list.appendChild(
      createButton(country, () => showRegions(country, continent))
    );
  });
}

function showRegions(country, continent) {
  section.innerHTML = `
    <button id="back-button">← Back</button>
    <h2>${country} — States / Provinces</h2>
    <div id="region-list"></div>
  `;

  document.getElementById("back-button").onclick =
    () => showCountries(continent);

  const list = document.getElementById("region-list");
  const countryRegions = regions[country];

  if (!countryRegions) {
    list.textContent = "Regional browsing coming soon.";
    return;
  }

  countryRegions.forEach(region => {
    list.appendChild(
      createButton(region, () => {
        alert("Selected: " + region);
      })
    );
  });
}

showContinents();

const topics = [
  "Technology",
  "Business",
  "Politics",
  "Science",
  "Environment",
  "Health",
  "Education",
  "Culture",
  "World"
];

function showTopics() {
  section.innerHTML = `
    <h2>🗞️ Explore by topic</h2>
    <p>What's happening in the areas that interest you?</p>
    <div id="topic-list"></div>
  `;

  const list = document.getElementById("topic-list");

  topics.forEach(topic => {
    list.appendChild(
      createButton(topic, () => showTopicNews(topic))
    );
  });
}

function showTopicNews(topic) {
  section.innerHTML = `
    <h2>📰 ${topic} News</h2>
    <p>Headlines about ${topic} from around the world will appear here.</p>
  `;

  section.appendChild(
    createButton("← Back to topics", showTopics)
  );
}
