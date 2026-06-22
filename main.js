document.addEventListener('DOMContentLoaded', () => {
    // RUNTIME APPLICATION INFRASTRUCTURE VARIABLE REGISTRY
    const langToggle = document.getElementById('langToggle');
    const toolSearch = document.getElementById('toolSearch');
    const toolsGrid = document.getElementById('toolsGrid');
    const toolCards = document.querySelectorAll('.tool-card');
    const noResults = document.getElementById('noResults');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    // 1. DYNAMIC SYSTEM LANGUAGE SWITCHER (EN <-> AR) WITH FULL RTL SUPPORT
    langToggle.addEventListener('click', () => {
        const currentLang = document.documentElement.getAttribute('lang');
        if (currentLang === 'en') {
            document.documentElement.setAttribute('lang', 'ar');
            document.documentElement.setAttribute('dir', 'rtl');
            langToggle.textContent = 'English';
        } else {
            document.documentElement.setAttribute('lang', 'en');
            document.documentElement.setAttribute('dir', 'ltr');
            langToggle.textContent = 'العربية';
        }
        executeDomLanguageTranslation();
    });

    function executeDomLanguageTranslation() {
        const currentLang = document.documentElement.getAttribute('lang');
        
        // Translate elements carrying localization schema attributes
        document.querySelectorAll('[data-en]').forEach(element => {
            element.textContent = element.getAttribute(`data-${currentLang}`);
        });

        // Translate specific input placeholder configurations
        document.querySelectorAll('[data-placeholder-en]').forEach(input => {
            const translationValue = input.getAttribute(`data-placeholder-${currentLang}`);
            input.setAttribute('placeholder', translationValue);
        });
    }

    // 2. SEARCH ARCHITECTURE ENGINE (Real-Time Filter Performance Mapping)
    toolSearch.addEventListener('input', (e) => {
        const queryClean = e.target.value.toLowerCase().trim();
        let visibleCount = 0;

        toolCards.forEach(card => {
            const textEn = card.querySelector('h3').getAttribute('data-en').toLowerCase();
            const textAr = card.querySelector('h3').getAttribute('data-ar').toLowerCase();
            const descEn = card.querySelector('p').getAttribute('data-en').toLowerCase();
            const descAr = card.querySelector('p').getAttribute('data-ar').toLowerCase();
            const systemTags = card.getAttribute('data-tags').toLowerCase();

            if (textEn.includes(queryClean) || 
                textAr.includes(queryClean) || 
                descEn.includes(queryClean) || 
                descAr.includes(queryClean) || 
                systemTags.includes(queryClean)) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // Handle visual layout fallback states if search hits zero
        if (visibleCount === 0) {
            noResults.classList.remove('hidden-element');
        } else {
            noResults.classList.add('hidden-element');
        }
    });

    // 3. RESPONSIVE MOBILE NAVIGATION CONTROLLER
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('mobile-active');
    });

    // 4. METRIC DATA RE-ANIMATION COUNTER ENGINE
    function animateStatisticalCounters() {
        const elementsToAnimate = [
            document.getElementById('stat-users'),
            document.getElementById('stat-files'),
            document.getElementById('stat-rating')
        ];

        elementsToAnimate.forEach(el => {
            const targetVal = parseFloat(el.getAttribute('data-target'));
            const isDecimal = targetVal % 1 !== 0;
            let currentVal = 0;
            const increments = targetVal / 40; // Normalize velocity increments

            const stepAnimationLoop = () => {
                currentVal += increments;
                if (currentVal >= targetVal) {
                    el.textContent = isDecimal ? targetVal.toFixed(1) : Math.floor(targetVal).toLocaleString();
                } else {
                    el.textContent = isDecimal ? currentVal.toFixed(1) : Math.floor(currentVal).toLocaleString();
                    requestAnimationFrame(stepAnimationLoop);
                }
            };
            requestAnimationFrame(stepAnimationLoop);
        });
    }

    // Automatically trigger statistical layout rendering
    animateStatisticalCounters();
});