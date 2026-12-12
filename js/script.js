/* Milestone 4: JavaScript Added — Destinie's Portfolio
   One shared script for all three pages:
   1. Mobile nav toggle
   2. Project filter (Home + Projects pages)
   3. Contact form validation (About page)
   All features are keyboard accessible: they use native buttons and
   inputs, with visible focus styles in styles.css.
*/
(function () {
  'use strict';

  /* ---------- 1. Mobile nav toggle ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var mainNav = document.querySelector('.main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var open = mainNav.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

   /* ---------- Light and dark mode ---------- */
var themeToggle = document.querySelector('.theme-toggle');

if (themeToggle) {
  var setTheme = function (dark) {
    document.body.classList.toggle('dark-mode', dark);
    themeToggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
  };

  var savedTheme = null;
  try {
    savedTheme = localStorage.getItem('portfolio-theme');
  } catch (error) {
    savedTheme = null;
  }

  setTheme(savedTheme === 'dark');

  themeToggle.addEventListener('click', function () {
    var dark = !document.body.classList.contains('dark-mode');
    setTheme(dark);

    try {
      localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light');
    } catch (error) {
      /* The theme still changes if storage is unavailable. */
    }
  });
}

  /* ---------- 2. Project filter ---------- */
  var filterBar = document.querySelector('[data-filter-bar]');
  var filterStatus = document.querySelector('[data-filter-status]');
  var grid = document.querySelector('[data-filter-grid]');

  if (filterBar && grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.project-card'));
    var categories = [];
    cards.forEach(function (card) {
      var meta = card.querySelector('.project-meta');
      var value = meta ? meta.textContent.trim() : '';
      if (value && categories.indexOf(value) === -1) {
        categories.push(value);
      }
    });

    function updateStatus(visibleCount) {
      if (filterStatus) {
        filterStatus.textContent = 'Showing ' + visibleCount + ' of ' + cards.length + ' projects.';
      }
    }

    function applyFilter(category, button) {
      var visible = 0;
      cards.forEach(function (card) {
        var meta = card.querySelector('.project-meta');
        var value = meta ? meta.textContent.trim() : '';
        var show = category === 'All' || value === category;
        card.hidden = !show;
        if (show) visible += 1;
      });
      var buttons = filterBar.querySelectorAll('.filter-button');
      buttons.forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn === button ? 'true' : 'false');
      });
      updateStatus(visible);
    }

    var allButton = document.createElement('button');
    allButton.type = 'button';
    allButton.className = 'filter-button';
    allButton.textContent = 'All';
    allButton.setAttribute('aria-pressed', 'true');
    allButton.addEventListener('click', function () {
      applyFilter('All', allButton);
    });
    filterBar.appendChild(allButton);

    categories.forEach(function (category) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'filter-button';
      button.textContent = category;
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', function () {
        applyFilter(category, button);
      });
      filterBar.appendChild(button);
    });

    updateStatus(cards.length);
  }

  /* ---------- 3. GitHub profile (API fetch, optional bonus) ---------- */
  var profileEl = document.getElementById('github-profile');
  if (profileEl) {
    fetch('https://api.github.com/users/smith-de17')
      .then(function (response) {
        if (!response.ok) {
          throw new Error('GitHub request failed: ' + response.status);
        }
        return response.json();
      })
      .then(function (profile) {
        profileEl.textContent = '';

        var avatar = document.createElement('img');
        avatar.src = profile.avatar_url;
        avatar.alt = 'GitHub profile picture for ' + (profile.login || 'smith-de17');
        avatar.className = 'github-avatar';
        profileEl.appendChild(avatar);

        var name = document.createElement('h3');
        name.textContent = profile.name || profile.login || 'Destinie Smith';
        profileEl.appendChild(name);

        if (profile.bio) {
          var bio = document.createElement('p');
          bio.textContent = profile.bio;
          profileEl.appendChild(bio);
        }

        var stats = document.createElement('p');
        stats.className = 'github-stats';
        stats.textContent = (profile.public_repos || 0) + ' public repositories · ' +
          (profile.followers || 0) + ' followers';
        profileEl.appendChild(stats);

        var link = document.createElement('a');
        link.href = profile.html_url || 'https://github.com/smith-de17';
        link.textContent = 'View my GitHub profile';
        profileEl.appendChild(link);
      })
      .catch(function () {
        profileEl.textContent = 'Could not load the GitHub profile right now. Try again later.';
      });
  }

  /* ---------- 4. Quote of the day (inspirational education quotes) ---------- */
  var quoteEl = document.getElementById('daily-quote');
  if (quoteEl) {
    var quotes = [
      { text: 'Education is the most powerful weapon which you can use to change the world.', author: 'Nelson Mandela' },
      { text: 'Live as if you were to die tomorrow. Learn as if you were to live forever.', author: 'Mahatma Gandhi' },
      { text: 'The beautiful thing about learning is that no one can take it away from you.', author: 'B.B. King' },
      { text: 'Education is not the filling of a pail, but the lighting of a fire.', author: 'W.B. Yeats' },
      { text: 'An investment in knowledge pays the best interest.', author: 'Benjamin Franklin' },
      { text: 'The more that you read, the more things you will know. The more that you learn, the more places you’ll go.', author: 'Dr. Seuss' },
      { text: 'I have no special talent. I am only passionately curious.', author: 'Albert Einstein' },
      { text: 'Anyone who has never made a mistake has never tried anything new.', author: 'Albert Einstein' },
      { text: 'The roots of education are bitter, but the fruit is sweet.', author: 'Aristotle' },
      { text: 'Education is the key to unlocking the world, a passport to freedom.', author: 'Oprah Winfrey' },
      { text: 'The mind is not a vessel to be filled, but a fire to be kindled.', author: 'Plutarch' },
      { text: 'Develop a passion for learning. If you do, you will never cease to grow.', author: 'Anthony J. D’Angelo' }
    ];
    var now = new Date();
    var dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    var quote = quotes[dayOfYear % quotes.length];
    quoteEl.textContent = '';
    var text = document.createElement('p');
    text.textContent = '“' + quote.text + '”';
    quoteEl.appendChild(text);
    var author = document.createElement('cite');
    author.textContent = '— ' + quote.author;
    quoteEl.appendChild(author);
  }

  /* ---------- 5. Contact form validation ---------- */
  var form = document.getElementById('contact-form');
  if (!form) return;

  var summary = document.getElementById('form-error-summary');
  var errorList = document.getElementById('form-error-list');
  var success = document.getElementById('form-success');

  var fields = [
    {
      inputId: 'contact-name',
      errorId: 'contact-name-error',
      message: 'Enter your name.',
      isValid: function (value) { return value.trim() !== ''; }
    },
    {
      inputId: 'contact-email',
      errorId: 'contact-email-error',
      message: 'Enter a valid email address.',
      isValid: function (value) {
        var email = value.trim();
        return email !== '' && email.indexOf('@') !== -1 && email.indexOf('.') !== -1;
      }
    },
    {
      inputId: 'contact-message',
      errorId: 'contact-message-error',
      message: 'Write a message.',
      isValid: function (value) { return value.trim() !== ''; }
    }
  ];

  function setError(field) {
    var input = document.getElementById(field.inputId);
    var errorEl = document.getElementById(field.errorId);
    input.setAttribute('aria-invalid', 'true');
    errorEl.hidden = false;
    return input;
  }

  function clearError(field) {
    var input = document.getElementById(field.inputId);
    var errorEl = document.getElementById(field.errorId);
    input.removeAttribute('aria-invalid');
    errorEl.hidden = true;
  }

  function fieldHasError(field) {
    var input = document.getElementById(field.inputId);
    return input.getAttribute('aria-invalid') === 'true';
  }

  function anyErrors() {
    return fields.some(fieldHasError);
  }

  // Clear a field's error as soon as the user corrects it.
  fields.forEach(function (field) {
    var input = document.getElementById(field.inputId);
    input.addEventListener('input', function () {
      if (fieldHasError(field) && field.isValid(input.value)) {
        clearError(field);
        if (!anyErrors() && summary) {
          summary.hidden = true;
          errorList.innerHTML = '';
        }
      }
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var errors = [];

    fields.forEach(function (field) {
      var input = document.getElementById(field.inputId);
      if (!field.isValid(input.value)) {
        errors.push({ field: setError(field), message: field.message });
      } else {
        clearError(field);
      }
    });

    errorList.innerHTML = '';
    if (errors.length > 0) {
      errors.forEach(function (err) {
        var li = document.createElement('li');
        var link = document.createElement('a');
        link.href = '#' + err.field.id;
        link.textContent = err.message;
        link.addEventListener('click', function () {
          err.field.focus();
        });
        li.appendChild(link);
        errorList.appendChild(li);
      });
      summary.hidden = false;
      summary.focus();
      success.hidden = true;
      return;
    }

    summary.hidden = true;
    form.reset();
    success.hidden = false;
  });
})();
