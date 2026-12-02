# Livi

**Livi** is a responsive admin dashboard and component library created by **diypa571**.

Every page follows the visual design and interaction patterns of `index.html`: shared navigation, typography, colors, buttons, forms, feedback and dialogs.

Keep every new component responsive on mobile, tablet and desktop. Controls must wrap or stack within the available space; wide data tables scroll inside their own region without creating horizontal page overflow.

## Preview locally

From the project directory, run:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open [the dashboard](http://127.0.0.1:4173/). No build or package installation is required.

## Themes

Use the theme menu at the bottom of the sidebar (or in the login header) to choose **Ljust** (Light), **Ljusgrönt** (Light green), **Mörkt** (Dark), or **System**. The choice applies to every page, is saved locally in the browser, and synchronizes across open tabs. System mode follows the device appearance and updates when it changes.

The menu shares the dashboard's button and dropdown styling. Use arrow keys, Home/End, or the first letter of an option to navigate. Select with Enter/Space; dismiss with Escape, Tab, or an outside click.

- `js/theme.js` resolves the theme before styles load, avoiding a light flash on dark pages.
- `css/themes.css` defines the color tokens for navigation, cards, buttons, forms, tables, dialogs, calendar and login.
- If browser storage is blocked, the menu still works for the current page.

## Shared components

- `css/style.css` contains the design system and responsive layouts.
- `js/script.js` renders shared navigation, active page state, user menu and creator credit. It also handles component interactions.
- Data tables support ascending/descending sorting by object, numeric price, date and status. Header buttons work with mouse, Enter and Space, announce the active order, and preserve search filters. Add `data-sortable` to a table and typed `data-sort` header buttons to reuse sorting; numeric cells use `data-sort-value` and dates use `<time datetime>`.
- The table's **Kolumnfilter** panel combines object-name matching, inclusive price/date ranges and exact status selection with global search. Its badge counts filtered columns. Clear column filters without changing search or sorting, or reset both from the empty state. Controls stack to fit the available space; only the table scrolls horizontally on mobile.
- All 13 HTML pages use the same styles and script. The Fler komponenter page demonstrates alerts, tabs, dialogs, action menus, pagination, status badges, loading and empty states, tooltips, toast messages, progress indicators, avatars, cards, breadcrumbs, search suggestions, file selection, date and time inputs, a timeline, a drawer and a command menu. It also includes multi-select, tags, ranges, switches, copy, inline editing, sortable lists, nested folders, filter chips, skeletons, responsive records and a color picker. File selection is a local demonstration; no file is uploaded. Keep new pages on this shared shell using `data-sidebar`, `data-topbar` and `data-footer`.
- Forms and login are demonstrations without a backend; they do not submit or store credentials. Calendar events exist only during the current page visit.

Google Fonts, Font Awesome and the original Unsplash gallery images require an internet connection.

Original repository: [diypa571/tailwind_css_admin_dashboard](https://github.com/diypa571/tailwind_css_admin_dashboard)

Licensed under the [MIT License](LICENSE).
