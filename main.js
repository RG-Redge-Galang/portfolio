const toggle = document.getElementById('mode-toggle');
let darkMode = false; 

toggle.addEventListener('click', () => {
    darkMode = !darkMode;
    if(darkMode){
        document.body.style.backgroundColor = 'var(--dark-background)';
        document.body.style.color = 'var(--text-dark-mode)';
        document.querySelector('nav').style.backgroundColor = 'var(--primary)';
        toggle.src = 'assets/images/night_mode.png';
    } else {
        document.body.style.backgroundColor = 'var(--background)';
        document.body.style.color = 'var(--text)';
        document.querySelector('nav').style.backgroundColor = 'var(--primary)';
        toggle.src = 'assets/images/light_mode.png';
    }
});
function setupSkillButtons(sectionButtonsClass, fillClass, percentClass, descriptionClass) {
    const buttons = document.querySelectorAll(`.${sectionButtonsClass} button`);
    const fill = document.querySelector(`.${fillClass}`);
    const percentText = document.querySelector(`.${percentClass}`);
    const description = document.querySelector(`.${descriptionClass}`);

    let currentInterval = null;

    const skillDescriptions = {
        HTML: "HTML is the foundation of every web page I build...",
        CSS: "CSS allows me to design responsive, modern interfaces...",
        JavaScript: "JavaScript enables me to create dynamic experiences...",
        PHP: "PHP helps me build backend systems and handle databases...",
        Flutter: "Flutter allows me to build cross-platform applications...",


        Communication: "Strong communication skills in collaborative environments.",
        ProblemSolving: "Problem solving skills help me tackle challenges effectively.",
        Creativity: "Creativity allows me to bring innovative solutions to projects.",
        Teamwork: "Teamwork ensures productive collaboration with peers."
    };

    buttons.forEach(button => {
        button.addEventListener("click", () => {

            buttons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const targetLevel = parseInt(button.dataset.level);


            if (currentInterval) clearInterval(currentInterval);


            fill.style.transition = "none";
            fill.style.width = "0%";
            percentText.textContent = "0%";


            void fill.offsetWidth;


            fill.style.transition = "width 2s ease";
            fill.style.width = targetLevel + "%";

            let current = 0;
            currentInterval = setInterval(() => {
                if (current >= targetLevel) clearInterval(currentInterval);
                else percentText.textContent = ++current + "%";
            }, 20);


            description.textContent = skillDescriptions[button.dataset.skill];
        });
    });
}


setupSkillButtons("technical-skills-buttons", "tech-fill", "tech-percent", "tech-description");
setupSkillButtons("soft-skills-buttons", "soft-fill", "soft-percent", "soft-description");