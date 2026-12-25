// The hearts: a list of rooms that this browser keeps.
const favourites = new Set();
try {
    JSON.parse(localStorage.getItem('favourites') || '[]').forEach((id) => favourites.add(id));
} catch {
    // Nothing kept: the hearts work until the page is closed.
}
for (const heart of document.querySelectorAll('.heart')) {
    const id = heart.dataset.room;
    heart.setAttribute('aria-pressed', String(favourites.has(id)));
    heart.hidden = false;
    heart.addEventListener('click', () => {
        if (!favourites.delete(id)) {
            favourites.add(id);
        }
        heart.setAttribute('aria-pressed', String(favourites.has(id)));
        try {
            localStorage.setItem('favourites', JSON.stringify([...favourites]));
        } catch {
            // As above.
        }
    });
}
