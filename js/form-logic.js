const title = document.querySelector('#test');
const main = document.querySelector('#main');

title.addEventListener('click', function (event) {
    title.classList.toggle('text-purple-500');
});

main.addEventListener('click', (event) => {
    if (event.target !== event.currentTarget) {
        return;
    }

    if (main.classList.contains('from-slate-300')) {
        ('bg-gradient-to-r from-neutral-300 to-stone-400');
        main.classList.replace('from-slate-300', 'from-neutral-300');
        main.classList.replace('to-slate-500', 'to-stone-400');
    } else {
        main.classList.replace('from-neutral-300', 'from-slate-300');
        main.classList.replace('to-stone-400', 'to-slate-500');
    }
});
