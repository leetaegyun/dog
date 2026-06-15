const data = {
  cafes: [
    {
      id: "cafe-seoul-01",
      type: "카페",
      name: "서울 성수 애견동반 카페",
      region: "서울",
      address: "서울 성동구 성수동 일대",
      lat: 37.5446,
      lng: 127.0557,
      size: ["소형견", "중형견"],
      parking: true,
      indoor: true,
      rating: 4.7,
      description: "성수, 서울숲 주변 애견동반 카페를 네이버지도 검색으로 확인할 수 있습니다.",
      tags: ["네이버지도", "실내동반", "성수"],
      image: "https://images.unsplash.com/photo-1529472119196-cb724127a98e?auto=format&fit=crop&w=900&q=80",
      naverQuery: "서울 성수 애견동반 카페",
    },
    {
      id: "cafe-gyeonggi-01",
      type: "카페",
      name: "경기 애견운동장 카페",
      region: "경기",
      address: "경기 남양주·가평 일대",
      lat: 37.636,
      lng: 127.216,
      size: ["소형견", "중형견", "대형견"],
      parking: true,
      indoor: false,
      rating: 4.6,
      description: "대형견과 야외 운동장을 찾는 보호자에게 맞는 카페 검색 묶음입니다.",
      tags: ["대형견", "야외운동장", "주차"],
      image: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=900&q=80",
      naverQuery: "경기 애견운동장 카페",
    },
    {
      id: "cafe-jeju-01",
      type: "카페",
      name: "제주 애견동반 오션뷰 카페",
      region: "제주",
      address: "제주 애월·서귀포 일대",
      lat: 33.462,
      lng: 126.309,
      size: ["소형견", "중형견", "대형견"],
      parking: true,
      indoor: false,
      rating: 4.8,
      description: "해안도로와 가까운 반려견 동반 가능 카페를 빠르게 찾아볼 수 있습니다.",
      tags: ["오션뷰", "대형견", "테라스"],
      image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=80",
      naverQuery: "제주 애견동반 오션뷰 카페",
    },
    {
      id: "cafe-busan-01",
      type: "카페",
      name: "부산 애견동반 카페",
      region: "부산",
      address: "부산 해운대·광안리 일대",
      lat: 35.1587,
      lng: 129.1604,
      size: ["소형견", "중형견"],
      parking: false,
      indoor: true,
      rating: 4.5,
      description: "해변 산책 후 들르기 좋은 실내 동반 카페 검색 결과로 이어집니다.",
      tags: ["해운대", "광안리", "실내동반"],
      image: "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=900&q=80",
      naverQuery: "부산 애견동반 카페",
    },
  ],
  hotels: [
    {
      id: "hotel-seoul-01",
      type: "호텔",
      name: "서울 반려견 동반 호텔",
      region: "서울",
      address: "서울 강남·용산·중구 일대",
      lat: 37.5665,
      lng: 126.978,
      size: ["소형견", "중형견"],
      parking: true,
      indoor: true,
      rating: 4.6,
      description: "도심 접근성과 반려견 객실 정책을 함께 확인하기 좋은 네이버지도 검색입니다.",
      tags: ["호텔", "도심", "주차"],
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      naverQuery: "서울 반려견 동반 호텔",
    },
    {
      id: "hotel-gangwon-01",
      type: "호텔",
      name: "강원 애견동반 숙소",
      region: "강원",
      address: "강원 강릉·속초 일대",
      lat: 37.7519,
      lng: 128.8761,
      size: ["소형견", "중형견", "대형견"],
      parking: true,
      indoor: true,
      rating: 4.7,
      description: "해변 산책과 숙박을 같이 고려할 때 쓰기 좋은 호텔·펜션 검색입니다.",
      tags: ["강릉", "속초", "대형견"],
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80",
      naverQuery: "강원 애견동반 호텔 펜션",
    },
    {
      id: "hotel-jeju-01",
      type: "호텔",
      name: "제주 반려견 동반 호텔",
      region: "제주",
      address: "제주 전역",
      lat: 33.4996,
      lng: 126.5312,
      size: ["소형견", "중형견", "대형견"],
      parking: true,
      indoor: true,
      rating: 4.8,
      description: "제주 여행에서 반려견 입실 가능 객실과 주변 산책지를 함께 찾는 검색입니다.",
      tags: ["제주", "호텔", "여행"],
      image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
      naverQuery: "제주 반려견 동반 호텔",
    },
  ],
  snacks: [
    {
      id: "snack-online-01",
      type: "간식",
      name: "반려견 수제간식 매장",
      region: "전국",
      address: "전국 펫푸드 매장",
      lat: 36.3504,
      lng: 127.3845,
      size: ["소형견", "중형견", "대형견"],
      parking: false,
      indoor: false,
      rating: 4.6,
      description: "근처 수제간식 매장을 네이버지도 검색으로 찾아볼 수 있습니다.",
      tags: ["수제간식", "펫푸드", "네이버지도"],
      image: "https://images.unsplash.com/photo-1601758177266-bc599de87707?auto=format&fit=crop&w=900&q=80",
      naverQuery: "근처 반려견 수제간식 매장",
    },
    {
      id: "snack-seoul-01",
      type: "사료",
      name: "서울 펫푸드 편집샵",
      region: "서울",
      address: "서울 마포·강남 일대",
      lat: 37.556,
      lng: 126.92,
      size: ["소형견", "중형견"],
      parking: false,
      indoor: true,
      rating: 4.5,
      description: "저알러지 사료, 동결건조 간식, 덴탈 간식을 비교하기 좋은 매장 검색입니다.",
      tags: ["사료", "저알러지", "편집샵"],
      image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=900&q=80",
      naverQuery: "서울 펫푸드 편집샵 강아지 간식",
    },
    {
      id: "snack-busan-01",
      type: "간식",
      name: "부산 강아지 간식 매장",
      region: "부산",
      address: "부산 해운대·수영 일대",
      lat: 35.169,
      lng: 129.13,
      size: ["소형견", "중형견", "대형견"],
      parking: true,
      indoor: true,
      rating: 4.4,
      description: "산책 코스 주변에서 들를 수 있는 강아지 간식 매장 검색입니다.",
      tags: ["부산", "간식", "주차"],
      image: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?auto=format&fit=crop&w=900&q=80",
      naverQuery: "부산 강아지 간식 매장",
    },
  ],
};

const viewMeta = {
  cafes: ["카페 찾기", "네이버지도 기반 애견동반 카페"],
  hotels: ["호텔 찾기", "네이버지도 기반 반려견 동반 호텔"],
  snacks: ["간식 찾기", "네이버지도 기반 간식·사료 매장"],
};

const state = {
  view: "cafes",
  query: "",
  region: "all",
  size: "all",
  parking: false,
  indoor: false,
  selectedId: "cafe-seoul-01",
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
  mapPreview: document.querySelector("#mapPreview"),
  selectedPlace: document.querySelector("#selectedPlace"),
  savedDialog: document.querySelector("#savedDialog"),
  savedList: document.querySelector("#savedList"),
  openSaved: document.querySelector("#openSaved"),
  closeSaved: document.querySelector("#closeSaved"),
  themeToggle: document.querySelector("#themeToggle"),
};

let naverMap;
let naverMarker;
let naverInfoWindow;

function allItems() {
  return Object.values(data).flat();
}

function naverMapUrl(item) {
  return `https://map.naver.com/p/search/${encodeURIComponent(item.naverQuery)}`;
}

function makeLatLng(item) {
  return new naver.maps.LatLng(item.lat, item.lng);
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

function setupNaverMap() {
  const first = getSelectedItem();
  if (!window.naver?.maps || !first) {
    els.mapPreview.innerHTML = `<div class="map-loading">네이버 지도 API를 불러오지 못했습니다. Client ID와 Web 서비스 URL을 확인하세요.</div>`;
    return;
  }

  els.mapPreview.innerHTML = "";
  const center = makeLatLng(first);
  naverMap = new naver.maps.Map("mapPreview", {
    center,
    zoom: 12,
    minZoom: 7,
    zoomControl: true,
    zoomControlOptions: {
      position: naver.maps.Position.TOP_RIGHT,
    },
  });

  naverMarker = new naver.maps.Marker({
    position: center,
    map: naverMap,
    title: first.name,
  });

  naverInfoWindow = new naver.maps.InfoWindow({
    content: `<div class="map-info"><strong>${first.name}</strong><span>${first.address}</span></div>`,
  });

  naver.maps.Event.addListener(naverMarker, "click", () => {
    naverInfoWindow.open(naverMap, naverMarker);
  });
}

function matchesItem(item) {
  const haystack = [item.name, item.type, item.region, item.address, item.description, ...item.tags, ...item.size].join(" ").toLowerCase();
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

function getSelectedItem(items = getCurrentItems()) {
  return items.find((item) => item.id === state.selectedId) || items[0] || data[state.view][0];
}

function saveItem(id) {
  const item = allItems().find((entry) => entry.id === id);
  if (!item) return;
  const exists = state.saved.some((entry) => entry.id === id);
  state.saved = exists ? state.saved.filter((entry) => entry.id !== id) : [...state.saved, item];
  localStorage.setItem("mungplace:saved", JSON.stringify(state.saved));
  render();
}

function selectItem(id) {
  state.selectedId = id;
  render();
}

function renderCard(item) {
  const isSaved = state.saved.some((entry) => entry.id === item.id);
  const selected = state.selectedId === item.id ? " selected" : "";
  return `
    <article class="card${selected}" data-card="${item.id}">
      <img src="${item.image}" alt="${item.name}">
      <div class="card-body">
        <div class="card-kicker">
          <span>${item.region} · ${item.type}</span>
          <span>${item.indoor ? "실내 가능" : "야외 중심"}</span>
        </div>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="address">${item.address}</div>
        <div class="tags">${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
        <div class="card-foot">
          <span class="rating">★ ${item.rating.toFixed(1)}</span>
          <div class="card-actions">
            <a class="map-link" href="${naverMapUrl(item)}" target="_blank" rel="noreferrer">네이버지도</a>
            <button class="save-button" type="button" data-save="${item.id}">${isSaved ? "저장됨" : "저장"}</button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderMap(item) {
  if (!item) return;
  els.activeRegion.textContent = item.region;
  els.mapPreview.dataset.lat = String(item.lat);
  els.mapPreview.dataset.lng = String(item.lng);
  els.selectedPlace.innerHTML = `
    <p class="eyebrow">선택한 위치</p>
    <h3>${item.name}</h3>
    <p>${item.address}</p>
    <a class="map-link wide" href="${naverMapUrl(item)}" target="_blank" rel="noreferrer">네이버지도에서 보기</a>
  `;

  if (!naverMap || !naverMarker || !window.naver?.maps) return;

  const position = makeLatLng(item);
  naverMarker.setPosition(position);
  naverMarker.setTitle(item.name);
  naverMap.panTo(position);
  naverInfoWindow.setContent(`<div class="map-info"><strong>${item.name}</strong><span>${item.address}</span></div>`);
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
  const selected = getSelectedItem(items);
  state.selectedId = selected?.id;
  els.viewLabel.textContent = label;
  els.resultTitle.textContent = title;
  els.resultCount.textContent = `${items.length}개`;
  els.results.innerHTML = items.length
    ? items.map(renderCard).join("")
    : `<div class="empty-state">조건에 맞는 항목이 없습니다.<br>검색어나 필터를 조금 넓혀보세요.</div>`;
  renderMap(selected);
  renderSaved();
}

function setupCounts() {
  document.querySelector("#cafeCount").textContent = data.cafes.length;
  document.querySelector("#hotelCount").textContent = data.hotels.length;
  document.querySelector("#snackCount").textContent = data.snacks.length;
}

function bindEvents() {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((entry) => {
        entry.classList.toggle("active", entry === tab);
        entry.setAttribute("aria-selected", entry === tab ? "true" : "false");
      });
      state.view = tab.dataset.view;
      state.selectedId = data[state.view][0]?.id;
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
    const saveButton = event.target.closest("[data-save]");
    if (saveButton) {
      saveItem(saveButton.dataset.save);
      return;
    }
    if (event.target.closest("a")) return;
    const card = event.target.closest("[data-card]");
    if (card) selectItem(card.dataset.card);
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
  setupNaverMap();
  render();
}

boot();
