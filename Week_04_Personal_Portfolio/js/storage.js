const THEME_KEY = 'portfolio-theme';
const FILTER_KEY = 'portfolio-project-filter';

function read(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    /* storage unavailable (private mode, blocked): the choice just isn't remembered */
  }
}

export function getSavedTheme() {
  return read(THEME_KEY);
}

export function saveTheme(theme) {
  write(THEME_KEY, theme);
}

export function getSavedFilter() {
  return read(FILTER_KEY);
}

export function saveFilter(filter) {
  write(FILTER_KEY, filter);
}
