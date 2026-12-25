// The film plays on the page. Nothing comes from YouTube before the click; without this script the picture is a link.
document.querySelectorAll('a.film').forEach((link) => link.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !/^https?:$/.test(location.protocol)) {
        return;
    }
    e.preventDefault();
    const player = document.createElement('iframe');
    player.className = 'film';
    player.src = `https://www.youtube-nocookie.com/embed/${new URL(link.href).searchParams.get('v')}?autoplay=1&rel=0`;
    player.title = link.dataset.title;
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    link.replaceWith(player);
    player.focus();
}));
