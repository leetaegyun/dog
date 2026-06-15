const data = {
  places: [
    {
      id: "cafe-01",
      type: "카페",
      name: "바크브루 성수",
      region: "서울",
      size: ["소형견", "중형견"],
      parking: true,
      indoor: true,
      rating: 4.8,
      description: "넓은 실내 좌석과 반려견 전용 물그릇을 제공하는 브런치 카페입니다.",
      tags: ["실내동반", "포토존", "주차"],
      image: "https://images.unsplash.com/photo-1529472119196-cb724127a98e?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "cafe-02",
      type: "카페",
      name: "테라스멍 제주",
      region: "제주",
      size: ["소형견", "중형견", "대형견"],
      parking: true,
      indoor: false,
      rating: 4.7,
      description: "잔디 테라스가 넓어 대형견도 여유롭게 머무를 수 있는 오션뷰 카페입니다.",
      tags: ["대형견", "야외운동장", "오션뷰"],
      image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "cafe-03",
      type: "카페",
      name: "해피테일 남양주",
      region: "경기",
      size: ["소형견", "중형견"],
      parking: true,
      indoor: true,
      rating: 4.6,
      description: "반려견 동반석과 일반석이 분리되어 조용히 쉬기 좋은 베이커리 카페입니다.",
      tags: ["베이커리", "분리좌석", "주차"],
      image: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "cafe-04",
      type: "카페",
      name: "포레스트 퍼피",
      region: "강원",
      size: ["소형견", "중형견", "대형견"],
      parking: false,
      indoor: true,
      rating: 4.5,
      description: "숲 산책로와 연결된 조용한 카페로, 실내 매너존을 함께 운영합니다.",
      tags: ["숲길", "실내동반", "산책"],
      image: "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=900&q=80",
    },
  ],
  stays: [
    {
      id: "stay-01",
      type: "펜션",
      name: "멍스테이 가평",
      region: "경기",
      size: ["소형견", "중형견", "대형견"],
      parking: true,
      indoor: true,
      rating: 4.9,
      description: "독채 객실, 개별 마당, 셀프 목욕실을 갖춘 가족형 반려견 펜션입니다.",
      tags: ["독채", "개별마당", "목욕실"],
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "stay-02",
      type: "호텔",
      name: "포우텔 부산",
      region: "부산",
      size: ["소형견", "중형견"],
      parking: true,
      indoor: true,
      rating: 4.7,
      description: "반려견 전용 침대와 룸서비스 메뉴가 있는 도심형 펫 프렌들리 호텔입니다.",
      tags: ["도심", "룸서비스", "전용침대"],
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "stay-03",
      type: "펜션",
      name: "제주 꼬리별장",
      region: "제주",
      size: ["소형견", "중형견", "대형견"],
      parking: true,
      indoor: true,
      rating: 4.8,
      description: "오름 근처 산책 코스와 울타리 마당을 갖춘 2박 추천 숙소입니다.",
      tags: ["울타리마당", "오름산책", "대형견"],
      image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
    },
  ],
  community: [
    {
      id: "post-01",
      type: "후기",
      name: "서울 실내 동반 카페 3곳 비교",
      region: "서울",
      size: ["소형견", "중형견"],
      parking: false,
      indoor: true,
      rating: 4.6,
      description: "좌석 간격, 짖음 민감도, 유모차 이동 편의성을 기준으로 비교한 후기입니다.",
      tags: ["후기", "서울", "실내"],
      image: "https://images.unsplash.com/photo-1601758064132-0d0635a6a99d?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "post-02",
      type: "질문",
      name: "대형견 가능한 제주 숙소 추천받아요",
      region: "제주",
      size: ["대형견"],
      parking: true,
      indoor: true,
      rating: 4.4,
      description: "리트리버와 3박 여행 예정입니다. 울타리 있는 숙소 위주로 찾고 있어요.",
      tags: ["질문", "대형견", "숙소"],
      image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "post-03",
      type: "모임",
      name: "한강 산책 번개 모집",
      region: "서울",
      size: ["소형견", "중형견"],
      parking: true,
      indoor: false,
      rating: 4.5,
      description: "토요일 오전 여의도에서 산책하고 근처 동반 카페로 이동할 예정입니다.",
      tags: ["모임", "산책", "카페"],
      image: "https://images.unsplash.com/photo-1601758123927-1967ff779c24?auto=format&fit=crop&w=900&q=80",
    },
  ],
  products: [
    {
      id: "product-01",
      type: "사료",
      name: "그레인프리 연어 레시피",
      region: "전국",
      size: ["소형견", "중형견"],
      parking: false,
      indoor: false,
      rating: 4.8,
      description: "피부가 민감한 반려견을 위한 단일 단백질 기반 건식 사료입니다.",
      tags: ["저알러지", "연어", "그레인프리"],
      image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "product-02",
      type: "간식",
      name: "동결건조 닭가슴살 큐브",
      region: "전국",
      size: ["소형견", "중형견", "대형견"],
      parking: false,
      indoor: false,
      rating: 4.7,
      description: "훈련 보상용으로 나누기 쉬운 저지방 고단백 간식입니다.",
      tags: ["훈련", "고단백", "저지방"],
      image: "https://images.unsplash.com/photo-1601758177266-bc599de87707?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "product-03",
      type: "간식",
      name: "덴탈케어 야채 스틱",
      region: "전국",
      size: ["소형견"],
      parking: false,
      indoor: false,
      rating: 4.5,
      description: "작은 입 크기에 맞춘 치석 관리용 식물성 간식입니다.",
      tags: ["덴탈", "소형견", "식물성"],
      image: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?auto=format&fit=crop&w=900&q=80",
    },
  ],
};

const viewMeta = {
  places: ["장소 찾기", "애견동반 카페 추천"],
  stays: ["숙소 찾기", "동반가능 펜션·호텔"],
  community: ["커뮤니티", "반려견 보호자 이야기"],
  products: ["쇼핑 찾기", "사료·간식 추천"],
};

const state = {
  view: "places",
  query: "",
  region: "all",
  size: "all",
  parking: false,
  indoor: false,
  saved: JSON.parse(localStorage.getItem("mungplace:saved") || "[]"),
};

const els = {
  searchForm: document.querySelector("#searchForm"),
  searchInput: document.querySelector("#searchInput"),
  regionFilter: document.querySelector("#regionFilter"),
  sizeFilter: document.querySelector("#sizeFilter"),
  parkingFilter: document.querySelector("#parkingFilter"),
  indoorFilter: document.querySelector("#indoorFilter"),
  results: document.querySelector("#results"),
  resultCount: document.querySelector("#resultCount"),
  resultTitle: document.querySelector("#resultTitle"),
  viewLabel: document.querySelector("#viewLabel"),
  activeRegion: document.querySelector("#activeRegion"),
  savedDialog: document.querySelector("#savedDialog"),
  savedList: document.querySelector("#savedList"),
  openSaved: document.querySelector("#openSaved"),
  closeSaved: document.querySelector("#closeSaved"),
  themeToggle: document.querySelector("#themeToggle"),
};

function allItems() {
  return Object.values(data).flat();
}

function setupRegions() {
  const regions = [...new Set(allItems().map((item) => item.region))].sort((a, b) => a.localeCompare(b, "ko"));
  for (const region of regions) {
    const option = document.createElement("option");
    option.value = region;
    option.textContent = region;
    els.regionFilter.append(option);
  }
}

function matchesItem(item) {
  const haystack = [item.name, item.type, item.region, item.description, ...item.tags, ...item.size].join(" ").toLowerCase();
  const queryOk = !state.query || haystack.includes(state.query.toLowerCase());
  const regionOk = state.region === "all" || item.region === state.region || item.region === "전국";
  const sizeOk = state.size === "all" || item.size.includes(state.size);
  const parkingOk = !state.parking || item.parking;
  const indoorOk = !state.indoor || item.indoor;
  return queryOk && regionOk && sizeOk && parkingOk && indoorOk;
}

function getCurrentItems() {
  return data[state.view].filter(matchesItem);
}

function saveItem(id) {
  const item = allItems().find((entry) => entry.id === id);
  if (!item) return;
  const exists = state.saved.some((entry) => entry.id === id);
  state.saved = exists ? state.saved.filter((entry) => entry.id !== id) : [...state.saved, item];
  localStorage.setItem("mungplace:saved", JSON.stringify(state.saved));
  render();
}

function renderCard(item) {
  const isSaved = state.saved.some((entry) => entry.id === item.id);
  return `
    <article class="card">
      <img src="${item.image}" alt="${item.name}">
      <div class="card-body">
        <div class="card-kicker">
          <span>${item.region} · ${item.type}</span>
          <span>${item.indoor ? "실내 가능" : "야외 중심"}</span>
        </div>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="tags">${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
        <div class="card-foot">
          <span class="rating">★ ${item.rating.toFixed(1)}</span>
          <button class="save-button" type="button" data-save="${item.id}">${isSaved ? "저장됨" : "저장"}</button>
        </div>
      </div>
    </article>
  `;
}

function renderSaved() {
  if (!state.saved.length) {
    els.savedList.innerHTML = `<div class="empty-state">저장한 항목이 없습니다.</div>`;
    return;
  }
  els.savedList.innerHTML = state.saved
    .map((item) => `<div class="saved-item"><strong>${item.name}</strong><span>${item.region} · ${item.type} · ★ ${item.rating.toFixed(1)}</span></div>`)
    .join("");
}

function render() {
  const items = getCurrentItems();
  const [label, title] = viewMeta[state.view];
  els.viewLabel.textContent = label;
  els.resultTitle.textContent = title;
  els.resultCount.textContent = `${items.length}개`;
  els.activeRegion.textContent = state.region === "all" ? "전체" : state.region;
  els.results.innerHTML = items.length
    ? items.map(renderCard).join("")
    : `<div class="empty-state">조건에 맞는 항목이 없습니다.<br>검색어나 필터를 조금 넓혀보세요.</div>`;
  renderSaved();
}

function setupCounts() {
  document.querySelector("#placeCount").textContent = data.places.length + data.stays.length;
  document.querySelector("#communityCount").textContent = data.community.length;
  document.querySelector("#productCount").textContent = data.products.length;
}

function bindEvents() {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((entry) => {
        entry.classList.toggle("active", entry === tab);
        entry.setAttribute("aria-selected", entry === tab ? "true" : "false");
      });
      state.view = tab.dataset.view;
      render();
    });
  });

  els.searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.query = els.searchInput.value.trim();
    render();
  });

  els.searchInput.addEventListener("input", () => {
    state.query = els.searchInput.value.trim();
    render();
  });

  els.regionFilter.addEventListener("change", () => {
    state.region = els.regionFilter.value;
    render();
  });

  els.sizeFilter.addEventListener("change", () => {
    state.size = els.sizeFilter.value;
    render();
  });

  els.parkingFilter.addEventListener("change", () => {
    state.parking = els.parkingFilter.checked;
    render();
  });

  els.indoorFilter.addEventListener("change", () => {
    state.indoor = els.indoorFilter.checked;
    render();
  });

  els.results.addEventListener("click", (event) => {
    const button = event.target.closest("[data-save]");
    if (button) saveItem(button.dataset.save);
  });

  els.openSaved.addEventListener("click", () => els.savedDialog.showModal());
  els.closeSaved.addEventListener("click", () => els.savedDialog.close());

  els.themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("mungplace:theme", document.body.classList.contains("dark") ? "dark" : "light");
  });
}

function boot() {
  if (localStorage.getItem("mungplace:theme") === "dark") {
    document.body.classList.add("dark");
  }
  setupRegions();
  setupCounts();
  bindEvents();
  render();
}

boot();
