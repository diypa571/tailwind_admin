/* Apply the saved theme before styles render. Creator: diypa571. */
(() => {
  'use strict';

  const key = 'admin-theme';
  const labels = { light: 'Ljust', 'light-green': 'Ljusgrönt', dark: 'Mörkt', system: 'System' };
  const choices = new Set(Object.keys(labels));
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = 'system';
  try {
    const saved = window.localStorage.getItem(key);
    if (choices.has(saved)) preference = saved;
  } catch (_) {
    // Theme controls still work when browser storage is unavailable.
  }

  function apply() {
    const resolved = preference === 'system' ? (system.matches ? 'dark' : 'light') : preference;
    document.documentElement.dataset.theme = resolved;
    document.documentElement.dataset.themePreference = preference;
    document.querySelectorAll('[data-theme-trigger]').forEach((trigger) => {
      trigger.setAttribute('aria-label', `Tema: ${labels[preference]}`);
    });
    document.querySelectorAll('[data-theme-label]').forEach((label) => { label.textContent = labels[preference]; });
    document.querySelectorAll('[data-theme-option]').forEach((option) => {
      option.setAttribute('aria-checked', String(option.dataset.themeOption === preference));
    });
    const symbol = preference === 'system' ? 'fas fa-desktop' : resolved === 'dark' ? 'far fa-moon' : resolved === 'light-green' ? 'fas fa-leaf' : 'far fa-sun';
    document.querySelectorAll('[data-theme-icon]').forEach((element) => { element.className = symbol; });
    let themeColor = document.querySelector('meta[name="theme-color"]');
    if (!themeColor) {
      themeColor = document.createElement('meta');
      themeColor.name = 'theme-color';
      document.head.append(themeColor);
    }
    themeColor.content = resolved === 'dark' ? '#101421' : resolved === 'light-green' ? '#f2faf5' : '#f7f9fe';
  }

  function closePicker(picker, restoreFocus = false) {
    picker.querySelector('[data-theme-menu]').hidden = true;
    const trigger = picker.querySelector('[data-theme-trigger]');
    trigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) trigger.focus();
  }

  function positionMenu(picker) {
    const menu = picker.querySelector('[data-theme-menu]');
    menu.style.setProperty('--theme-menu-offset', '0px');
    const bounds = menu.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const offset = Math.max(0, 16 - bounds.left) - Math.max(0, bounds.right - width + 16);
    menu.style.setProperty('--theme-menu-offset', `${offset}px`);
  }

  function openPicker(picker, edge, focusOption = true) {
    document.querySelectorAll('.theme-picker').forEach((other) => {
      if (other !== picker) closePicker(other);
    });
    picker.querySelector('[data-theme-menu]').hidden = false;
    picker.querySelector('[data-theme-trigger]').setAttribute('aria-expanded', 'true');
    positionMenu(picker);
    const options = [...picker.querySelectorAll('[data-theme-option]')];
    const option = edge === 'first' ? options[0] : edge === 'last' ? options[options.length - 1] : options.find((item) => item.dataset.themeOption === preference);
    if (option && focusOption) option.focus();
  }

  apply();
  document.addEventListener('DOMContentLoaded', apply);
  document.addEventListener('pointerdown', (event) => {
    const picker = event.target.closest('.theme-picker');
    if (picker) picker.dataset.pointer = 'true';
  });
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-theme-trigger]');
    if (trigger) {
      const picker = trigger.closest('.theme-picker');
      if (trigger.getAttribute('aria-expanded') === 'true') closePicker(picker);
      // Pointer clicks keep focus on the trigger; keyboard opening focuses the option.
      else openPicker(picker, undefined, event.detail === 0);
      return;
    }
    const option = event.target.closest('[data-theme-option]');
    if (option && choices.has(option.dataset.themeOption)) {
      preference = option.dataset.themeOption;
      try { window.localStorage.setItem(key, preference); } catch (_) { /* Keep the current selection in memory. */ }
      apply();
      closePicker(option.closest('.theme-picker'), true);
      return;
    }
    document.querySelectorAll('.theme-picker').forEach((picker) => {
      if (!picker.contains(event.target)) closePicker(picker);
    });
  });

  document.addEventListener('keydown', (event) => {
    document.querySelectorAll('.theme-picker[data-pointer]').forEach((picker) => { delete picker.dataset.pointer; });
    const picker = event.target.closest('.theme-picker');
    if (!picker) return;
    const trigger = picker.querySelector('[data-theme-trigger]');
    const menu = picker.querySelector('[data-theme-menu]');
    if (event.target === trigger && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      openPicker(picker, event.key === 'ArrowDown' ? 'first' : 'last');
      return;
    }
    if (menu.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closePicker(picker, true);
      return;
    }
    if (event.key === 'Tab') {
      // Let the browser continue from the trigger to the next/previous control.
      closePicker(picker, true);
      return;
    }
    const options = [...menu.querySelectorAll('[data-theme-option]')];
    const index = options.indexOf(event.target);
    let next;
    if (event.key === 'ArrowDown') next = (index + 1) % options.length;
    else if (event.key === 'ArrowUp') next = (index - 1 + options.length) % options.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = options.length - 1;
    else if (event.key.length === 1 && /[a-zåäö]/i.test(event.key)) {
      // Repeated initials cycle between matching choices, such as Ljust and Ljusgrönt.
      const start = index < 0 ? 0 : index + 1;
      for (let offset = 0; offset < options.length; offset += 1) {
        const candidate = (start + offset) % options.length;
        if (labels[options[candidate].dataset.themeOption].toLocaleLowerCase('sv-SE').startsWith(event.key.toLocaleLowerCase('sv-SE'))) {
          next = candidate;
          break;
        }
      }
    }
    if (next !== undefined && next >= 0) {
      event.preventDefault();
      options[next].focus();
    }
  });

  document.addEventListener('focusin', (event) => {
    document.querySelectorAll('.theme-picker').forEach((picker) => {
      if (!picker.contains(event.target)) closePicker(picker);
    });
  });
  window.addEventListener('resize', () => {
    document.querySelectorAll('.theme-picker').forEach((picker) => {
      if (!picker.querySelector('[data-theme-menu]').hidden) positionMenu(picker);
    });
  });
  system.addEventListener('change', () => {
    if (preference === 'system') apply();
  });
  window.addEventListener('storage', (event) => {
    if (event.key !== key && event.key !== null) return;
    preference = choices.has(event.newValue) ? event.newValue : 'system';
    apply();
  });
})();
