class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.clear();
        this.memory = 0;
        this.history = this.loadHistory();
        this.angleMode = 'DEG';
        this.easterEggCount = 0;
    }

    clear() {
        this.currentOperand = '';
        this.previousOperand = '';
        this.operation = undefined;
        this.updateDisplay();
    }

    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        this.updateDisplay();
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        this.currentOperand = this.currentOperand.toString() + number.toString();
        this.updateDisplay();
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
        this.updateDisplay();
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                computation = prev / current;
                break;
            case '^':
                computation = Math.pow(prev, current);
                break;
            default:
                return;
        }

        const calculation = `${prev} ${this.operation} ${current} = ${computation.toFixed(8).replace(/\.?0+$/, '')}`;
        this.addToHistory(calculation);

        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = '';
        this.updateDisplay();
    }

    square() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        this.currentOperand = Math.pow(current, 2);
        this.updateDisplay();
    }

    sqrt() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        this.currentOperand = Math.sqrt(current);
        this.updateDisplay();
    }

    reciprocal() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current) || current === 0) return;
        this.currentOperand = 1 / current;
        this.updateDisplay();
    }

    percent() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        this.currentOperand = current / 100;
        this.updateDisplay();
    }

    negate() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        this.currentOperand = current * -1;
        this.updateDisplay();
    }

    pi() {
        this.currentOperand = Math.PI;
        this.updateDisplay();
    }

    factorial() {
        const num = parseInt(this.currentOperand);
        if (isNaN(num) || num < 0 || num > 170) return;
        let result = 1;
        for (let i = 2; i <= num; i++) {
            result *= i;
        }
        this.currentOperand = result;
        this.updateDisplay();
    }

    sin() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const radians = this.angleMode === 'DEG' ? current * Math.PI / 180 : current;
        this.currentOperand = Math.sin(radians);
        this.updateDisplay();
    }

    cos() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const radians = this.angleMode === 'DEG' ? current * Math.PI / 180 : current;
        this.currentOperand = Math.cos(radians);
        this.updateDisplay();
    }

    tan() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        const radians = this.angleMode === 'DEG' ? current * Math.PI / 180 : current;
        this.currentOperand = Math.tan(radians);
        this.updateDisplay();
    }

    log() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current) || current <= 0) return;
        this.currentOperand = Math.log10(current);
        this.updateDisplay();
    }

    random() {
        this.currentOperand = Math.random();
        this.updateDisplay();
    }

    memoryClear() {
        this.memory = 0;
    }

    memoryRecall() {
        this.currentOperand = this.memory;
        this.updateDisplay();
    }

    memoryAdd() {
        const current = parseFloat(this.currentOperand);
        if (!isNaN(current)) {
            this.memory += current;
            this.currentOperand = '';
            this.updateDisplay();
        }
    }

    memorySubtract() {
        const current = parseFloat(this.currentOperand);
        if (!isNaN(current)) {
            this.memory -= current;
            this.currentOperand = '';
            this.updateDisplay();
        }
    }

    addToHistory(calculation) {
        this.history.unshift(calculation);
        if (this.history.length > 50) this.history.pop();
        this.saveHistory();
        this.updateHistoryDisplay();
    }

    saveHistory() {
        localStorage.setItem('calculatorHistory', JSON.stringify(this.history));
    }

    loadHistory() {
        const saved = localStorage.getItem('calculatorHistory');
        return saved ? JSON.parse(saved) : [];
    }

    clearHistory() {
        this.history = [];
        this.saveHistory();
        this.updateHistoryDisplay();
    }

    updateHistoryDisplay() {
        const historyList = document.getElementById('history-list');
        historyList.innerHTML = '';
        if (this.history.length === 0) {
            historyList.innerHTML = '<div style="text-align: center; opacity: 0.5; padding: 20px;">No history yet</div>';
            return;
        }
        this.history.forEach(item => {
            const div = document.createElement('div');
            div.className = 'history-item';
            div.textContent = item;
            div.addEventListener('click', () => {
                const result = item.split('=')[1].trim();
                this.currentOperand = result;
                this.updateDisplay();
            });
            historyList.appendChild(div);
        });
    }

    updateDisplay() {
        this.currentOperandElement.innerText = this.currentOperand || '0';
        if (this.operation != null) {
            this.previousOperandElement.innerText = `${this.previousOperand} ${this.operation}`;
        } else {
            this.previousOperandElement.innerText = '';
        }
    }
}

const previousOperandElement = document.querySelector('.previous-operand');
const currentOperandElement = document.querySelector('.current-operand');
const calculator = new Calculator(previousOperandElement, currentOperandElement);

document.querySelectorAll('[data-number]').forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.dataset.number);
    });
});

document.querySelectorAll('[data-operator]').forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.dataset.operator);
    });
});

document.querySelectorAll('[data-action]').forEach(button => {
    button.addEventListener('click', () => {
        const action = button.dataset.action;
        
        switch(action) {
            case 'clear':
                calculator.clear();
                break;
            case 'delete':
                calculator.delete();
                break;
            case 'equals':
                calculator.compute();
                break;
            case 'square':
                calculator.square();
                break;
            case 'sqrt':
                calculator.sqrt();
                break;
            case 'reciprocal':
                calculator.reciprocal();
                break;
            case 'percent':
                calculator.percent();
                break;
            case 'negate':
                calculator.negate();
                break;
            case 'pi':
                calculator.pi();
                break;
            case 'factorial':
                calculator.factorial();
                break;
            case 'sin':
                calculator.sin();
                break;
            case 'cos':
                calculator.cos();
                break;
            case 'tan':
                calculator.tan();
                break;
            case 'log':
                calculator.log();
                break;
            case 'random':
                calculator.random();
                break;
            case 'memory-clear':
                calculator.memoryClear();
                break;
            case 'memory-recall':
                calculator.memoryRecall();
                break;
            case 'memory-add':
                calculator.memoryAdd();
                break;
            case 'memory-subtract':
                calculator.memorySubtract();
                break;
        }
    });
});

document.getElementById('history-btn').addEventListener('click', () => {
    const panel = document.getElementById('history-panel');
    panel.classList.toggle('active');
    calculator.updateHistoryDisplay();
});

document.getElementById('clear-history-btn').addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all history?')) {
        calculator.clearHistory();
    }
});

document.getElementById('theme-btn').addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    this.textContent = document.body.classList.contains('dark-mode') ? '☀️ Light' : '🌙 Dark';
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
});

window.addEventListener('load', () => {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
        document.getElementById('theme-btn').textContent = '☀️ Light';
    }
});

const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateKonamiEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateKonamiEasterEgg() {
    const indicator = document.getElementById('easter-egg-indicator');
    indicator.classList.add('active');
    createConfetti();
    setTimeout(() => {
        alert('🎉 KONAMI CODE ACTIVATED! 🎉\n\nYou discovered the hidden Konami Code!\n\nThis calculator features:\n✨ Scientific Functions\n✨ Memory Management\n✨ Calculation History\n✨ Dark/Light Mode\n✨ And MORE hidden features!');
        indicator.classList.remove('active');
    }, 500);
}

let displayClickCount = 0;
document.querySelector('.current-operand').addEventListener('click', () => {
    displayClickCount++;
    if (displayClickCount === 42) {
        activateAnswerEasterEgg();
        displayClickCount = 0;
    }
});

function activateAnswerEasterEgg() {
    const indicator = document.getElementById('easter-egg-indicator');
    indicator.classList.add('active');
    calculator.currentOperand = '42';
    calculator.updateDisplay();
    alert('🌟 THE ANSWER TO LIFE, THE UNIVERSE, AND EVERYTHING IS 42! 🌟\n\n(Hitchhiker\'s Guide to the Galaxy reference)');
    setTimeout(() => {
        indicator.classList.remove('active');
    }, 2000);
}

let secretSequence = '';
document.addEventListener('keypress', (e) => {
    secretSequence += e.key.toLowerCase();
    if (secretSequence.includes('secret')) {
        activateSecretEasterEgg();
        secretSequence = '';
    }
    if (secretSequence.length > 10) {
        secretSequence = secretSequence.slice(-10);
    }
});

function activateSecretEasterEgg() {
    const indicator = document.getElementById('easter-egg-indicator');
    indicator.classList.add('active');
    createConfetti();
    alert('🔐 SECRET MODE UNLOCKED! 🔐\n\nYou found the secret mode by typing "secret"!\n\nBonus features available:\n💡 Binary Converter\n💡 Unit Converter\n💡 Matrix Calculator\n\n(Coming soon in v2.0)');
    setTimeout(() => {
        indicator.classList.remove('active');
    }, 2000);
}

let piClickCount = 0;
document.querySelectorAll('[data-action="pi"]').forEach(btn => {
    btn.addEventListener('click', () => {
        piClickCount++;
        if (piClickCount === 5) {
            alert('🥧 Fun Fact: π (pi) is an irrational number with infinite non-repeating decimals!\n\nπ ≈ 3.14159265358979323846...\n\nPi Day is celebrated on March 14th! 📅');
            piClickCount = 0;
        }
    });
});

function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        document.body.appendChild(confetti);

        let top = -10;
        const speed = Math.random() * 3 + 2;
        const sway = (Math.random() - 0.5) * 4;

        const animation = setInterval(() => {
            top += speed;
            confetti.style.left = (parseInt(confetti.style.left) + sway) + 'px';
            confetti.style.top = top + 'px';
            confetti.style.opacity = 1 - (top / window.innerHeight);

            if (top > window.innerHeight) {
                clearInterval(animation);
                confetti.remove();
            }
        }, 20);
    }
}

document.addEventListener('keydown', (e) => {
    if (['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.'].includes(e.key)) {
        calculator.appendNumber(e.key);
    } else if (e.key === '+') {
        calculator.chooseOperation('+');
    } else if (e.key === '-') {
        calculator.chooseOperation('-');
    } else if (e.key === '*') {
        calculator.chooseOperation('×');
    } else if (e.key === '/') {
        e.preventDefault();
        calculator.chooseOperation('÷');
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculator.compute();
    } else if (e.key === 'Backspace') {
        e.preventDefault();
        calculator.delete();
    }
});
