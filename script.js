document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.resume-section');
    const cards = document.querySelectorAll('.card');

    // Typing Effect for Header
    const typedNameElement = document.getElementById('typed-name');
    const typedContactElement = document.getElementById('typed-contact');
    const nameText = "Ishaan Sharma";
    const contactText = "2007 Tee Girl Ct. • Naperville, IL, 60564 • ishaandpool@gmail.com • (630) 853-7916";
    let nameIndex = 0;
    let contactIndex = 0;

    function typeWriter(element, text, index, callback) {
        if (index < text.length) {
            element.innerHTML += text.charAt(index);
            index++;
            setTimeout(() => typeWriter(element, text, index, callback), 70);
        } else if (callback) {
            callback();
        }
    }

    typeWriter(typedNameElement, nameText, nameIndex, () => {
        typedNameElement.classList.add('typed-cursor-off'); // Turn off cursor after typing name
        setTimeout(() => {
            typeWriter(typedContactElement, contactText, contactIndex, () => {
                typedContactElement.classList.add('typed-cursor-off'); // Turn off cursor after typing contact
            });
        }, 500); // Delay before typing contact info
    });

    // Add active class on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                entry.target.classList.remove('active');
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Add highlight on card hover
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.classList.add('highlight');
        });
        card.addEventListener('mouseleave', () => {
            card.classList.remove('highlight');
        });
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('#main-nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Dynamic Skill Bars
    const skillsData = [
        { name: "HTML", proficiency: 95 },
        { name: "CSS", proficiency: 90 },
        { name: "JavaScript", proficiency: 85 },
        { name: "Python", proficiency: 80 },
        { name: "Java", proficiency: 75 },
        { name: "C#", proficiency: 70 },
        { name: "Lua", proficiency: 65 }
    ];

    const skillsContainer = document.getElementById('skills-container');

    skillsData.forEach(skill => {
        const skillBarWrapper = document.createElement('div');
        skillBarWrapper.classList.add('skill-bar-wrapper');

        const skillName = document.createElement('span');
        skillName.classList.add('skill-name');
        skillName.textContent = skill.name;

        const skillBar = document.createElement('div');
        skillBar.classList.add('skill-bar');

        const skillLevel = document.createElement('div');
        skillLevel.classList.add('skill-level');
        skillLevel.style.width = '0%'; // Start at 0 for animation
        skillLevel.setAttribute('data-proficiency', skill.proficiency); // Store proficiency for animation

        skillBar.appendChild(skillLevel);
        skillBarWrapper.appendChild(skillName);
        skillBarWrapper.appendChild(skillBar);
        skillsContainer.appendChild(skillBarWrapper);
    });

    // Animate skill bars when they come into view
    const skillObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillLevel = entry.target.querySelector('.skill-level');
                const proficiency = skillLevel.getAttribute('data-proficiency');
                skillLevel.style.width = `${proficiency}%`;
                skillLevel.style.transition = 'width 1.5s ease-out';
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, skillObserverOptions);

    document.querySelectorAll('.skill-bar-wrapper').forEach(wrapper => {
        skillObserver.observe(wrapper);
    });

    // Dark Mode Toggle
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const enableDarkMode = () => {
        document.body.classList.add('dark-mode');
        localStorage.setItem('darkMode', 'enabled');
    };
    const disableDarkMode = () => {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('darkMode', 'disabled');
    };

    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'enabled') {
        enableDarkMode();
    }

    darkModeToggle.addEventListener('click', () => {
        if (document.body.classList.contains('dark-mode')) {
            disableDarkMode();
        } else {
            enableDarkMode();
        }
    });

    // Cursor Trail Effect
    const cursorTrailContainer = document.getElementById('cursor-trail-container');
    const trailSize = 15; // Size of the trail elements

    document.addEventListener('mousemove', (e) => {
        const trailElement = document.createElement('div');
        trailElement.classList.add('trail-element');
        trailElement.style.width = `${trailSize}px`;
        trailElement.style.height = `${trailSize}px`;
        trailElement.style.left = `${e.clientX - trailSize / 2}px`;
        trailElement.style.top = `${e.clientY - trailSize / 2}px`;
        cursorTrailContainer.appendChild(trailElement);

        // Remove the element after its animation duration
        setTimeout(() => {
            trailElement.remove();
        }, 800); // Matches the animation duration in CSS
    });
});
