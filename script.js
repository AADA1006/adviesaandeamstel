/*
 * JavaScript for Advies aan de Amstel.
 *
 * This script handles the mobile navigation menu. When the menu icon is
 * clicked on small screens, it toggles the visibility of the navigation
 * items. Keeping this in a separate file makes it easier to maintain
 * and extend the site’s interactive features.
 */

document.addEventListener('DOMContentLoaded', () => {
  const menuIcon = document.querySelector('.mobile-menu-icon');
  const nav = document.querySelector('nav');
  if (menuIcon) {
    menuIcon.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }
});