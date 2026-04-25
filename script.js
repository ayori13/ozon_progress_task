class ProgressBlock {
    constructor(fillSelector, wrapperSelector) {
        this.fill = document.querySelector(fillSelector);
        this.wrapper = document.querySelector(wrapperSelector);
        
        this.radius = this.fill.r.baseVal.value;
        this.circumference = 2 * Math.PI * this.radius;

        this._init();
    }

    _init() {
        this.fill.style.strokeDasharray = `${this.circumference} ${this.circumference}`;
        this.setValue(0);
    }

    setValue(value) {
        const percent = Math.min(Math.max(value, 0), 100);
        const offset = this.circumference - (percent / 100) * this.circumference;
        this.fill.style.strokeDashoffset = offset;
    }

    setAnimated(isActive) {
        isActive ? this.wrapper.classList.add('animated') : this.wrapper.classList.remove('animated');
    }

    setHidden(isHidden) {
        isHidden ? this.wrapper.classList.add('hidden') : this.wrapper.classList.remove('hidden');
    }
}

const progress = new ProgressBlock('#progressFill', '#progressBlock');

const valueInput = document.getElementById('valueInput');
const animateToggle = document.getElementById('animateToggle');
const hideToggle = document.getElementById('hideToggle');

valueInput.addEventListener('input', (e) => {
    progress.setValue(e.target.value);
});

animateToggle.addEventListener('change', (e) => {
    progress.setAnimated(e.target.checked);
});

hideToggle.addEventListener('change', (e) => {
    progress.setHidden(e.target.checked);
});