const SOUSLAB_BASE_URL = 'https://souslab.site';
const SOUSLAB_API_KEY = ''; // Optional: add free key from souslab.site if needed

const FALLBACK_RESTAURANTS = [
    {
        id: 'rest-1',
        name: 'Myllypuro Campus Restaurant',
        address: 'Myllypurontie 1',
        city: 'Helsinki',
        provider: 'Sodexo',
        location: { lat: 60.2239, lon: 25.0781 },
        dailyMenu: [
            { name: 'Grilled Chicken with Herb Rice', price: '2.95 €', diets: 'G, L' },
            { name: 'Roasted Root Vegetable Curry', price: '2.95 €', diets: 'VE, G, L' },
            { name: 'Creamy Salmon Soup', price: '2.95 €', diets: 'G, L' }
        ],
        weeklyMenu: [
            {
                day: 'Monday',
                courses: [
                    { name: 'Meatballs in Pepper Sauce & Mash', price: '2.95 €', diets: 'L' },
                    { name: 'Tofu & Broccoli Stir-Fry', price: '2.95 €', diets: 'VE, G' }
                ]
            },
            {
                day: 'Tuesday',
                courses: [
                    { name: 'Baked Pollock with Dill Potatoes', price: '2.95 €', diets: 'G, L' },
                    { name: 'Lentil Bolognese Pasta', price: '2.95 €', diets: 'VE' }
                ]
            },
            {
                day: 'Wednesday',
                courses: [
                    { name: 'Grilled Chicken with Herb Rice', price: '2.95 €', diets: 'G, L' },
                    { name: 'Roasted Root Vegetable Curry', price: '2.95 €', diets: 'VE, G, L' }
                ]
            },
            {
                day: 'Thursday',
                courses: [
                    { name: 'Traditional Pea Soup & Pancakes', price: '2.95 €', diets: 'L' },
                    { name: 'Spinach & Chickpea Stew', price: '2.95 €', diets: 'VE, G' }
                ]
            },
            {
                day: 'Friday',
                courses: [
                    { name: 'Crispy Fish Burger & Wedges', price: '2.95 €', diets: 'L' },
                    { name: 'Falafel Bowl with Hummus', price: '2.95 €', diets: 'VE, G' }
                ]
            }
        ]
    },
    {
        id: 'rest-2',
        name: 'Karamalmi Student Bistro',
        address: 'Karaportti 2',
        city: 'Espoo',
        provider: 'Compass Group',
        location: { lat: 60.2242, lon: 24.7586 },
        dailyMenu: [
            { name: 'Beef Lasagna', price: '2.95 €', diets: 'L' },
            { name: 'Sweet Potato & Black Bean Chili', price: '2.95 €', diets: 'VE, G' }
        ],
        weeklyMenu: [
            {
                day: 'Monday',
                courses: [
                    { name: 'Chicken Tikka Masala & Basmati Rice', price: '2.95 €', diets: 'G, L' },
                    { name: 'Vegetable Quiche & Salad', price: '2.95 €', diets: 'L' }
                ]
            },
            {
                day: 'Wednesday',
                courses: [
                    { name: 'Beef Lasagna', price: '2.95 €', diets: 'L' },
                    { name: 'Sweet Potato & Black Bean Chili', price: '2.95 €', diets: 'VE, G' }
                ]
            },
            {
                day: 'Friday',
                courses: [
                    { name: 'Pulled Pork Tacos', price: '2.95 €', diets: 'L' },
                    { name: 'Jackfruit Tacos', price: '2.95 €', diets: 'VE' }
                ]
            }
        ]
    },
    {
        id: 'rest-3',
        name: 'Myyrmäki Campus Kitchen',
        address: 'Leiritie 1',
        city: 'Vantaa',
        provider: 'Fazer Food',
        location: { lat: 60.2587, lon: 24.8446 },
        dailyMenu: [
            { name: 'Karelian Stew & Boiled Potatoes', price: '2.95 €', diets: 'G, L' },
            { name: 'Cauliflower Wings & Quinoa', price: '2.95 €', diets: 'VE, G' }
        ],
        weeklyMenu: [
            {
                day: 'Tuesday',
                courses: [
                    { name: 'Turkey Schnitzel & Lemon Sauce', price: '2.95 €', diets: 'L' },
                    { name: 'Mushroom Risotto', price: '2.95 €', diets: 'G, L' }
                ]
            },
            {
                day: 'Wednesday',
                courses: [
                    { name: 'Karelian Stew & Boiled Potatoes', price: '2.95 €', diets: 'G, L' },
                    { name: 'Cauliflower Wings & Quinoa', price: '2.95 €', diets: 'VE, G' }
                ]
            }
        ]
    },
    {
        id: 'rest-4',
        name: 'Arabia Design Canteen',
        address: 'Hämeentie 135 D',
        city: 'Helsinki',
        provider: 'Sodexo',
        location: { lat: 60.2098, lon: 24.9765 },
        dailyMenu: [
            { name: 'Teriyaki Salmon & Jasmine Rice', price: '2.95 €', diets: 'G, L' },
            { name: 'Crispy Tofu Poke Bowl', price: '2.95 €', diets: 'VE, G' }
        ],
        weeklyMenu: [
            {
                day: 'Monday',
                courses: [
                    { name: 'Pork Neck Roast & Pepper Cream', price: '2.95 €', diets: 'G, L' },
                    { name: 'Beetroot Patties & Tzatziki', price: '2.95 €', diets: 'G, L' }
                ]
            },
            {
                day: 'Wednesday',
                courses: [
                    { name: 'Teriyaki Salmon & Jasmine Rice', price: '2.95 €', diets: 'G, L' },
                    { name: 'Crispy Tofu Poke Bowl', price: '2.95 €', diets: 'VE, G' }
                ]
            }
        ]
    }
];

function mapExternalRecord(item, index) {
    const courses = Array.isArray(item.menu_items) && item.menu_items.length > 0
        ? item.menu_items.slice(0, 5).map((dish) => ({
            name: dish.name || 'Chef Special',
            price: dish.price ? `$${dish.price}` : '2.95 €',
            diets: dish.section || 'Standard'
        }))
        : [
            { name: `${item.cuisine || 'House'} Daily Plate`, price: '2.95 €', diets: 'L' },
            { name: 'Seasonal Vegetarian Bowl', price: '2.95 €', diets: 'VE, G' }
        ];

    return {
        id: String(item.id || `api-${index}`),
        name: item.name || `Restaurant #${index + 1}`,
        address: item.address || 'Campus Street 1',
        city: item.city || 'Helsinki',
        provider: item.cuisine || item.chain || 'Partner Kitchen',
        location: {
            lat: Number(item.latitude) || 60.20 + index * 0.01,
            lon: Number(item.longitude) || 24.95 + index * 0.01
        },
        dailyMenu: courses,
        weeklyMenu: [
            { day: 'Monday', courses },
            { day: 'Wednesday', courses: [...courses].reverse() },
            { day: 'Friday', courses }
        ]
    };
}

export async function getRestaurants() {
    try {
        const headers = { Accept: 'application/json' };
        if (SOUSLAB_API_KEY) {
            headers['x-api-key'] = SOUSLAB_API_KEY;
        }

        const response = await fetch(`${SOUSLAB_BASE_URL}/api/v1/restaurants?limit=15`, {
            method: 'GET',
            headers
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const payload = await response.json();
        const list = Array.isArray(payload) ? payload : (payload.data || payload.results || []);

        if (!Array.isArray(list) || list.length === 0) {
            throw new Error('Empty API list');
        }

        return {
            restaurants: list.map(mapExternalRecord),
            source: 'SousLab REST API'
        };
    } catch (error) {
        console.warn('Using local fallback dataset due to API restriction:', error.message);
        return {
            restaurants: FALLBACK_RESTAURANTS,
            source: 'REST API (Offline/Fallback Dataset)'
        };
    }
}