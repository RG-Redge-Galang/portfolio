const toggle = document.getElementById('mode-toggle');

let darkMode = localStorage.getItem('darkMode') === 'true';

if (darkMode) {
    document.body.classList.add('dark-mode');
    toggle.src = 'assets/images/night_mode.png';
}

toggle.addEventListener('click', () => {
    darkMode = !darkMode;
    
    
    localStorage.setItem('darkMode', darkMode);
    
    if(darkMode){
        document.body.classList.add('dark-mode');
        toggle.src = 'assets/images/night_mode.png';
    } else {
        document.body.classList.remove('dark-mode');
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
window.addEventListener('DOMContentLoaded', () => {
    const defaultTech = document.querySelector('.technical-skills-buttons button');
    const defaultSoft = document.querySelector('.soft-skills-buttons button');

    if (defaultTech) defaultTech.click();
    if (defaultSoft) defaultSoft.click();
});
const codeOutput = document.getElementById('code-output');

if (codeOutput) {
    const lines = [
        [{t:'kw',v:'const '},{t:'',v:'dev'},{t:'op',v:' = {'}],
        [{t:'',v:'  '},{t:'fn',v:'name'},{t:'op',v:': '},{t:'str',v:'"Redge Galang"'},{t:'op',v:','}],
        [{t:'',v:'  '},{t:'fn',v:'role'},{t:'op',v:': '},{t:'str',v:'"Backend Developer"'},{t:'op',v:','}],
        [{t:'',v:'  '},{t:'fn',v:'skills'},{t:'op',v:': ['},{t:'str',v:'"Node.js"'},{t:'op',v:', '},{t:'str',v:'"Python"'},{t:'op',v:'],'}],
        [{t:'',v:'  '},{t:'fn',v:'passion'},{t:'op',v:': '},{t:'str',v:'"Momorable Experiences"'},{t:'op',v:','}],
        [{t:'op',v:'};'}],
        [{t:'',v:''}],
        [{t:'cm',v:'// open to opportunities'}],
        [{t:'kw',v:'export default '},{t:'',v:'dev'},{t:'op',v:';'}],
    ];

    let li = 0, ci = 0, charIdx = 0;

    function buildLine(n) {
        const row = document.createElement('div');
        row.className = 'line';
        const ln = document.createElement('span');
        ln.className = 'ln';
        ln.textContent = n;
        const content = document.createElement('span');
        content.id = 'l' + n;
        row.appendChild(ln);
        row.appendChild(content);
        codeOutput.appendChild(row);
        return content;
    }

    function setCursor(el) {
        document.querySelector('.cursor')?.remove();
        const c = document.createElement('span');
        c.className = 'cursor';
        el.appendChild(c);
    }

    function typeNext() {
        if (li >= lines.length) return;
        const tokens = lines[li];
        const lineEl = codeOutput.querySelector('#l' + (li + 1)) || buildLine(li + 1);

        if (ci >= tokens.length) {
            setCursor(lineEl);
            li++; ci = 0; charIdx = 0;
            setTimeout(typeNext, 60);
            return;
        }

        const tok = tokens[ci];
        if (charIdx === 0) {
            const span = document.createElement('span');
            if (tok.t) span.className = tok.t;
            span.id = `tok_${li}_${ci}`;
            lineEl.appendChild(span);
        }

        const span = lineEl.querySelector(`#tok_${li}_${ci}`);
        span.textContent = tok.v.slice(0, charIdx + 1);
        setCursor(lineEl);
        charIdx++;

        if (charIdx >= tok.v.length) {
            ci++; charIdx = 0;
            setTimeout(typeNext, tok.v.length === 0 ? 10 : 20);
        } else {
            setTimeout(typeNext, 24);
        }
    }

    typeNext();
}