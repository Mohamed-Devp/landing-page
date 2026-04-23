const sidemenu = document.querySelector('.nav-container');
const navLinks = document.querySelectorAll('.nav-container a');

const openBtn = document.querySelector('.open-btn');
const closeBtn = document.querySelector('.close-btn');

function toggleSidemenu() {
    sidemenu.classList.toggle('is-opened');
}

navLinks.forEach(navLink => navLink.addEventListener('click', toggleSidemenu));

openBtn.addEventListener('click', toggleSidemenu);
closeBtn.addEventListener('click', toggleSidemenu);