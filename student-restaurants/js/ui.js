export function populateSelectOptions(selectElement, values, defaultLabel) {
    selectElement.innerHTML = '';
    const defaultOpt = document.createElement('option');
    defaultOpt.value = 'all';
    defaultOpt.textContent = defaultLabel;
    selectElement.appendChild(defaultOpt);

    values.forEach((value) => {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = value;
        selectElement.appendChild(option);
    });
}

export function renderRestaurantList({
                                         container,
                                         restaurants,
                                         selectedId,
                                         nearestId,
                                         favorites,
                                         onSelect,
                                         onToggleFavorite
                                     }) {
    container.innerHTML = '';

    if (restaurants.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'empty-state';
        empty.textContent = 'No restaurants match your current filters.';
        container.appendChild(empty);
        return;
    }

    restaurants.forEach((restaurant) => {
        const card = document.createElement('article');
        card.className = 'restaurant-card';
        if (restaurant.id === selectedId) card.classList.add('selected');
        if (restaurant.id === nearestId) card.classList.add('nearest');

        const topRow = document.createElement('div');
        topRow.className = 'card-top';

        const title = document.createElement('h3');
        title.className = 'card-title';
        title.textContent = restaurant.name;

        const favBtn = document.createElement('button');
        favBtn.type = 'button';
        favBtn.className = 'fav-btn';
        const isFav = favorites.includes(restaurant.id);
        if (isFav) favBtn.classList.add('is-favorite');
        favBtn.textContent = isFav ? '★ Favorite' : '☆ Favorite';
        favBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            onToggleFavorite(restaurant.id);
        });

        topRow.append(title, favBtn);

        const meta = document.createElement('p');
        meta.className = 'card-meta';
        const distanceInfo = typeof restaurant.distanceKm === 'number'
            ? ` • ${restaurant.distanceKm.toFixed(1)} km away`
            : '';
        meta.textContent = `${restaurant.address}, ${restaurant.city} (${restaurant.provider})${distanceInfo}`;

        card.append(topRow, meta);

        if (restaurant.id === nearestId) {
            const badge = document.createElement('span');
            badge.className = 'badge';
            badge.textContent = 'Nearest Restaurant';
            card.appendChild(badge);
        }

        card.addEventListener('click', () => onSelect(restaurant.id));
        container.appendChild(card);
    });
}

export function renderMenuViewer({
                                     nameEl,
                                     metaEl,
                                     contentEl,
                                     restaurant,
                                     mode
                                 }) {
    if (!restaurant) {
        nameEl.textContent = 'Select a restaurant';
        metaEl.textContent = 'Click any restaurant card to view its daily or weekly menu.';
        contentEl.innerHTML = '<p class="empty-state">No restaurant selected yet.</p>';
        return;
    }

    nameEl.textContent = restaurant.name;
    metaEl.textContent = `${restaurant.address}, ${restaurant.city} • Provider: ${restaurant.provider}`;
    contentEl.innerHTML = '';

    if (mode === 'daily') {
        const courses = restaurant.dailyMenu || [];
        if (courses.length === 0) {
            contentEl.innerHTML = '<p class="empty-state">No daily menu available today.</p>';
            return;
        }

        const block = document.createElement('div');
        block.className = 'day-block';

        const heading = document.createElement('h3');
        heading.textContent = "Today's Menu";
        block.appendChild(heading);

        block.appendChild(createCourseList(courses));
        contentEl.appendChild(block);
        return;
    }

    const days = restaurant.weeklyMenu || [];
    if (days.length === 0) {
        contentEl.innerHTML = '<p class="empty-state">No weekly menu available.</p>';
        return;
    }

    days.forEach((dayEntry) => {
        const block = document.createElement('div');
        block.className = 'day-block';

        const heading = document.createElement('h3');
        heading.textContent = dayEntry.day;
        block.appendChild(heading);

        block.appendChild(createCourseList(dayEntry.courses || []));
        contentEl.appendChild(block);
    });
}

function createCourseList(courses) {
    const list = document.createElement('ul');
    list.className = 'course-list';

    courses.forEach((course) => {
        const item = document.createElement('li');
        item.className = 'course-item';

        const left = document.createElement('div');
        const nameSpan = document.createElement('span');
        nameSpan.textContent = course.name;

        const dietSpan = document.createElement('span');
        dietSpan.className = 'course-diets';
        dietSpan.textContent = course.diets ? ` (${course.diets})` : '';

        left.append(nameSpan, dietSpan);

        const priceSpan = document.createElement('span');
        priceSpan.className = 'course-price';
        priceSpan.textContent = course.price || '';

        item.append(left, priceSpan);
        list.appendChild(item);
    });

    return list;
}