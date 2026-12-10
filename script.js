

(() => {
  'use strict';

  /**
   * MOBILE NAVIGATION
   */
  const initNavigation = () => {
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('primaryNav');

    if (!menuToggle || !nav) return;

    const closeMenu = () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    const openMenu = () => {
      nav.classList.add('open');
      menuToggle.setAttribute('aria-expanded', 'true');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.contains('open');

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close the menu after selecting a navigation link.
    nav.querySelectorAll('a[href]').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Close the menu when Escape is pressed.
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        menuToggle.focus();
      }
    });

    // Close the menu when clicking outside it.
    document.addEventListener('click', event => {
      if (
        nav.classList.contains('open') &&
        !nav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    // Keep the navigation closed when returning to desktop width.
    window.addEventListener('resize', () => {
      if (window.matchMedia('(min-width: 769px)').matches) {
        closeMenu();
      }
    });
  };


  /**
   * RISK REGISTER FILTERING
   *
   * Supports:
   * - One or multiple risk filters.
   * - One or multiple risk tables.
   * - Independent filtering of each table.
   * - Dynamic rows added after initialization.
   *
   * Recommended HTML:
   *
   * <select class="risk-filter">
   *   <option value="all">All risks</option>
   *   <option value="Critical">Critical</option>
   *   <option value="High">High</option>
   * </select>
   *
   * <tbody class="risk-table-body">
   *   <tr data-rating="Critical">...</tr>
   * </tbody>
   *
   * Legacy IDs riskFilter and riskTableBody are also supported.
   */

  const initRiskFilters = () => {
    const filters = document.querySelectorAll(
      '.risk-filter, #riskFilter'
    );

    const tables = document.querySelectorAll(
      '.risk-table-body, #riskTableBody'
    );

    if (!filters.length || !tables.length) return;

    const getRows = tableBody => [
      ...tableBody.querySelectorAll('tr')
    ];

    const updateTable = (tableBody, filterValue) => {
      const rows = getRows(tableBody);
      let visibleCount = 0;

      rows.forEach(row => {
        const rating = row.dataset.rating || '';
        const shouldShow =
          filterValue === 'all' || rating === filterValue;

        row.hidden = !shouldShow;

        if (shouldShow) {
          visibleCount += 1;
        }
      });

      // Find the count element associated with this table.
      const tableContainer = tableBody.closest(
        '.risk-register, .section, section'
      ) || tableBody.parentElement;

      const countElement = tableContainer
        ? tableContainer.querySelector(
            '.risk-count, #riskCount'
          )
        : null;

      if (countElement) {
        countElement.textContent =
          `Showing ${visibleCount} ${
            visibleCount === 1 ? 'risk' : 'risks'
          }`;
      }
    };

    const updateAllTables = filter => {
      const value = filter.value || 'all';

      tables.forEach(tableBody => {
        updateTable(tableBody, value);
      });
    };

    filters.forEach(filter => {
      filter.addEventListener('change', () => {
        updateAllTables(filter);
      });

      // Initialize the table using the filter's current value.
      updateAllTables(filter);
    });
  };


  /**
   * INITIALIZATION
   */
  const init = () => {
    initNavigation();
    initRiskFilters();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, {
      once: true
    });
  } else {
    init();
  }

})();
