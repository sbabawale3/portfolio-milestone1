// ==========================================================================
// Milestone 4: JavaScript Added
// 1. Mobile navigation toggle (all pages)
// 2. Project filter (projects.html)
// 3. GitHub profile card using fetch() (about.html, bonus)
// 4. Contact form validation (about.html, from Milestone 3)
// ==========================================================================

// 1. Mobile navigation toggle -------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
    var header = document.querySelector('header');
    var navToggle = document.querySelector('#nav-toggle');
    var navMenu = document.querySelector('#primary-menu');
    if (!header || !navToggle || !navMenu) {
        return;
    }

    // The menu only collapses once JavaScript is running, so the links are
    // still visible if the script fails to load.
    header.classList.add('nav-ready');
    navToggle.hidden = false;

    function openMenu() {
        navToggle.setAttribute('aria-expanded', 'true');
        navMenu.classList.add('is-open');
    }

    function closeMenu(returnFocus) {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('is-open');
        if (returnFocus) {
            navToggle.focus();
        }
    }

    navToggle.addEventListener('click', function () {
        var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
        if (isOpen) {
            closeMenu(false);
        } else {
            openMenu();
            // Move focus to the first link so keyboard users land in the menu.
            var firstLink = navMenu.querySelector('a');
            if (firstLink) {
                firstLink.focus();
            }
        }
    });

    // Escape closes the menu and puts focus back on the Menu button.
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
            closeMenu(true);
        }
    });

    // Close the menu if keyboard focus moves out of the navigation.
    header.querySelector('nav').addEventListener('focusout', function (event) {
        var nav = event.currentTarget;
        if (event.relatedTarget && !nav.contains(event.relatedTarget)) {
            closeMenu(false);
        }
    });
});

// 2. Project filter -----------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
    var filter = document.querySelector('#project-filter');
    if (!filter) {
        return;
    }

    var filterButtons = filter.querySelectorAll('.filter-button');
    var projectCards = document.querySelectorAll('.project-card-group .card');
    var filterStatus = document.querySelector('#filter-status');

    filter.hidden = false;

    function applyFilter(selected, label) {
        var shown = 0;
        projectCards.forEach(function (card) {
            var matches = selected === 'all' || card.dataset.status === selected;
            card.hidden = !matches;
            if (matches) {
                shown++;
            }
        });

        filterButtons.forEach(function (button) {
            button.setAttribute('aria-pressed', button.dataset.filter === selected ? 'true' : 'false');
        });

        var projectWord = shown === 1 ? 'project' : 'projects';
        if (selected === 'all') {
            filterStatus.textContent = 'Showing all ' + shown + ' ' + projectWord + '.';
        } else {
            filterStatus.textContent = 'Showing ' + shown + ' ' + label + ' ' + projectWord + '.';
        }
    }

    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            applyFilter(button.dataset.filter, button.textContent.trim());
        });
    });
});

// 3. GitHub profile card (fetch bonus) ---------------------------------------
document.addEventListener('DOMContentLoaded', function () {
    var githubCard = document.querySelector('#github-card');
    if (!githubCard) {
        return;
    }

    var githubUser = 'sbabawale3';

    function showGithubError() {
        githubCard.innerHTML = '';
        var message = document.createElement('p');
        message.className = 'github-error';
        message.textContent = 'Sorry, the GitHub profile could not be loaded right now. ';
        var link = document.createElement('a');
        link.href = 'https://github.com/' + githubUser;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'View my GitHub profile (opens in a new tab)';
        message.appendChild(link);
        githubCard.appendChild(message);
        githubCard.setAttribute('aria-busy', 'false');
    }

    function addStat(list, label, value) {
        var item = document.createElement('li');
        var strong = document.createElement('strong');
        strong.textContent = label + ': ';
        item.appendChild(strong);
        item.appendChild(document.createTextNode(value));
        list.appendChild(item);
    }

    function showGithubProfile(user) {
        githubCard.innerHTML = '';

        var avatar = document.createElement('img');
        avatar.src = user.avatar_url;
        avatar.alt = 'GitHub profile picture for ' + user.login;
        avatar.width = 80;
        avatar.height = 80;
        avatar.className = 'github-avatar';

        var info = document.createElement('div');
        var heading = document.createElement('h3');
        heading.textContent = user.name || user.login;

        var stats = document.createElement('ul');
        stats.className = 'skills-list';
        addStat(stats, 'Username', user.login);
        addStat(stats, 'Public repositories', String(user.public_repos));
        addStat(stats, 'Followers', String(user.followers));
        if (user.created_at) {
            var joined = new Date(user.created_at);
            addStat(stats, 'Joined GitHub', joined.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }));
        }

        var link = document.createElement('a');
        link.href = user.html_url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Visit github.com/' + user.login + ' (opens in a new tab)';

        info.appendChild(heading);
        info.appendChild(stats);
        info.appendChild(link);
        githubCard.appendChild(avatar);
        githubCard.appendChild(info);
        githubCard.setAttribute('aria-busy', 'false');
    }

    fetch('https://api.github.com/users/' + githubUser)
        .then(function (response) {
            if (!response.ok) {
                throw new Error('GitHub API returned status ' + response.status);
            }
            return response.json();
        })
        .then(showGithubProfile)
        .catch(function (error) {
            console.warn('GitHub profile card:', error.message);
            showGithubError();
        });
});

// 4. Contact form validation (Milestone 3, kept for Milestone 4) -------------
document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('contact-form');
    if (!form) {
        return;
    }

    var status = document.getElementById('form-status');
    var nameInput = document.getElementById('contact-name');
    var emailInput = document.getElementById('contact-email');
    var messageInput = document.getElementById('contact-message');
    var topicFieldset = document.getElementById('contact-topic-fieldset');
    var topicError = document.getElementById('contact-topic-error');
    var topicInputs = form.querySelectorAll('input[name="topic"]');

    function isValidEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    function setFieldError(input, message) {
        var error = document.getElementById(input.id + '-error');
        input.setAttribute('aria-invalid', 'true');
        if (error) {
            error.textContent = message;
        }
    }

    function clearFieldError(input) {
        var error = document.getElementById(input.id + '-error');
        input.setAttribute('aria-invalid', 'false');
        if (error) {
            error.textContent = '';
        }
    }

    function setTopicError(message) {
        topicFieldset.setAttribute('aria-invalid', 'true');
        topicError.textContent = message;
    }

    function clearTopicError() {
        topicFieldset.setAttribute('aria-invalid', 'false');
        topicError.textContent = '';
    }

    function selectedTopic() {
        var selected = form.querySelector('input[name="topic"]:checked');
        return selected ? selected.value : '';
    }

    function clearStatus() {
        status.className = 'form-status';
        status.removeAttribute('role');
        status.textContent = '';
    }

    function showStatus(type, message) {
        status.className = 'form-status ' + (type === 'success' ? 'is-success' : 'is-error');
        status.setAttribute('role', type === 'success' ? 'status' : 'alert');
        status.textContent = message;
    }

    function validateName() {
        var value = nameInput.value.trim();
        if (value === '') {
            setFieldError(nameInput, 'Error: Enter your name.');
            return false;
        }
        if (value.length < 2) {
            setFieldError(nameInput, 'Error: Name must be at least 2 characters.');
            return false;
        }
        clearFieldError(nameInput);
        return true;
    }

    function validateEmail() {
        var value = emailInput.value.trim();
        if (value === '') {
            setFieldError(emailInput, 'Error: Enter your email address.');
            return false;
        }
        if (!isValidEmail(value)) {
            setFieldError(emailInput, 'Error: Enter a valid email address, such as name@example.com.');
            return false;
        }
        clearFieldError(emailInput);
        return true;
    }

    function validateTopic() {
        if (!selectedTopic()) {
            setTopicError('Error: Choose a reason for your message.');
            return false;
        }
        clearTopicError();
        return true;
    }

    function validateMessage() {
        var value = messageInput.value.trim();
        if (value === '') {
            setFieldError(messageInput, 'Error: Enter a message.');
            return false;
        }
        if (value.length < 10) {
            setFieldError(messageInput, 'Error: Message must be at least 10 characters.');
            return false;
        }
        clearFieldError(messageInput);
        return true;
    }

    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    messageInput.addEventListener('blur', validateMessage);

    // Milestone 4: clear an error as soon as the user starts correcting the field.
    // Only re-check a field that is already showing an error, so new errors do not
    // pop up while someone is still typing for the first time.
    function revalidateWhileTyping(input, validate) {
        input.addEventListener('input', function () {
            if (input.getAttribute('aria-invalid') === 'true') {
                validate();
            }
        });
    }

    revalidateWhileTyping(nameInput, validateName);
    revalidateWhileTyping(emailInput, validateEmail);
    revalidateWhileTyping(messageInput, validateMessage);
    topicInputs.forEach(function (input) {
        input.addEventListener('change', validateTopic);
    });

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        clearStatus();

        var nameOk = validateName();
        var emailOk = validateEmail();
        var topicOk = validateTopic();
        var messageOk = validateMessage();

        if (!nameOk || !emailOk || !topicOk || !messageOk) {
            var errorCount = [nameOk, emailOk, topicOk, messageOk].filter(function (ok) {
                return !ok;
            }).length;
            var errorLabel = errorCount === 1 ? '1 error' : errorCount + ' errors';
            showStatus('error', 'Please fix the ' + errorLabel + ' in the form. Each issue is described next to the field.');

            if (!nameOk) {
                nameInput.focus();
            } else if (!emailOk) {
                emailInput.focus();
            } else if (!topicOk) {
                document.getElementById('topic-collaboration').focus();
            } else {
                messageInput.focus();
            }
            return;
        }

        showStatus('success', 'Thank you. Your message looks complete. This contact form is a front-end demo and does not send email yet.');
        form.reset();
        clearFieldError(nameInput);
        clearFieldError(emailInput);
        clearFieldError(messageInput);
        clearTopicError();
        status.focus();
    });
});
