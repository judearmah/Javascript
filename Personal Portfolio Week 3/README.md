# portfolio

Personal portfolio, Part 3 of 4: plain HTML5, styled with Tailwind CSS (Play CDN), made interactive with vanilla JavaScript.
Pages: `index.html`, `about.html`, `projects.html`. One shared script, `js/main.js`, is linked with `defer` on every page.

## Features

- **Mobile menu:** the Menu button (small screens only) opens and closes the nav. It is a real `button` with `aria-expanded`, so Enter and Space work, and Escape closes the menu and returns focus to the button.
- **Light/dark theme:** the theme button toggles a `dark` class on `<html>`. The choice is saved in `localStorage` and defaults to the system preference.
- **Project filters:** the buttons on the Projects page show or hide cards by category (All, Websites, Hackathon) by toggling the `hidden` class. A live status line reports how many projects are showing.
- **Contact form validation:** required fields, a valid email, a minimum message length and an optional phone pattern. Each field has its own error message beside it, with `aria-invalid` and `aria-describedby`, and the first invalid field gets focus on submit.
- **Back-to-top button:** appears after scrolling 300px and returns to the top of the page.

## How it is organised

`js/main.js` is split into small named functions grouped by feature, with one `init()` at the bottom. JavaScript only toggles classes and attributes: no inline `onclick` handlers and no styles set from JS.

Screenshots from Week 2 are in `screenshots/`.
