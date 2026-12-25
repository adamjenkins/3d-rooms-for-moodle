// One picture at a time, and the way through the list as it was left. Without JavaScript the pictures stand below each other.
const id = location.pathname.split('/').pop().replace('.html', '');
const back = document.querySelector('.back');
const state = location.hash.slice(1);
back.href = `../rooms.html#${state ? `${state}&` : ''}at=${id}`;
let ids = [];
try {
    ids = JSON.parse(sessionStorage.getItem('rooms')) || [];
} catch {
    // The links of the page stay as they are.
}
const at = ids.indexOf(id);
for (const [name, step] of [['before', -1], ['after', 1]]) {
    const link = document.querySelector(`.${name}`);
    if (at >= 0) {
        link.href = `${ids[(at + step + ids.length) % ids.length]}.html`;
    }
    link.href += state ? `#${state}` : '';
}
const gallery = document.querySelector('.gallery');
const pictures = gallery ? [...gallery.children] : [];
if (pictures.length > 1) {
    const buttons = document.createElement('div');
    buttons.className = 'thumbs';
    const show = (chosen) => pictures.forEach((picture, i) => {
        picture.hidden = i !== chosen;
        buttons.children[i].setAttribute('aria-pressed', String(i === chosen));
    });
    pictures.forEach((picture, i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-label', `Picture ${i + 1}`);
        const small = picture.cloneNode();
        small.alt = '';
        small.loading = 'lazy';
        button.append(small);
        button.addEventListener('click', () => show(i));
        buttons.append(button);
    });
    gallery.after(buttons);
    buttons.addEventListener('keydown', (event) => {
        const step = {ArrowRight: 1, ArrowLeft: -1}[event.key];
        const now = [...buttons.children].indexOf(document.activeElement);
        if (step && now >= 0) {
            const next = (now + step + pictures.length) % pictures.length;
            buttons.children[next].focus();
            show(next);
        }
    });
    gallery.addEventListener('click', () => show((pictures.findIndex((picture) => !picture.hidden) + 1) % pictures.length));
    show(0);
}
