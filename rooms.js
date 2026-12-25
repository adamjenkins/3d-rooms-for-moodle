// Search, filters and order of the rooms page. Without JavaScript all rooms are shown and the form stays hidden.
const form = document.querySelector('.filters');
const list = document.querySelector('.cards');
const cards = [...list.children];
const count = document.querySelector('.count');
const names = [...form.elements].map((field) => field.name).filter(Boolean);
const more = form.querySelector('.more');
const hearts = form.querySelector('.favourites');
const state = new URLSearchParams(location.hash.slice(1));
const at = state.get('at');
const plain = (text) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
for (const card of cards) {
    card.words = plain(card.dataset.words);
}
const orders = {
    '': () => 0,
    name: (a, b) => a.querySelector('h3').textContent.replace(/^The /, '').localeCompare(b.querySelector('h3').textContent.replace(/^The /, ''), 'en'),
    new: (a, b) => b.dataset.added - a.dataset.added,
};
let order = '';
const show = () => {
    const chosen = Object.fromEntries(names.map((name) => [name, form.elements[name].value.trim()]).filter(([, value]) => value));
    const wanted = plain(chosen.q || '').split(/\s+/).filter(Boolean);
    const only = hearts.getAttribute('aria-pressed') === 'true';
    const shown = cards.filter((card) => {
        const fits = (!only || favourites.has(card.id)) && wanted.every((word) => card.words.includes(word)) && Object.entries(chosen).every(([name, value]) =>
            name === 'q' || name === 'sort' || (name === 'kind' ? card.dataset.kind.split('|').includes(value) : card.dataset[name].split(' ').includes(value)));
        card.hidden = !fits;
        return fits;
    });
    if ((chosen.sort || '') !== order) {
        order = chosen.sort || '';
        list.append(...[...cards].sort(orders[order]));
    }
    count.textContent = shown.length === 1 ? '1 room' : `${shown.length} rooms`;
    const active = Object.keys(chosen).filter((name) => name !== 'q').length;
    more.textContent = active ? `Filter (${active})` : 'Filter';
    const hash = new URLSearchParams(only ? {...chosen, favourites: 1} : chosen).toString();
    for (const card of cards) {
        const link = card.querySelector('a');
        link.href = link.getAttribute('href').split('#')[0] + (hash ? `#${hash}` : '');
    }
    history.replaceState(null, '', hash ? `#${hash}` : location.pathname + location.search);
    // Previous and Next on a room's page follow the list as it stands here.
    const ids = [...list.children].filter((card) => !card.hidden).map((card) => card.id);
    try {
        sessionStorage.setItem('rooms', JSON.stringify(ids));
    } catch {
        // Then they follow the list without filters.
    }
};
for (const name of names) {
    if (state.has(name)) {
        form.elements[name].value = state.get(name);
    }
    if (form.elements[name].selectedIndex === -1) {
        form.elements[name].value = '';
    }
}
hearts.setAttribute('aria-pressed', String(state.has('favourites')));
hearts.addEventListener('click', () => {
    hearts.setAttribute('aria-pressed', String(hearts.getAttribute('aria-pressed') !== 'true'));
    show();
});
more.addEventListener('click', () => more.setAttribute('aria-expanded', String(form.classList.toggle('open'))));
form.addEventListener('input', show);
form.addEventListener('submit', (event) => event.preventDefault());
form.addEventListener('reset', () => {
    hearts.setAttribute('aria-pressed', 'false');
    setTimeout(show);
});
form.hidden = false;
show();
const back = at && document.getElementById(at);
if (back && !back.hidden) {
    back.scrollIntoView({block: 'center'});
    back.querySelector('a').focus({preventScroll: true});
}
