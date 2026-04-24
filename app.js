const fallbackEvents = [
  {
    id: "fruitmarket-night-walk-for-edinburgh-2026",
    title: "Night Walk for Edinburgh",
    category: "Installation",
    venue: "Fruitmarket",
    area: "Old Town",
    start_date: "2026-01-05T18:00:00",
    end_date: "2029-01-04T23:00:00",
    price: "Free",
    audience: "All ages",
    description:
      "A self-guided audio and film walk through Edinburgh's closes and backstreets, created by Janet Cardiff and George Bures Miller.",
    source_name: "Fruitmarket",
    source_url: "https://www.fruitmarket.co.uk/event/night-walk-for-edinburgh-2/",
    tags: ["visual art", "audio walk", "installation"],
  },
  {
    id: "fruitmarket-ilana-halperin-2026",
    title: "Ilana Halperin: What is Us and What is Earth",
    category: "Exhibition",
    venue: "Fruitmarket",
    area: "Old Town",
    start_date: "2026-02-27T11:00:00",
    end_date: "2026-05-17T18:00:00",
    price: "Free",
    audience: "All ages",
    description:
      "A major Fruitmarket exhibition of sculpture, drawing and photography that connects human experience with geological time.",
    source_name: "Fruitmarket",
    source_url: "https://www.fruitmarket.co.uk/event/ilana-halperin/",
    tags: ["visual art", "exhibition", "geology"],
  },
  {
    id: "collective-paloma-proudfoot-2026",
    title: "Paloma Proudfoot: Glass Delusion",
    category: "Exhibition",
    venue: "Collective",
    area: "Calton Hill",
    start_date: "2026-03-06T10:00:00",
    end_date: "2026-05-24T17:00:00",
    price: "Free",
    audience: "All ages",
    description:
      "Collective's spring exhibition brings together new sculpture and installation work by Paloma Proudfoot in the City Dome Gallery.",
    source_name: "Collective",
    source_url: "https://www.collective-edinburgh.art/programme/paloma-proudfoot",
    tags: ["visual art", "exhibition", "sculpture"],
  },
  {
    id: "collective-taking-the-temperature-2026-05-02",
    title: "Taking the Temperature with Aniela Piasecka",
    category: "Workshop",
    venue: "Collective",
    area: "Calton Hill",
    start_date: "2026-05-02T14:00:00",
    end_date: "2026-05-02T17:00:00",
    price: "Free",
    audience: "Adults",
    description:
      "A movement and breathing workshop developed through research into supporting experiences of pain, presented alongside Glass Delusion.",
    source_name: "Collective",
    source_url:
      "https://www.collective-edinburgh.art/programme/taking-the-temperature-with-aniela-piasecka",
    tags: ["workshop", "movement", "wellbeing"],
  },
  {
    id: "queens-hall-snjo-two-gils-and-a-bill-2026-05-01",
    title: "SNJO presents Two Gils and a Bill",
    category: "Music",
    venue: "The Queen's Hall",
    area: "Southside",
    start_date: "2026-05-01T19:30:00",
    end_date: "2026-05-01T21:30:00",
    price: "GBP 11-28.50",
    audience: "All ages",
    description:
      "Gil Goldstein joins the Scottish National Jazz Orchestra for a programme celebrating Gil Evans and Bill Evans.",
    source_name: "The Queen's Hall",
    source_url: "https://www.thequeenshall.net/whats-on/snjo-two-gils-and-bill-tickets-edinburgh",
    tags: ["music", "jazz", "orchestra"],
  },
  {
    id: "traverse-world-play-a-strathspey-day-2026-05-02",
    title: "Edinburgh Tradfest: #WorldPlayAStrathspeyDay",
    category: "Music",
    venue: "Traverse Theatre",
    area: "West End",
    start_date: "2026-05-02T15:00:00",
    end_date: "2026-05-02T16:00:00",
    price: "GBP 13.50-16.50",
    audience: "All ages",
    description:
      "A Tradfest concert celebrating the strathspey with Eilidh Shaw, Dylan Cairns, Sam Mabbett and Angus Lyon.",
    source_name: "Traverse Theatre",
    source_url:
      "https://www.traverse.co.uk/whats-on/event/edinburgh-tradfest-worldplayastrathspeyday",
    tags: ["music", "folk", "tradfest"],
  },
  {
    id: "collective-play-sunday-2026-05-03",
    title: "Play Sunday",
    category: "Workshop",
    venue: "Collective",
    area: "Calton Hill",
    start_date: "2026-05-03T13:00:00",
    end_date: "2026-05-03T16:00:00",
    price: "Free",
    audience: "Children and families",
    description:
      "A free family making session with clay and puppetry in response to Paloma Proudfoot's exhibition.",
    source_name: "Collective",
    source_url: "https://www.collective-edinburgh.art/programme/play-sunday-paloma",
    tags: ["workshop", "families", "puppetry"],
  },
  {
    id: "traverse-a-chiad-litir-2026-05-04",
    title: "Edinburgh Tradfest: A' Chiad Litir - The First Letter",
    category: "Poetry",
    venue: "Traverse Theatre",
    area: "West End",
    start_date: "2026-05-04T20:15:00",
    end_date: "2026-05-04T22:00:00",
    price: "See source",
    audience: "All ages",
    description:
      "Josie Duncan's special Tradfest commission mixes newly written songs with live readings from the rediscovered poetry of Marie Maitland.",
    source_name: "Traverse Theatre",
    source_url:
      "https://www.traverse.co.uk/whats-on/event/edinburgh-tradfest-a-chiad-litir-the-first-letter",
    tags: ["poetry", "live reading", "music"],
  },
  {
    id: "traverse-rant-2026-05-08",
    title: "Edinburgh Tradfest: RANT",
    category: "Music",
    venue: "Traverse Theatre",
    area: "West End",
    start_date: "2026-05-08T20:15:00",
    end_date: "2026-05-08T22:00:00",
    price: "See source",
    audience: "All ages",
    description:
      "Four celebrated fiddle players meet for a Tradfest concert built around intricate, contemporary Scottish string music.",
    source_name: "Traverse Theatre",
    source_url: "https://www.traverse.co.uk/whats-on/event/edinburgh-tradfest-rant",
    tags: ["music", "folk", "fiddle"],
  },
  {
    id: "traverse-session-a9-2026-05-11",
    title: "Edinburgh Tradfest: Session A9",
    category: "Music",
    venue: "Traverse Theatre",
    area: "West End",
    start_date: "2026-05-11T20:00:00",
    end_date: "2026-05-11T22:00:00",
    price: "GBP 14.50-18.50",
    audience: "All ages",
    description:
      "Tradfest closes with the long-running Scottish folk supergroup Session A9 in a party-sized live set.",
    source_name: "Traverse Theatre",
    source_url: "https://www.traverse.co.uk/whats-on/event/edinburgh-tradfest-session-a9",
    tags: ["music", "folk", "live band"],
  },
  {
    id: "traverse-freshwater-five-2026-05-15",
    title: "The Freshwater Five",
    category: "Theatre",
    venue: "Traverse Theatre",
    area: "West End",
    start_date: "2026-05-15T19:30:00",
    end_date: "2026-05-16T21:30:00",
    price: "See source",
    audience: "Ages 14+",
    description:
      "A Scottish premiere exploring the convictions of the Freshwater Five and the pressure facing coastal communities.",
    source_name: "Traverse Theatre",
    source_url: "https://www.traverse.co.uk/whats-on/event/the-freshwater-five-spring-26",
    tags: ["theatre", "play", "drama"],
  },
  {
    id: "queens-hall-gogo-penguin-2026-05-18",
    title: "GoGo Penguin",
    category: "Music",
    venue: "The Queen's Hall",
    area: "Southside",
    start_date: "2026-05-18T19:00:00",
    end_date: "2026-05-18T21:30:00",
    price: "GBP 32",
    audience: "Ages 14+",
    description:
      "The Manchester trio bring jazz, classical and electronic influences together on the tour for Necessary Fictions.",
    source_name: "The Queen's Hall",
    source_url: "https://www.thequeenshall.net/whats-on/gogo-penguin-tickets-edinburgh",
    tags: ["music", "jazz", "electronic"],
  },
  {
    id: "traverse-stand-and-deliver-2026-05-19",
    title: "Stand & Deliver: The Lee Jeans Sit-In",
    category: "Theatre",
    venue: "Traverse Theatre",
    area: "West End",
    start_date: "2026-05-19T19:30:00",
    end_date: "2026-05-20T21:30:00",
    price: "GBP 5-25",
    audience: "Ages 14+",
    description:
      "A new play with a live 80s soundtrack telling the story of the Lee Jeans factory sit-in in Greenock.",
    source_name: "Traverse Theatre",
    source_url:
      "https://www.traverse.co.uk/whats-on/event/stand-deliver-the-lee-jeans-sit-in-spring-26",
    tags: ["theatre", "play", "live soundtrack"],
  },
  {
    id: "collective-layfigure-2026-05-22",
    title: "Layfigure",
    category: "Performance",
    venue: "Collective",
    area: "Calton Hill",
    start_date: "2026-05-22T18:00:00",
    end_date: "2026-05-22T19:00:00",
    price: "See source",
    audience: "All ages",
    description:
      "A live performance by Aniela Piasecka with music by Ailie Ormston, produced as part of Glass Delusion.",
    source_name: "Collective",
    source_url: "https://www.collective-edinburgh.art/programme/layfigure",
    tags: ["performance", "music", "visual art"],
  },
  {
    id: "queens-hall-thomas-dolby-2026-05-27",
    title: "Thomas Dolby",
    category: "Music",
    venue: "The Queen's Hall",
    area: "Southside",
    start_date: "2026-05-27T19:00:00",
    end_date: "2026-05-27T21:30:00",
    price: "GBP 38.50",
    audience: "Ages 14+",
    description:
      "Thomas Dolby brings his blend of composition, electronics and pop invention back to Edinburgh.",
    source_name: "The Queen's Hall",
    source_url: "https://www.thequeenshall.net/whats-on/thomas-dolby-2026-tickets-edinburgh",
    tags: ["music", "electronic", "new wave"],
  },
  {
    id: "queens-hall-hen-hoose-2026-05-28",
    title: "An Evening with Hen Hoose Collective",
    category: "Music",
    venue: "The Queen's Hall",
    area: "Southside",
    start_date: "2026-05-28T19:00:00",
    end_date: "2026-05-28T21:15:00",
    price: "GBP 12.50-22.50",
    audience: "All ages",
    description:
      "A documentary screening, panel discussion and live performance from the Hen Hoose songwriting collective.",
    source_name: "The Queen's Hall",
    source_url:
      "https://www.thequeenshall.net/whats-on/evening-hen-hoose-collective-tickets-edinburgh",
    tags: ["music", "film", "panel"],
  },
];

const TOPICS = {
  exhibitions: {
    emoji: "\uD83C\uDFA8",
    label: "Exhibitions",
    intro: "Exhibitions, installations, gallery projects, open studios, and visual culture across the city.",
    posterLabel: "See It",
    posterClass: "poster-visual-art",
  },
  music: {
    emoji: "\uD83C\uDFB5",
    label: "Music",
    intro: "Live music, club nights, experimental sound, and concert listings from around Edinburgh.",
    posterLabel: "Listen",
    posterClass: "poster-music",
  },
  theatre: {
    emoji: "\uD83C\uDFAD",
    label: "Theatre",
    intro: "Stage work, live performance, dance-led pieces, and theatrical nights out.",
    posterLabel: "On Stage",
    posterClass: "poster-theatre",
  },
  poetry: {
    emoji: "\u270D\uFE0F",
    label: "Poetry",
    intro: "Poetry, spoken word, literary salons, readings, and word-focused gatherings.",
    posterLabel: "Words",
    posterClass: "poster-poetry",
  },
  workshops: {
    emoji: "\u2728",
    label: "Workshops",
    intro: "Hands-on making, community sessions, fairs, markets, and practical creative events.",
    posterLabel: "Join In",
    posterClass: "poster-workshops",
  },
};

const DEFAULT_TOPIC = "exhibitions";

const state = {
  events: [],
  topic: DEFAULT_TOPIC,
  area: "all",
  search: "",
};

const areaFilter = document.querySelector("#areaFilter");
const searchFilter = document.querySelector("#searchFilter");
const eventsList = document.querySelector("#eventsList");
const eventCount = document.querySelector("#eventCount");
const venueCount = document.querySelector("#venueCount");
const topicTitle = document.querySelector("#topicTitle");
const topicIntro = document.querySelector("#topicIntro");
const topicEmoji = document.querySelector("#topicEmoji");
const topicLinks = [...document.querySelectorAll("[data-topic-link]")];
const template = document.querySelector("#eventCardTemplate");

async function loadEvents() {
  const candidatePaths = ["./data/events.sample.json", "../data/events.sample.json"];

  try {
    for (const path of candidatePaths) {
      const response = await fetch(path);
      if (response.ok) {
        return await response.json();
      }
    }
    throw new Error("Could not load sample events");
  } catch (error) {
    return fallbackEvents;
  }
}

function inferTopic(event) {
  const content = [event.category, event.title, event.description, ...(event.tags || [])]
    .join(" ")
    .toLowerCase();

  if (/(poetry|spoken word|literature|reading|writer|writers)/.test(content)) {
    return "poetry";
  }

  if (/(music|jazz|score|dj|gig|concert|sound|choir|band)/.test(content)) {
    return "music";
  }

  if (/(theatre|stage|play|drama|dance|performance)/.test(content)) {
    return "theatre";
  }

  if (/(workshop|market|fair|craft|maker|community|family|families|puppetry)/.test(content)) {
    return "workshops";
  }

  return "exhibitions";
}

function getSortDate(event) {
  const now = new Date();
  const start = new Date(event.start_date);
  const end = new Date(event.end_date);

  if (start <= now && now <= end) {
    return now;
  }

  return start;
}

function withTopic(events) {
  const now = new Date();
  return events
    .map((event) => ({ ...event, topic: inferTopic(event) }))
    .filter((event) => new Date(event.end_date) >= now)
    .sort((left, right) => getSortDate(left) - getSortDate(right));
}

function getHashTopic() {
  const slug = window.location.hash.replace(/^#/, "").trim();
  return TOPICS[slug] ? slug : DEFAULT_TOPIC;
}

function formatCalendarDate(dateString) {
  const [datePart, timePart = "00:00:00"] = dateString.split("T");
  const [year, month, day] = datePart.split("-");
  const [hour, minute, second = "00"] = timePart.split(":");
  return `${year}${month}${day}T${hour}${minute}${second}`;
}

function buildCalendarUrl(event) {
  const details = [
    event.description,
    "",
    `Venue: ${event.venue}`,
    `Area: ${event.area}`,
    `Source: ${event.source_url}`,
  ].join("\n");

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${event.title} - ${event.venue}`,
    dates: `${formatCalendarDate(event.start_date)}/${formatCalendarDate(event.end_date)}`,
    details,
    location: `${event.venue}, Edinburgh`,
    ctz: "Europe/London",
    sf: "true",
    output: "xml",
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function formatDate(event) {
  const now = new Date();
  const start = new Date(event.start_date);
  const end = new Date(event.end_date);
  const sameDay = start.toDateString() === end.toDateString();
  const ongoing = start <= now && now <= end && !sameDay;

  const shortDayFormatter = new Intl.DateTimeFormat("en-GB", { day: "2-digit" });
  const shortMonthFormatter = new Intl.DateTimeFormat("en-GB", { month: "short" });
  const longDateFormatter = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const timeFormatter = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (ongoing) {
    return {
      day: shortDayFormatter.format(end),
      month: shortMonthFormatter.format(end),
      meta: `Ongoing until ${longDateFormatter.format(end)}`,
    };
  }

  if (!sameDay) {
    return {
      day: shortDayFormatter.format(start),
      month: shortMonthFormatter.format(start),
      meta: `${longDateFormatter.format(start)} to ${longDateFormatter.format(end)}`,
    };
  }

  return {
    day: shortDayFormatter.format(start),
    month: shortMonthFormatter.format(start),
    meta: `${longDateFormatter.format(start)} / ${timeFormatter.format(start)}`,
  };
}

function updateTopicHeader() {
  const topic = TOPICS[state.topic];
  document.body.dataset.topic = state.topic;
  topicTitle.textContent = topic.label;
  topicIntro.textContent = topic.intro;
  topicEmoji.textContent = topic.emoji;

  for (const link of topicLinks) {
    const isActive = link.dataset.topicLink === state.topic;
    link.classList.toggle("is-active", isActive);
    link.setAttribute("aria-current", isActive ? "page" : "false");
  }
}

function getEventVisual(event) {
  const topic = TOPICS[event.topic];
  const content = [event.category, event.title, ...(event.tags || [])].join(" ").toLowerCase();

  if (event.topic === "music") {
    if (/jazz/.test(content)) {
      return { emoji: "\uD83C\uDFB7", label: "Live", className: topic.posterClass };
    }
    if (/dj|club|electronic/.test(content)) {
      return { emoji: "\uD83C\uDF9A\uFE0F", label: "Night", className: topic.posterClass };
    }
    return { emoji: "\uD83C\uDFB5", label: topic.posterLabel, className: topic.posterClass };
  }

  if (event.topic === "theatre") {
    if (/film/.test(content)) {
      return { emoji: "\uD83C\uDFAC", label: "Screen", className: topic.posterClass };
    }
    if (/dance/.test(content)) {
      return { emoji: "\uD83E\uDE70", label: "Live", className: topic.posterClass };
    }
    return { emoji: "\uD83C\uDFAD", label: topic.posterLabel, className: topic.posterClass };
  }

  if (event.topic === "poetry") {
    return { emoji: "\u270D\uFE0F", label: topic.posterLabel, className: topic.posterClass };
  }

  if (event.topic === "workshops") {
    return { emoji: "\uD83D\uDD8D\uFE0F", label: topic.posterLabel, className: topic.posterClass };
  }

  if (/audio walk|installation/.test(content)) {
    return { emoji: "\uD83C\uDFA7", label: "Explore", className: topic.posterClass };
  }

  if (/sculpture|gallery|drawing|painting/.test(content)) {
    return { emoji: "\uD83D\uDDBC\uFE0F", label: "Gallery", className: topic.posterClass };
  }

  return { emoji: "\uD83C\uDFA8", label: topic.posterLabel, className: topic.posterClass };
}

function repopulateAreaFilter() {
  const topicAreas = [
    ...new Set(
      state.events.filter((event) => event.topic === state.topic).map((event) => event.area)
    ),
  ].sort((left, right) => left.localeCompare(right));

  areaFilter.innerHTML = '<option value="all">All areas</option>';
  for (const area of topicAreas) {
    areaFilter.append(new Option(area, area));
  }

  if (!topicAreas.includes(state.area)) {
    state.area = "all";
    areaFilter.value = "all";
  } else {
    areaFilter.value = state.area;
  }
}

function getVisibleEvents() {
  const searchTerm = state.search.trim().toLowerCase();

  return state.events.filter((event) => {
    if (event.topic !== state.topic) return false;
    if (state.area !== "all" && event.area !== state.area) return false;

    const searchable = [event.title, event.venue, event.area, event.description, ...(event.tags || [])]
      .join(" ")
      .toLowerCase();

    return !searchTerm || searchable.includes(searchTerm);
  });
}

function renderEvents() {
  const visibleEvents = getVisibleEvents();
  eventsList.innerHTML = "";

  eventCount.textContent = String(visibleEvents.length);
  venueCount.textContent = String(new Set(visibleEvents.map((event) => event.venue)).size);

  if (!visibleEvents.length) {
    const empty = document.createElement("section");
    empty.className = "empty-state";
    empty.innerHTML =
      "<h3>No events match this view.</h3><p>Try another area, or clear the search to see more listings in this topic.</p>";
    eventsList.append(empty);
    return;
  }

  for (const event of visibleEvents) {
    const fragment = template.content.cloneNode(true);
    const date = formatDate(event);
    const visual = getEventVisual(event);
    const card = fragment.querySelector(".event-card");

    card.dataset.sourceUrl = event.source_url;
    card.setAttribute("role", "link");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `${event.title}. Open source for booking or more details.`);
    fragment.querySelector(".event-day").textContent = date.day;
    fragment.querySelector(".event-month").textContent = date.month;
    fragment.querySelector(".event-poster").classList.add(visual.className);
    fragment.querySelector(".event-poster-emoji").textContent = visual.emoji;
    fragment.querySelector(".event-poster-label").textContent = visual.label;
    fragment.querySelector(".event-category").textContent = event.category;
    fragment.querySelector(".event-price").textContent = event.price;
    fragment.querySelector(".event-title").textContent = event.title;
    fragment.querySelector(".event-meta").textContent =
      `${date.meta} / ${event.venue} / ${event.area}`;
    fragment.querySelector(".event-description").textContent = event.description;

    const tagContainer = fragment.querySelector(".event-tags");
    for (const tag of (event.tags || []).slice(0, 3)) {
      const pill = document.createElement("span");
      pill.textContent = tag;
      tagContainer.append(pill);
    }

    const calendarLink = fragment.querySelector(".event-calendar-link");
    calendarLink.href = buildCalendarUrl(event);
    calendarLink.setAttribute("aria-label", `Add ${event.title} to Google Calendar.`);
    calendarLink.textContent = "Add to Google Calendar";
    fragment.querySelector(".event-link").textContent = `Book or read more at ${event.source_name} \u2197`;

    card.addEventListener("click", (clickEvent) => {
      if (clickEvent.target.closest(".event-calendar-link")) {
        return;
      }
      window.open(event.source_url, "_blank", "noopener,noreferrer");
    });

    card.addEventListener("keydown", (keyEvent) => {
      if (keyEvent.target.closest(".event-calendar-link")) {
        return;
      }
      if (keyEvent.key === "Enter" || keyEvent.key === " ") {
        keyEvent.preventDefault();
        window.open(event.source_url, "_blank", "noopener,noreferrer");
      }
    });

    eventsList.append(fragment);
  }
}

function renderPage() {
  updateTopicHeader();
  repopulateAreaFilter();
  renderEvents();
}

function bindEvents() {
  window.addEventListener("hashchange", () => {
    state.topic = getHashTopic();
    renderPage();
  });

  areaFilter.addEventListener("change", (event) => {
    state.area = event.target.value;
    renderEvents();
  });

  searchFilter.addEventListener("input", (event) => {
    state.search = event.target.value;
    renderEvents();
  });
}

async function init() {
  state.events = withTopic(await loadEvents());

  if (!window.location.hash || !TOPICS[getHashTopic()]) {
    window.location.hash = DEFAULT_TOPIC;
  }

  state.topic = getHashTopic();
  bindEvents();
  renderPage();
}

init();
