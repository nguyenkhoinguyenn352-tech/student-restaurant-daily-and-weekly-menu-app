import { getRestaurants } from './api.js';
import {
    populateSelectOptions,
    renderRestaurantList,
    renderMenuViewer
} from './ui.js';

const STORAGE_KEYS = {
    favorites: 'student_app_favorites',
    profile: 'student_app_profile'
};

const state = {
    restaurants: [],
    selectedId: null,
    nearestId: null,
    menuMode: 'daily',
    searchQuery: '',
    selectedCity: 'all',
    selectedProvider: 'all',
    favoritesOnly: false,
    favorites: JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites) || '[]'),
    profile: JSON.parse(localStorage.getItem(STORAGE_KEYS.profile) || 'null')
};

const elements = {
    statusMessage: document.getElementById('status-message'),
    searchInput: document.getElementById('search-input'),
    citySelect: document.getElementById('city-select'),
    providerSelect: document.getElementById('provider-select'),
    nearestBtn: document.getElementById('nearest-btn'),
    favoritesOnlyBtn: document.getElementById('favorites-only-btn'),
    restaurantList: document.getElementById('restaurant-list'),
    selectedName: document.getElementById('selected-name'),
    selectedMeta: document.getElementById('selected-meta'),
    tabDaily: document.getElementById('tab-daily'),
    tabWeekly: document.getElementById('tab-weekly'),
    menuContent: document.getElementById('menu-content'),
    userGreeting: document.getElementById('user-greeting'),
    openProfileBtn: document.getElementById('open-profile-btn'),
    closeProfileBtn: document.getElementById('close-profile-btn'),
    profileDialog: document.getElementById('profile-dialog'),
    profileForm: document.getElementById('profile-form'),
    usernameInput: document.getElementById('username-input'),
    emailInput: document.getElementById('email-input')
};

function calculateDistanceKm(lat1, lon1, lat2, lon2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const earthRadiusKm = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function getFilteredRestaurants() {
    return state.restaurants.filter((item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .includes(state.searchQuery.trim().toLowerCase());
        const matchesCity =
            state.selectedCity === 'all' || item.city === state.selectedCity;
        const matchesProvider =
            state.selectedProvider === 'all' || item.provider === state.selectedProvider;
        const matchesFav =
            !state.favoritesOnly || state.favorites.includes(item.id);

        return matchesSearch && matchesCity && matchesProvider && matchesFav;
    });
}

function updateUI() {
    const filtered = getFilteredRestaurants();
    const selectedRestaurant =
        state.restaurants.find((item) => item.id === state.selectedId) || null;

    renderRestaurantList({
        container: elements.restaurantList,
        restaurants: filtered,
        selectedId: state.selectedId,
        nearestId: state.nearestId,
        favorites: state.favorites,
        onSelect: (id) => {
            state.selectedId = id;
            updateUI();
        },
        onToggleFavorite: (id) => {
            if (state.favorites.includes(id)) {
                state.favorites = state.favorites.filter((favId) => favId !== id);
            } else {
                state.favorites.push(id);
            }
            localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(state.favorites));
            updateUI();
        }
    });

    renderMenuViewer({
        nameEl: elements.selectedName,
        metaEl: elements.selectedMeta,
        contentEl: elements.menuContent,
        restaurant: selectedRestaurant,
        mode: state.menuMode
    });

    elements.tabDaily.classList.toggle('active', state.menuMode === 'daily');
    elements.tabDaily.setAttribute('aria-selected', String(state.menuMode === 'daily'));
    elements.tabWeekly.classList.toggle('active', state.menuMode === 'weekly');
    elements.tabWeekly.setAttribute('aria-selected', String(state.menuMode === 'weekly'));
    elements.favoritesOnlyBtn.classList.toggle('active', state.favoritesOnly);

    elements.userGreeting.textContent = state.profile?.name
        ? `Hi, ${state.profile.name}`
        : 'Guest';
}

function findNearestRestaurant() {
    if (!navigator.geolocation) {
        elements.statusMessage.textContent = 'Geolocation is not supported by your browser.';
        return;
    }

    elements.statusMessage.textContent = 'Locating your position...';

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            let closest = null;

            state.restaurants.forEach((restaurant) => {
                const dist = calculateDistanceKm(
                    latitude,
                    longitude,
                    restaurant.location.lat,
                    restaurant.location.lon
                );
                restaurant.distanceKm = dist;
                if (!closest || dist < closest.distanceKm) {
                    closest = restaurant;
                }
            });

            if (closest) {
                state.nearestId = closest.id;
                state.selectedId = closest.id;
                state.restaurants.sort((a, b) => (a.distanceKm ?? 9999) - (b.distanceKm ?? 9999));
                elements.statusMessage.textContent = `Nearest restaurant highlighted: ${closest.name} (${closest.distanceKm.toFixed(1)} km).`;
                updateUI();
            }
        },
        () => {
            elements.statusMessage.textContent = 'Location permission denied. Showing default order.';
        }
    );
}

function bindEvents() {
    elements.searchInput.addEventListener('input', (event) => {
        state.searchQuery = event.target.value;
        updateUI();
    });

    elements.citySelect.addEventListener('change', (event) => {
        state.selectedCity = event.target.value;
        updateUI();
    });

    elements.providerSelect.addEventListener('change', (event) => {
        state.selectedProvider = event.target.value;
        updateUI();
    });

    elements.favoritesOnlyBtn.addEventListener('click', () => {
        state.favoritesOnly = !state.favoritesOnly;
        updateUI();
    });

    elements.nearestBtn.addEventListener('click', findNearestRestaurant);

    elements.tabDaily.addEventListener('click', () => {
        state.menuMode = 'daily';
        updateUI();
    });

    elements.tabWeekly.addEventListener('click', () => {
        state.menuMode = 'weekly';
        updateUI();
    });

    elements.openProfileBtn.addEventListener('click', () => {
        elements.usernameInput.value = state.profile?.name || '';
        elements.emailInput.value = state.profile?.email || '';
        elements.profileDialog.showModal();
    });

    elements.closeProfileBtn.addEventListener('click', () => {
        elements.profileDialog.close();
    });

    elements.profileForm.addEventListener('submit', (event) => {
        event.preventDefault();
        state.profile = {
            name: elements.usernameInput.value.trim(),
            email: elements.emailInput.value.trim()
        };
        localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(state.profile));
        elements.profileDialog.close();
        updateUI();
    });
}

async function init() {
    bindEvents();
    const { restaurants, source } = await getRestaurants();
    state.restaurants = restaurants;

    if (restaurants.length > 0) {
        state.selectedId = restaurants[0].id;
    }

    const cities = [...new Set(restaurants.map((r) => r.city))].sort();
    const providers = [...new Set(restaurants.map((r) => r.provider))].sort();

    populateSelectOptions(elements.citySelect, cities, 'All Cities');
    populateSelectOptions(elements.providerSelect, providers, 'All Providers');

    elements.statusMessage.textContent = `Loaded ${restaurants.length} restaurants via ${source}.`;
    updateUI();
}

init();