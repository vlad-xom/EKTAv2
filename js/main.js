function togglePhoneMenu() {
    const phoneBlock = document.getElementById('phoneClickArea');
    phoneBlock.classList.toggle('is--active');
}

window.onclick = function(event) {
    if (!event.target.closest('#phoneClickArea')) {
        const dropdown = document.getElementById('phoneClickArea');
        if (dropdown.classList.contains('is--active')) {
            dropdown.classList.remove('is--active');
        }
    }
}

function toggleMainMenu() {
    const btn = document.getElementById('menuBtn');
    const dropdown = document.getElementById('menuDropdown');
    const body = document.body;

    btn.classList.toggle('is--active');
    dropdown.classList.toggle('is--open');

    if (dropdown.classList.contains('is--open')) {
        body.classList.add('no-scroll');
    } else {
        body.classList.remove('no-scroll');
    }
}

window.addEventListener('click', function(e) {
    const btn = document.getElementById('menuBtn');
    const dropdown = document.getElementById('menuDropdown');
    const body = document.body;
    
    if (!btn.contains(e.target) && !dropdown.contains(e.target)) {
        btn.classList.remove('is--active');
        dropdown.classList.remove('is--open');
        body.classList.remove('no-scroll');
    }
});

function toggleLangMenu() {
    const container = document.getElementById('langContainer');
    container.classList.toggle('is--open');
}

window.addEventListener('click', function(event) {
    const container = document.getElementById('langContainer');
    if (!container.contains(event.target)) {
        container.classList.remove('is--open');
    }
});

function toggleAccordion(header) {
    const item = header.parentElement;
    const container = item.parentElement;
    const body = item.querySelector('.accordion--item__body');
    
    container.querySelectorAll('.accordion--item').forEach(i => {
        if (i !== item) {
            i.classList.remove('is--open');
            const iBody = i.querySelector('.accordion--item__body');
            if (iBody) iBody.style.maxHeight = null;
        }
    });

    const isOpen = item.classList.toggle('is--open');
    body.style.maxHeight = isOpen ? body.scrollHeight + 'px' : null;
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.accordion--trigger').forEach(trigger => {
        trigger.addEventListener('click', function(e) {
            e.stopPropagation();

            const currentItem = this.parentElement;
            const currentContent = currentItem.querySelector('.accordion--content');
            const parentList = currentItem.closest('.pricing--list');
            const wasOpen = currentItem.classList.contains('is--open');

            parentList.querySelectorAll('.accordion--item-card').forEach(item => {
                if (item !== currentItem) {
                    item.classList.remove('is--open');
                    const content = item.querySelector('.accordion--content');
                    if (content) {
                        content.style.opacity = '0';
                        setTimeout(() => {
                            content.style.maxHeight = null;
                        }, 400);
                    }
                }
            });

            if (!wasOpen) {
                currentItem.classList.add('is--open');
                currentContent.style.maxHeight = currentContent.scrollHeight + 'px';
                setTimeout(() => {
                    currentContent.style.opacity = '1';
                }, 50);
            } else {
                currentItem.classList.remove('is--open');
                currentContent.style.maxHeight = null;
                setTimeout(() => {
                    currentContent.style.opacity = '0';
                }, 600);
            }
        });
    });
});

function playLocalVideo() {
    const container = document.getElementById('videoContainer');
    const video = document.getElementById('mainVideo');

    container.classList.add('is--playing');
    video.style.display = 'block';
    video.play();
    video.setAttribute('controls', 'true');

    video.onended = function() {
        container.classList.remove('is--playing');
        video.style.display = 'none';
        video.removeAttribute('controls');
    };
}

document.addEventListener('DOMContentLoaded', () => {
    const orbitUsers = document.querySelectorAll('.orbits--user:not(.user--center)');
    const centerUserBox = document.getElementById('centerUser');
    const centerImg = centerUserBox.querySelector('img');
    const card = document.getElementById('reviewCard');
    const cardText = document.getElementById('reviewText');
    const cardAuthor = document.getElementById('reviewAuthor');

    orbitUsers.forEach(user => {
        user.addEventListener('click', function() {
            if (centerUserBox.style.opacity === '0') return;

            const clickedImg = this.querySelector('img');
            
            centerUserBox.style.opacity = '0';
            card.classList.add('is--switching');

            setTimeout(() => {
                const oldSrc = centerImg.src;
                const oldName = cardAuthor.innerText;
                const oldReview = cardText.innerText;

                centerImg.src = clickedImg.src;
                cardAuthor.innerText = this.getAttribute('data-name');
                cardText.innerText = this.getAttribute('data-review');

                clickedImg.src = oldSrc;
                this.setAttribute('data-name', oldName);
                this.setAttribute('data-review', oldReview);

                centerUserBox.style.opacity = '1';
                card.classList.remove('is--switching');
            }, 400);
        });
    });
});

function toggleFAQ(header) {
    const item = header.parentElement;
    const container = item.parentElement;
    const body = item.querySelector('.faq-list--body');
    
    container.querySelectorAll('.faq-list--item').forEach(i => {
        if (i !== item) {
            i.classList.remove('is--open');
            const iBody = i.querySelector('.faq-list--body');
            if (iBody) iBody.style.maxHeight = null;
        }
    });

    const isOpen = item.classList.toggle('is--open');
    body.style.maxHeight = isOpen ? body.scrollHeight + 'px' : null;
}

document.querySelectorAll('.footer--link__basic').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (!href || !href.startsWith('#')) return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const trigger = document.getElementById('contactTrigger');
    const dropdown = document.getElementById('contactDropdown');
    const closeBtn = document.getElementById('contactClose');

    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('is--visible');
    });

    closeBtn.addEventListener('click', () => {
        dropdown.classList.remove('is--visible');
    });

    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target) && e.target !== trigger) {
            dropdown.classList.remove('is--visible');
        }
    });
});

const langBtn = document.getElementById('lang-trigger');

langBtn.addEventListener('click', function(e) {
    if (e.target.closest('.language-dropdown--list__container')) return;
    this.classList.toggle('active__open');
});

document.addEventListener('click', (e) => {
    if (!langBtn.contains(e.target)) {
        langBtn.classList.remove('active__open');
    }
});