/* Shared navigation and component interactions. Creator: diypa571. */
(() => {
  'use strict';

  const page = document.body.dataset.page || 'index';
  const icon = (name) => `<i class="${name}" aria-hidden="true"></i>`;
  const themePicker = `<div class="theme-picker">
    <button class="secondary-button theme-trigger" id="dashboard-theme" type="button" data-theme-trigger aria-label="Tema: System" aria-haspopup="menu" aria-expanded="false" aria-controls="dashboard-theme-menu">
      <i class="fas fa-desktop" data-theme-icon aria-hidden="true"></i><span data-theme-label>System</span>${icon('fas fa-chevron-down theme-chevron')}
    </button>
    <div class="user-dropdown theme-menu" id="dashboard-theme-menu" data-theme-menu role="menu" aria-label="Tema" hidden>
      <p class="theme-menu-label" aria-hidden="true">Utseende</p>
      ${[['light', 'Ljust', 'far fa-sun'], ['light-green', 'Ljusgrönt', 'fas fa-leaf'], ['dark', 'Mörkt', 'far fa-moon'], ['system', 'System', 'fas fa-desktop']].map(([value, label, symbol]) => `<button class="theme-option" type="button" role="menuitemradio" aria-checked="${value === 'system'}" data-theme-option="${value}" tabindex="-1">${icon(symbol)}<span>${label}</span>${icon('fas fa-check theme-option-check')}</button>`).join('')}
    </div>
  </div>`;
  const authHeader = document.querySelector('.auth-header');
  if (authHeader) {
    const actions = document.createElement('div');
    actions.className = 'auth-actions';
    actions.innerHTML = themePicker;
    const backLink = authHeader.querySelector('.text-link');
    if (backLink) actions.append(backLink);
    authHeader.append(actions);
  }
  const navItems = [
    ['index', 'Översikt', 'fas fa-th-large'],
    ['calender', 'Kalender', 'far fa-calendar-alt'],
    ['tables', 'Tabeller', 'fas fa-table'],
    ['form', 'Formulär', 'far fa-edit'],
    ['gallery', 'Galleri', 'far fa-image'],
  ];
  const componentItems = [
    ['buttons', 'Knappar', 'far fa-circle'],
    ['accordion', 'Accordion', 'fas fa-bars'],
    ['components', 'Fler komponenter', 'fas fa-shapes'],
    ['grid', 'Rutnät', 'fas fa-th'],
    ['blank', 'Tom sida', 'far fa-file'],
    ['simple', 'Enkel sida', 'far fa-window-maximize'],
  ];
  const navLink = ([file, label, symbol]) => `<a href="${file}.html"${file === page ? ' class="nav-current" aria-current="page"' : ''}>${icon(symbol)} ${label}</a>`;
  const sidebar = document.querySelector('[data-sidebar]');
  if (sidebar) {
    sidebar.innerHTML = `
      <nav class="globalNav" id="globalNavEl" aria-label="Arbetsyta">
        <a class="brand" href="index.html" aria-label="Livi, till översikten"><span class="brand-mark">${icon('fas fa-layer-group')}</span><span>Livi<span class="brand-dot">.</span><small>ARBETSYTA</small></span></a>
        <button class="mobile-toggle" id="barLink" type="button" aria-label="Öppna menyn" aria-expanded="false" aria-controls="navigation-items">${icon('fas fa-bars')}</button>
        <div class="mobile-nav-items" id="navigation-items">
          <span class="nav-label">MENY</span>${navItems.map(navLink).join('')}
          <span class="nav-label">KOMPONENTER</span>${componentItems.map(navLink).join('')}
          <details class="nav-submenu"${page === '404' ? ' open' : ''}><summary>${icon('far fa-window-restore')} Övriga vyer ${icon('fas fa-chevron-down')}</summary>${navLink(['login', 'Inloggning', 'far fa-user'])}${navLink(['404', '404-sida', 'far fa-compass'])}</details>
          <div class="sidebar-footer">${themePicker}<span class="sidebar-version">Version 1.0.0</span></div>
        </div>
      </nav>`;
    const toggle = document.getElementById('barLink');
    const nav = document.getElementById('globalNavEl');
    const closeNavigation = () => {
      nav.classList.remove('responsive');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Öppna menyn');
      toggle.innerHTML = icon('fas fa-bars');
    };
    toggle.addEventListener('click', () => {
      const expanded = nav.classList.toggle('responsive');
      toggle.setAttribute('aria-expanded', String(expanded));
      toggle.setAttribute('aria-label', expanded ? 'Stäng menyn' : 'Öppna menyn');
      toggle.innerHTML = icon(expanded ? 'fas fa-times' : 'fas fa-bars');
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('responsive')) {
        closeNavigation();
        toggle.focus();
      }
    });
    window.matchMedia('(min-width: 701px)').addEventListener('change', closeNavigation);
  }

  const topbar = document.querySelector('[data-topbar]');
  if (topbar) {
    topbar.innerHTML = `<div class="breadcrumb"><a href="index.html">Arbetsyta</a> <span aria-hidden="true">/</span> <strong>${topbar.dataset.title}</strong></div>
      <div class="top-actions"><details class="user-menu"><summary aria-label="Öppna användarmenyn"><span class="avatar" aria-hidden="true">AA</span><span class="user-name">Admin<small>Administratör</small></span>${icon('fas fa-chevron-down chevron')}</summary><div class="user-dropdown"><a href="index.html">${icon('fas fa-th-large')} Översikt</a><a href="login.html">${icon('far fa-user')} Inloggning</a></div></details></div>`;
    const userMenu = topbar.querySelector('.user-menu');
    document.addEventListener('click', (event) => {
      if (!userMenu.contains(event.target)) userMenu.open = false;
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && userMenu.open) {
        userMenu.open = false;
        userMenu.querySelector('summary').focus();
      }
    });
  }
  document.querySelectorAll('[data-footer]').forEach((footer) => {
    footer.innerHTML = '<span>© Livi · Din arbetsyta</span><span>Skapad av <strong>diypa571</strong></span>';
  });

  const toast = document.querySelector('.toast');
  let toastTimer;
  function notify(message, kind = "") {
    if (!toast) return;
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.dataset.kind = kind;
    toast.hidden = false;
    toastTimer = setTimeout(() => { toast.hidden = true; }, 4500);
  }
  document.querySelectorAll('[data-demo]').forEach((button) => {
    button.addEventListener('click', () => notify(`Knappdemo: ${button.dataset.demo}.`));
  });
  document.querySelectorAll('.segmented-control').forEach((group) => {
    group.querySelectorAll('button').forEach((button) => button.addEventListener('click', () => {
      group.querySelectorAll('button').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    }));
  });

  // Validation and password controls are identical across forms and dialogs.
  document.querySelectorAll('[data-password]').forEach((button) => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.password);
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      button.setAttribute('aria-pressed', String(show));
      button.setAttribute('aria-label', show ? 'Dölj lösenord' : 'Visa lösenord');
      button.innerHTML = icon(show ? 'far fa-eye-slash' : 'far fa-eye');
    });
  });

  function validateField(input) {
    const error = document.getElementById(`${input.id}-error`);
    if (!error) return true;
    let message = '';
    if (input.required && !input.value.trim()) message = 'Fyll i det här fältet.';
    else if (input.minLength > 0 && input.value.length < input.minLength) message = `Använd minst ${input.minLength} tecken.`;
    else if (!input.validity.valid) message = input.type === 'date' ? 'Välj ett giltigt datum.' : 'Kontrollera uppgiften i det här fältet.';
    error.textContent = message;
    error.hidden = !message;
    input.setAttribute('aria-invalid', String(Boolean(message)));
    return !message;
  }
  function validateForm(form) {
    form.dataset.attempted = 'true';
    const fields = [...form.querySelectorAll('input,select,textarea')];
    const invalid = fields.filter((field) => !validateField(field));
    if (invalid.length) invalid[0].focus();
    return invalid.length === 0;
  }
  document.querySelectorAll('form[novalidate]').forEach((form) => {
    form.addEventListener('input', (event) => {
      form.querySelectorAll('.inline-feedback').forEach((feedback) => { feedback.hidden = true; });
      if (form.dataset.attempted) validateField(event.target);
    });
    form.addEventListener('reset', () => {
      delete form.dataset.attempted;
      form.querySelectorAll('[aria-invalid]').forEach((input) => input.removeAttribute('aria-invalid'));
      form.querySelectorAll('.field-error,.inline-feedback').forEach((element) => { element.hidden = true; });
      form.querySelectorAll('[data-password]').forEach((button) => {
        document.getElementById(button.dataset.password).type = 'password';
        button.setAttribute('aria-pressed', 'false');
        button.setAttribute('aria-label', 'Visa lösenord');
        button.innerHTML = icon('far fa-eye');
      });
    });
  });
  const exampleForm = document.getElementById('example-form');
  if (exampleForm) exampleForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateForm(exampleForm)) return;
    const feedback = document.getElementById('form-feedback');
    feedback.textContent = 'Alla obligatoriska uppgifter är ifyllda. Inga uppgifter har skickats eller sparats.';
    feedback.hidden = false;
  });
  const authTabs = [...document.querySelectorAll('.auth-tabs [role="tab"]')];
  function selectAuthTab(tab) {
    authTabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
    });
  }
  authTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectAuthTab(tab));
    tab.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % authTabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + authTabs.length) % authTabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = authTabs.length - 1;
      else return;
      event.preventDefault();
      selectAuthTab(authTabs[next]);
      authTabs[next].focus();
    });
  });
  const magicForm = document.getElementById('magic-form');
  if (magicForm) magicForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateForm(magicForm)) return;
    const feedback = document.getElementById('magic-feedback');
    feedback.textContent = 'Det här är en exempelvy. Ingen inloggningslänk har skickats.';
    feedback.hidden = false;
  });

  const loginForm = document.getElementById('login-form');
  if (loginForm) loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateForm(loginForm)) return;
    const feedback = document.getElementById('login-feedback');
    feedback.textContent = 'Det här är en exempelvy. Ingen inloggning har gjorts och inga uppgifter har skickats.';
    feedback.hidden = false;
  });

  // Every modal uses the native dialog for Escape, focus trapping and focus restoration.
  document.querySelectorAll('[data-close-dialog]').forEach((button) => {
    button.addEventListener('click', () => button.closest('dialog').close());
  });
  document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      const bounds = dialog.getBoundingClientRect();
      if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
    });
  });

  const tableSearch = document.getElementById('table-search');
  if (tableSearch) {
    const tableBody = document.getElementById('table-body');
    const tableRows = [...tableBody.rows];
    const filterPanel = document.getElementById('table-column-filters');
    const filterToggle = document.getElementById('table-filter-toggle');
    const filterReset = document.getElementById('reset-table-filters');
    const filterCount = document.getElementById('table-filter-count');
    const objectFilter = document.getElementById('filter-object');
    const priceMin = document.getElementById('filter-price-min');
    const priceMax = document.getElementById('filter-price-max');
    const dateFrom = document.getElementById('filter-date-from');
    const dateTo = document.getElementById('filter-date-to');
    const filterInputs = [...filterPanel.querySelectorAll('[data-column-filter]')];
    priceMin.setAttribute('aria-describedby', 'filter-price-error');
    priceMax.setAttribute('aria-describedby', 'filter-price-error');
    dateFrom.setAttribute('aria-describedby', 'filter-date-error');
    dateTo.setAttribute('aria-describedby', 'filter-date-error');

    function filterRows() {
      const query = tableSearch.value.trim().toLocaleLowerCase('sv-SE');
      const objectQuery = objectFilter.value.trim().toLocaleLowerCase('sv-SE');
      const selectedStatus = filterPanel.querySelector('[name="filter-status"]:checked').value;
      const minimum = Number.isFinite(priceMin.valueAsNumber) ? priceMin.valueAsNumber : -Infinity;
      const maximum = Number.isFinite(priceMax.valueAsNumber) ? priceMax.valueAsNumber : Infinity;
      const invalidPrice = minimum > maximum || priceMin.valueAsNumber < 0 || priceMax.valueAsNumber < 0 || priceMin.validity.badInput || priceMax.validity.badInput;
      const invalidDate = Boolean(dateFrom.value && dateTo.value && dateFrom.value > dateTo.value);
      const priceError = document.getElementById('filter-price-error');
      priceError.hidden = !invalidPrice;
      priceError.textContent = minimum > maximum ? 'Minpriset får inte vara högre än maxpriset.' : 'Ange giltiga priser som är noll eller högre.';
      document.getElementById('filter-date-error').hidden = !invalidDate;
      [priceMin, priceMax].forEach((input) => input.setAttribute('aria-invalid', String(invalidPrice)));
      [dateFrom, dateTo].forEach((input) => input.setAttribute('aria-invalid', String(invalidDate)));
      const activeColumns = Number(Boolean(objectQuery)) + Number(Boolean(priceMin.value || priceMax.value || priceMin.validity.badInput || priceMax.validity.badInput)) + Number(Boolean(dateFrom.value || dateTo.value)) + Number(Boolean(selectedStatus));
      filterCount.textContent = String(activeColumns);
      filterCount.hidden = activeColumns === 0;
      filterReset.hidden = activeColumns === 0;
      let count = 0;
      tableRows.forEach((row) => {
        const price = Number(row.cells[1].dataset.sortValue);
        const date = row.cells[2].querySelector('time').dateTime;
        row.hidden = invalidPrice || invalidDate ||
          !row.textContent.toLocaleLowerCase('sv-SE').includes(query) ||
          !row.cells[0].textContent.toLocaleLowerCase('sv-SE').includes(objectQuery) ||
          price < minimum || price > maximum ||
          Boolean(dateFrom.value && date < dateFrom.value) || Boolean(dateTo.value && date > dateTo.value) ||
          Boolean(selectedStatus && row.cells[3].textContent.trim() !== selectedStatus);
        if (!row.hidden) count++;
      });
      document.getElementById('table-result-count').textContent = `${count} av ${tableRows.length} objekt`;
      document.getElementById('table-empty').hidden = count > 0;
    }
    tableSearch.addEventListener('input', filterRows);
    filterPanel.addEventListener('input', filterRows);
    filterToggle.addEventListener('click', () => {
      filterPanel.hidden = !filterPanel.hidden;
      filterToggle.setAttribute('aria-expanded', String(!filterPanel.hidden));
    });
    filterPanel.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        filterPanel.hidden = true;
        filterToggle.setAttribute('aria-expanded', 'false');
        filterToggle.focus();
      }
    });
    function resetColumnFilters() {
      filterInputs.forEach((input) => {
        if (input.type === 'radio') input.checked = input.value === '';
        else input.value = '';
      });
      filterRows();
    }
    filterReset.addEventListener('click', () => {
      resetColumnFilters();
      filterToggle.focus();
    });
    document.getElementById('clear-search').addEventListener('click', () => {
      tableSearch.value = '';
      resetColumnFilters();
      tableSearch.focus();
    });
  }

  // Sorting is scoped to each table and works independently of search controls.
  document.querySelectorAll('table[data-sortable]').forEach((table) => {
    const body = table.tBodies[0];
    if (!body) return;
    const rows = [...body.rows];
    const originalOrder = new Map(rows.map((row, index) => [row, index]));
    const buttons = [...table.querySelectorAll('thead [data-sort]')];
    const collator = new Intl.Collator('sv-SE', { numeric: true, sensitivity: 'base' });
    const status = document.createElement('p');
    status.className = 'sr-only';
    status.setAttribute('role', 'status');
    table.after(status);

    function sortValue(row, column, type) {
      const cell = row.cells[column];
      if (!cell) return null;
      const raw = cell.dataset.sortValue ?? (type === 'date' ? cell.querySelector('time')?.dateTime : undefined) ?? cell.textContent.trim();
      if (!raw.trim()) return null;
      if (type === 'number') return Number.isFinite(Number(raw)) ? Number(raw) : null;
      if (type === 'date') return Number.isFinite(Date.parse(raw)) ? Date.parse(raw) : null;
      return raw;
    }

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const header = button.closest('th');
        const ascending = header.getAttribute('aria-sort') !== 'ascending';
        const column = header.cellIndex;
        const type = button.dataset.sortType || 'text';
        const values = new Map(rows.map((row) => [row, sortValue(row, column, type)]));
        const ordered = [...rows].sort((a, b) => {
          const first = values.get(a);
          const second = values.get(b);
          // Keep missing values at the end in either direction and ties stable.
          if (first === null || second === null) return first === second ? originalOrder.get(a) - originalOrder.get(b) : first === null ? 1 : -1;
          const comparison = type === 'text' ? collator.compare(first, second) : first - second;
          return comparison * (ascending ? 1 : -1) || originalOrder.get(a) - originalOrder.get(b);
        });
        body.append(...ordered);
        buttons.forEach((other) => {
          const active = other === button;
          const label = other.dataset.sortLabel || other.textContent.trim();
          other.closest('th').removeAttribute('aria-sort');
          if (active) other.closest('th').setAttribute('aria-sort', ascending ? 'ascending' : 'descending');
          other.querySelector('[data-sort-indicator]').textContent = active ? (ascending ? '↑' : '↓') : '↕';
          other.setAttribute('aria-label', `Sortera efter ${label.toLocaleLowerCase('sv-SE')}, ${active && ascending ? 'fallande' : 'stigande'}`);
        });
        status.textContent = `Sorterat efter ${button.dataset.sortLabel}, ${ascending ? 'stigande' : 'fallande'}.`;
      });
    });
  });

  // Interactive examples on the component page.
  document.querySelectorAll('[data-dismiss-alert]').forEach((button) => {
    button.addEventListener('click', () => { button.parentElement.hidden = true; });
  });
  document.querySelector('[data-reset-alerts]')?.addEventListener('click', () => {
    document.querySelectorAll('[data-alerts] .example-alert').forEach((alert) => { alert.hidden = false; });
  });
  document.querySelectorAll('[data-example-tabs]').forEach((group) => {
    const tabs = [...group.querySelectorAll('[role="tab"]')];
    const select = (tab) => tabs.forEach((item) => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    });
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (event) => {
        let next;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        select(tabs[next]);
        tabs[next].focus();
      });
    });
  });
  const exampleDialog = document.getElementById('example-dialog');
  document.querySelector('[data-open-example-dialog]')?.addEventListener('click', () => exampleDialog.showModal());
  document.querySelector('[data-confirm-example]')?.addEventListener('click', () => {
    exampleDialog.close();
    notify('Åtgärden har bekräftats i exemplet.');
  });
  const exampleDropdown = document.querySelector('.example-dropdown');
  if (exampleDropdown) {
    exampleDropdown.querySelectorAll('[data-example-action]').forEach((button) => button.addEventListener('click', () => {
      document.querySelector('[data-action-status]').textContent = `${button.dataset.exampleAction} valdes i exemplet.`;
      exampleDropdown.open = false;
      exampleDropdown.querySelector('summary').focus();
    }));
    document.addEventListener('click', (event) => { if (!exampleDropdown.contains(event.target)) exampleDropdown.open = false; });
    exampleDropdown.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && exampleDropdown.open) {
        exampleDropdown.open = false;
        exampleDropdown.querySelector('summary').focus();
      }
    });
  }
  const pagination = document.querySelector('.pagination');
  if (pagination) {
    let currentPage = 1;
    const updatePage = (page) => {
      currentPage = page;
      pagination.querySelectorAll('[data-page-number]').forEach((button) => {
        if (Number(button.dataset.pageNumber) === page) button.setAttribute('aria-current', 'page');
        else button.removeAttribute('aria-current');
      });
      pagination.querySelector('[data-page-previous]').disabled = page === 1;
      pagination.querySelector('[data-page-next]').disabled = page === 3;
      document.querySelector('[data-page-result]').textContent = `Visar sida ${page} av 3`;
    };
    pagination.querySelectorAll('[data-page-number]').forEach((button) => button.addEventListener('click', () => updatePage(Number(button.dataset.pageNumber))));
    pagination.querySelector('[data-page-previous]').addEventListener('click', () => updatePage(currentPage - 1));
    pagination.querySelector('[data-page-next]').addEventListener('click', () => updatePage(currentPage + 1));
  }

  const toastMessages = { success: 'Klart! Ändringarna har sparats.', error: 'Något gick fel. Försök igen.', warning: 'Kontrollera uppgifterna innan du fortsätter.', info: 'Det finns ny information att läsa.' };
  document.querySelectorAll('[data-toast-kind]').forEach((button) => button.addEventListener('click', () => notify(toastMessages[button.dataset.toastKind], button.dataset.toastKind)));
  const exampleProgress = document.getElementById('example-progress');
  document.querySelectorAll('[data-progress-change]').forEach((button) => button.addEventListener('click', () => {
    exampleProgress.value = Math.max(0, Math.min(100, exampleProgress.value + Number(button.dataset.progressChange)));
    document.querySelector('[data-progress-label]').textContent = exampleProgress.value;
  }));
  const uploadZone = document.querySelector('[data-upload-zone]');
  if (uploadZone) {
    const input = document.getElementById('example-file');
    const status = uploadZone.querySelector('[data-file-status]');
    const showFile = (file) => { status.textContent = file ? `Vald fil: ${file.name}. Ingen fil har laddats upp.` : 'Ingen fil vald.'; };
    input.addEventListener('change', () => showFile(input.files[0]));
    ['dragenter', 'dragover'].forEach((type) => uploadZone.addEventListener(type, (event) => { event.preventDefault(); uploadZone.classList.add('is-dragging'); }));
    ['dragleave', 'drop'].forEach((type) => uploadZone.addEventListener(type, (event) => { event.preventDefault(); uploadZone.classList.remove('is-dragging'); }));
    uploadZone.addEventListener('drop', (event) => {
      if (event.dataTransfer.files.length) {
        input.files = event.dataTransfer.files;
        showFile(input.files[0]);
      }
    });
  }
  const drawer = document.getElementById('example-drawer');
  document.querySelector('[data-open-drawer]')?.addEventListener('click', () => drawer.showModal());
  const commandDialog = document.getElementById('command-dialog');
  if (commandDialog) {
    const search = document.getElementById('command-search');
    const links = [...commandDialog.querySelectorAll('.command-results a')];
    const filter = () => {
      const query = search.value.trim().toLocaleLowerCase('sv-SE');
      links.forEach((link) => { link.hidden = !link.textContent.toLocaleLowerCase('sv-SE').includes(query); });
      commandDialog.querySelector('[data-command-empty]').hidden = links.some((link) => !link.hidden);
    };
    const open = () => { if (!commandDialog.open) { search.value = ''; filter(); commandDialog.showModal(); search.focus(); } };
    search.addEventListener('input', filter);
    document.querySelector('[data-open-command]').addEventListener('click', open);
    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !document.querySelector('dialog[open]')) { event.preventDefault(); open(); }
    });
  }

  const multiChoices = [...document.querySelectorAll('[data-multi-choice]')];
  const multiChips = document.querySelector('[data-multi-chips]');
  function renderChoices() {
    multiChips.replaceChildren();
    multiChoices.filter((item) => item.checked).forEach((item) => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'filter-chip';
      button.textContent = `${item.value} ×`; button.setAttribute('aria-label', `Ta bort ${item.value}`);
      button.addEventListener('click', () => { item.checked = false; renderChoices(); item.focus(); });
      multiChips.append(button);
    });
  }
  multiChoices.forEach((item) => item.addEventListener('change', renderChoices));
  const tagForm = document.querySelector('[data-tag-form]');
  if (tagForm) {
    const input = document.getElementById('tag-input');
    const list = document.querySelector('[data-tag-list]');
    const status = document.querySelector('[data-tag-status]');
    tagForm.addEventListener('submit', (event) => {
      event.preventDefault(); const value = input.value.trim();
      if (!value) return;
      if ([...list.children].some((item) => item.dataset.value.toLocaleLowerCase('sv-SE') === value.toLocaleLowerCase('sv-SE'))) { status.textContent = 'Etiketten finns redan.'; return; }
      const button = document.createElement('button'); button.type = 'button'; button.className = 'filter-chip'; button.dataset.value = value;
      button.textContent = `${value} ×`; button.setAttribute('aria-label', `Ta bort etiketten ${value}`);
      button.addEventListener('click', () => { button.remove(); status.textContent = `${value} har tagits bort.`; input.focus(); });
      list.append(button); input.value = ''; status.textContent = `${value} har lagts till.`; input.focus();
    });
  }
  const range = document.getElementById('example-range');
  if (range) range.addEventListener('input', () => { document.getElementById('range-output').value = range.value; });
  const rangeMin = document.getElementById('range-min');
  const rangeMax = document.getElementById('range-max');
  if (rangeMin && rangeMax) {
    const validateRange = () => {
      const invalid = !rangeMin.value || !rangeMax.value || !rangeMin.validity.valid || !rangeMax.validity.valid || rangeMin.valueAsNumber > rangeMax.valueAsNumber;
      document.getElementById('range-error').hidden = !invalid;
      [rangeMin, rangeMax].forEach((input) => { input.setAttribute('aria-invalid', String(invalid)); input.setAttribute('aria-describedby', 'range-error'); });
    };
    [rangeMin, rangeMax].forEach((input) => input.addEventListener('input', validateRange));
  }
  document.querySelector('[data-copy-example]')?.addEventListener('click', async () => {
    const status = document.querySelector('[data-copy-status]');
    try { await navigator.clipboard.writeText(document.getElementById('copy-value').textContent); status.textContent = 'Texten har kopierats.'; }
    catch (_) { status.textContent = 'Kunde inte kopiera. Markera och kopiera texten manuellt.'; }
  });
  const inlineForm = document.querySelector('[data-inline-form]');
  if (inlineForm) {
    const display = document.querySelector('[data-inline-display]'); const value = document.querySelector('[data-inline-value]'); const input = document.getElementById('inline-name');
    const close = () => { inlineForm.hidden = true; display.hidden = false; document.querySelector('[data-inline-edit]').focus(); };
    document.querySelector('[data-inline-edit]').addEventListener('click', () => { input.value = value.textContent; display.hidden = true; inlineForm.hidden = false; input.focus(); });
    document.querySelector('[data-inline-cancel]').addEventListener('click', close);
    inlineForm.addEventListener('submit', (event) => { event.preventDefault(); if (!input.value.trim()) { input.focus(); return; } value.textContent = input.value.trim(); close(); });
    inlineForm.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
  }
  const sortableList = document.querySelector('[data-sortable-list]');
  if (sortableList) {
    const refresh = () => [...sortableList.children].forEach((item, index, items) => { item.querySelector('[data-move="up"]').disabled = index === 0; item.querySelector('[data-move="down"]').disabled = index === items.length - 1; });
    sortableList.addEventListener('click', (event) => {
      const button = event.target.closest('[data-move]'); if (!button) return;
      const item = button.closest('li'); const other = button.dataset.move === 'up' ? item.previousElementSibling : item.nextElementSibling;
      if (!other) return;
      if (button.dataset.move === 'up') sortableList.insertBefore(item, other); else sortableList.insertBefore(other, item);
      refresh(); const position = [...sortableList.children].indexOf(item) + 1;
      document.querySelector('[data-sort-status]').textContent = `${item.querySelector('span').textContent} är nu på plats ${position} av ${sortableList.children.length}.`;
      const focus = item.querySelector(`[data-move="${button.dataset.move}"]`); (focus.disabled ? item.querySelector(`[data-move="${button.dataset.move === 'up' ? 'down' : 'up'}"]`) : focus).focus();
    }); refresh();
  }
  const filterChips = document.querySelector('[data-filter-chips]');
  if (filterChips) {
    const chips = [...filterChips.children]; const status = document.querySelector('[data-filter-status]');
    chips.forEach((chip) => chip.addEventListener('click', () => { chip.hidden = true; status.textContent = `${chip.textContent.replace('×', '').trim()} har tagits bort.`; document.querySelector('[data-reset-chips]').focus(); }));
    document.querySelector('[data-reset-chips]').addEventListener('click', () => { chips.forEach((chip) => { chip.hidden = false; }); status.textContent = 'Alla filter visas igen.'; });
  }
  const colorInput = document.getElementById('example-color');
  if (colorInput) {
    const updateColor = () => { document.getElementById('color-output').value = colorInput.value; document.querySelector('[data-color-preview]').style.borderLeftColor = colorInput.value; };
    colorInput.addEventListener('input', updateColor); updateColor();
  }

  const galleryDialog = document.getElementById('gallery-dialog');
  if (galleryDialog) {
    const cards = [...document.querySelectorAll('[data-gallery-index]')];
    let current = 0;
    function displayImage(index) {
      current = (index + cards.length) % cards.length;
      const original = cards[current].querySelector('img');
      const preview = document.getElementById('gallery-preview');
      preview.src = original.src;
      preview.alt = original.alt;
      document.getElementById('gallery-title').textContent = `Bild ${current + 1}`;
      document.getElementById('gallery-counter').textContent = `${current + 1} av ${cards.length}`;
    }
    cards.forEach((card, index) => card.addEventListener('click', () => {
      displayImage(index);
      galleryDialog.showModal();
    }));
    document.getElementById('gallery-previous').addEventListener('click', () => displayImage(current - 1));
    document.getElementById('gallery-next').addEventListener('click', () => displayImage(current + 1));
    galleryDialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        displayImage(current + (event.key === 'ArrowLeft' ? -1 : 1));
      }
    });
  }

  const calendarDays = document.getElementById('calendar-days');
  if (calendarDays) {
    const todayISO = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Stockholm', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    const fromISO = (value) => {
      const [year, month, day] = value.split('-').map(Number);
      return new Date(year, month - 1, day, 12);
    };
    const toISO = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    const today = fromISO(todayISO);
    let shownMonth = new Date(today.getFullYear(), today.getMonth(), 1, 12);
    const events = [];
    const dialog = document.getElementById('event-dialog');
    const form = document.getElementById('event-form');
    const monthFormat = new Intl.DateTimeFormat('sv-SE', { month: 'long', year: 'numeric' });
    const fullDateFormat = new Intl.DateTimeFormat('sv-SE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    function openEvent(date) {
      form.reset();
      document.getElementById('event-date').value = date;
      dialog.showModal();
      document.getElementById('event-title').focus();
    }
    function renderCalendar() {
      document.getElementById('calendar-heading').textContent = monthFormat.format(shownMonth);
      calendarDays.replaceChildren();
      const year = shownMonth.getFullYear();
      const month = shownMonth.getMonth();
      const offset = (shownMonth.getDay() + 6) % 7;
      const total = new Date(year, month + 1, 0).getDate();
      const cells = Math.ceil((offset + total) / 7) * 7;
      for (let cell = 0; cell < cells; cell++) {
        const day = cell - offset + 1;
        if (day < 1 || day > total) {
          const blank = document.createElement('div');
          blank.className = 'calendar-blank';
          blank.setAttribute('aria-hidden', 'true');
          calendarDays.append(blank);
          continue;
        }
        const date = new Date(year, month, day, 12);
        const value = toISO(date);
        const dayEvents = events.filter((item) => item.date === value);
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'calendar-day';
        button.dataset.date = value;
        button.setAttribute('aria-label', `${fullDateFormat.format(date)}${dayEvents.length ? `, ${dayEvents.map((item) => item.title).join(', ')}` : ''}. Lägg till händelse`);
        if (value === todayISO) button.setAttribute('aria-current', 'date');
        const number = document.createElement('span');
        number.className = 'day-number';
        number.textContent = day;
        button.append(number);
        dayEvents.slice(0, 2).forEach((item) => {
          const label = document.createElement('span');
          label.className = `event-label ${item.color}`;
          label.textContent = item.title;
          label.title = item.title;
          button.append(label);
        });
        if (dayEvents.length > 2) {
          const more = document.createElement('span');
          more.className = 'event-label purple';
          more.textContent = `+${dayEvents.length - 2} till`;
          more.title = dayEvents.slice(2).map((item) => item.title).join(', ');
          button.append(more);
        }
        button.addEventListener('click', () => openEvent(value));
        calendarDays.append(button);
      }
    }
    document.getElementById('calendar-previous').addEventListener('click', () => {
      shownMonth = new Date(shownMonth.getFullYear(), shownMonth.getMonth() - 1, 1, 12);
      renderCalendar();
    });
    document.getElementById('calendar-next').addEventListener('click', () => {
      shownMonth = new Date(shownMonth.getFullYear(), shownMonth.getMonth() + 1, 1, 12);
      renderCalendar();
    });
    document.getElementById('calendar-today').addEventListener('click', () => {
      shownMonth = new Date(today.getFullYear(), today.getMonth(), 1, 12);
      renderCalendar();
    });
    document.getElementById('add-event').addEventListener('click', () => openEvent(todayISO));
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validateForm(form)) return;
      const date = document.getElementById('event-date').value;
      const title = document.getElementById('event-title').value.trim();
      const color = document.getElementById('event-color').value;
      events.push({ date, title, color });
      const dateValue = fromISO(date);
      shownMonth = new Date(dateValue.getFullYear(), dateValue.getMonth(), 1, 12);
      renderCalendar();
      dialog.close();
      // A day button can be replaced during rendering, so explicitly restore its focus.
      const savedDay = calendarDays.querySelector(`[data-date="${date}"]`);
      if (savedDay) savedDay.focus();
      notify('Händelsen har lagts till i kalendern för det här besöket.');
    });
    renderCalendar();
  }
})();
