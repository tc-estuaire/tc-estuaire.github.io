function toggleDropdown(id) {
    // RECUPERATION DES LISTES DEROULANTES
    const allDropdowns = document.querySelectorAll('.dropdown-content');
    const target = document.getElementById(id);

    // BOUCLE CHAQUE LISTE
    allDropdowns.forEach(dropdown => {
        // SI CLIC SUR LIGNE CHANGER L'ETAT DE LA LIGNE
        if (dropdown === target) {
            dropdown.classList.toggle('show');
        } 
        // SINON ON ASSURE QU'ELLE SOIT FERMEE
        else {
            dropdown.classList.remove('show');
        }
    });
}

// GESTION DU MENU MOBILE & DE LA FRISE HORIZONTALE
document.addEventListener('DOMContentLoaded', () => {
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');
    const dropdownButtons = document.querySelectorAll('.nav-dropbtn');

    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            burgerBtn.classList.toggle('open', isOpen);
            burgerBtn.setAttribute('aria-expanded', isOpen);
        });
    }

    // Ouvrir/fermer les sous-menus mobile
    dropdownButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const parentDropdown = btn.closest('.nav-dropdown');
                if (parentDropdown) {
                    parentDropdown.classList.toggle('open');
                }
            }
        });
    });

    // Défilement horizontal de la frise chronologique (stran-date.html)
    const wrapper = document.getElementById('timelineWrapper');
    const btnLeft = document.getElementById('scrollLeft');
    const btnRight = document.getElementById('scrollRight');

    if (wrapper && btnLeft && btnRight) {
        btnLeft.addEventListener('click', () => {
            wrapper.scrollBy({ left: -500, behavior: 'smooth' });
        });

        btnRight.addEventListener('click', () => {
            wrapper.scrollBy({ left: 500, behavior: 'smooth' });
        });

        // Cliquer-glisser à la souris sur ordinateur
        let isDown = false;
        let startX;
        let scrollLeft;

        wrapper.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - wrapper.offsetLeft;
            scrollLeft = wrapper.scrollLeft;
        });

        wrapper.addEventListener('mouseleave', () => { isDown = false; });
        wrapper.addEventListener('mouseup', () => { isDown = false; });

        wrapper.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - wrapper.offsetLeft;
            const walk = (x - startX) * 1.5;
            wrapper.scrollLeft = scrollLeft - walk;
        });
    }
});