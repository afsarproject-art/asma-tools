
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const toolsGrid = document.getElementById("toolsGrid");
const toolCards = document.querySelectorAll(".tool-card");
const categories = document.querySelectorAll(".category");
const toolCount = document.getElementById("toolCount");
const noResults = document.getElementById("noResults");

const modal = document.getElementById("toolModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

let generatedPassword = "";

function updateClock() {
    const clock = document.getElementById("liveClock");

    clock.textContent = new Date().toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();

function filterTools() {
    const search = searchInput.value.toLowerCase().trim();
    const activeCategory = document.querySelector(".category.active").dataset.category;

    let visibleCount = 0;

    toolCards.forEach(card => {
        const name = card.dataset.name.toLowerCase();
        const description = card.textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch = name.includes(search) || description.includes(search);
        const matchesCategory = activeCategory === "all" || category === activeCategory;

        const visible = matchesSearch && matchesCategory;

        card.hidden = !visible;

        if (visible) {
            visibleCount++;
        }
    });

    toolCount.textContent = visibleCount + (visibleCount === 1 ? " Tool" : " Tools");
    noResults.hidden = visibleCount !== 0;
}

categories.forEach(button => {
    button.addEventListener("click", () => {
        categories.forEach(item => item.classList.remove("active"));

        button.classList.add("active");
        filterTools();
    });
});

searchInput.addEventListener("input", filterTools);
searchButton.addEventListener("click", filterTools);

function showResult(message) {
    document.getElementById("result").textContent = message;
}

function openTool(type) {
    const tools = {
        calculator: {
            title: "Basic Calculator",
            html: `
                <div class="field">
                    <label>First Number</label>
                    <input type="number" id="numberOne" placeholder="Enter first number">
                </div>
                <div class="field">
                    <label>Operation</label>
                    <select id="operation">
                        <option value="+">Addition (+)</option>
                        <option value="-">Subtraction (-)</option>
                        <option value="*">Multiplication (×)</option>
                        <option value="/">Division (÷)</option>
                    </select>
                </div>
                <div class="field">
                    <label>Second Number</label>
                    <input type="number" id="numberTwo" placeholder="Enter second number">
                </div>
                <button class="primary-button" id="calculateButton">Calculate</button>
                <div class="result" id="result">Your answer will appear here.</div>
            `,
            setup: () => {
                document.getElementById("calculateButton").onclick = calculate;
            }
        },

        percentage: {
            title: "Percentage Calculator",
            html: `
                <div class="field">
                    <label>Percentage (%)</label>
                    <input type="number" id="percentageValue" placeholder="Example: 20">
                </div>
                <div class="field">
                    <label>Total Number</label>
                    <input type="number" id="totalNumber" placeholder="Example: 500">
                </div>
                <button class="primary-button" id="calculateButton">Calculate</button>
                <div class="result" id="result">Your answer will appear here.</div>
            `,
            setup: () => {
                document.getElementById("calculateButton").onclick = calculatePercentage;
            }
        },

        age: {
            title: "Age Calculator",
            html: `
                <div class="field">
                    <label>Date of Birth</label>
                    <input type="date" id="birthDate">
                </div>
                <button class="primary-button" id="calculateButton">Calculate Age</button>
                <div class="result" id="result">Your age will appear here.</div>
            `,
            setup: () => {
                document.getElementById("calculateButton").onclick = calculateAge;
            }
        },

        bmi: {
            title: "BMI Calculator",
            html: `
                <div class="field">
                    <label>Weight (kg)</label>
                    <input type="number" id="weight" placeholder="Example: 65">
                </div>
                <div class="field">
                    <label>Height (cm)</label>
                    <input type="number" id="height" placeholder="Example: 170">
                </div>
                <button class="primary-button" id="calculateButton">Calculate BMI</button>
                <div class="result" id="result">Your BMI will appear here.</div>
            `,
            setup: () => {
                document.getElementById("calculateButton").onclick = calculateBMI;
            }
        },

        word: {
            title: "Word Counter",
            html: `
                <div class="field">
                    <label>Enter Your Text</label>
                    <textarea id="textInput" placeholder="Type or paste your text here..."></textarea>
                </div>
                <div class="result" id="result">
                    Words: 0 | Characters: 0
                </div>
            `,
            setup: () => {
                document.getElementById("textInput").addEventListener("input", countWords);
            }
        },

        password: {
            title: "Password Generator",
            html: `
                <div class="field">
                    <label>Password Length</label>
                    <input type="number" id="passwordLength" value="16" min="6" max="64">
                </div>
                <button class="primary-button" id="generateButton">Generate Password</button>
                <div class="result" id="result">Your password will appear here.</div>
                <button class="primary-button" id="copyButton" style="margin-top:12px">Copy Password</button>
            `,
            setup: () => {
                document.getElementById("generateButton").onclick = generatePassword;
                document.getElementById("copyButton").onclick = copyPassword;
            }
        },

        clock: {
            title: "Digital Clock",
            html: `
                <div class="result" id="digitalClock" style="text-align:center;font-size:30px;font-weight:bold">
                    00:00:00
                </div>
                <p style="margin-top:12px;color:#718096">Your device's local time.</p>
            `,
            setup: updateDigitalClock
        }
    };

    const tool = tools[type];

    if (!tool) return;

    modalTitle.textContent = tool.title;
    modalBody.innerHTML = tool.html;

    modal.classList.add("show");
    tool.setup();
}

function calculate() {
    const first = document.getElementById("numberOne").value;
    const second = document.getElementById("numberTwo").value;
    const operation = document.getElementById("operation").value;

    if (first === "" || second === "") {
        showResult("Please enter both numbers.");
        return;
    }

    const a = Number(first);
    const b = Number(second);
    let answer;

    switch (operation) {
        case "+":
            answer = a + b;
            break;
        case "-":
            answer = a - b;
            break;
        case "*":
            answer = a * b;
            break;
        case "/":
            if (b === 0) {
                showResult("Cannot divide by zero.");
                return;
            }
            answer = a / b;
            break;
    }

    showResult("Answer: " + answer);
}

function calculatePercentage() {
    const percentage = document.getElementById("percentageValue").value;
    const total = document.getElementById("totalNumber").value;

    if (percentage === "" || total === "") {
        showResult("Please enter both values.");
        return;
    }

    const answer = Number(percentage) * Number(total) / 100;

    showResult(percentage + "% of " + total + " = " + answer);
}

function calculateAge() {
    const value = document.getElementById("birthDate").value;

    if (!value) {
        showResult("Please select your date of birth.");
        return;
    }

    const birthDate = new Date(value + "T00:00:00");
    const today = new Date();

    if (birthDate > today) {
        showResult("Date of birth cannot be in the future.");
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    showResult(
        "Your Age: " + years + " Years, " +
        months + " Months, " + days + " Days"
    );
}

function calculateBMI() {
    const weight = Number(document.getElementById("weight").value);
    const height = Number(document.getElementById("height").value);

    if (weight <= 0 || height <= 0) {
        showResult("Please enter valid weight and height.");
        return;
    }

    const bmi = weight / Math.pow(height / 100, 2);

    let category;

    if (bmi < 18.5) {
        category = "Below usual adult range";
    } else if (bmi < 25) {
        category = "Usual adult range";
    } else if (bmi < 30) {
        category = "Above usual adult range";
    } else {
        category = "High adult BMI range";
    }

    showResult("Your BMI: " + bmi.toFixed(1) + " - " + category);
}

function countWords() {
    const text = document.getElementById("textInput").value;

    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const characters = text.length;
    const withoutSpaces = text.replace(/\s/g, "").length;

    showResult(
        "Words: " + words +
        " | Characters: " + characters +
        " | Without Spaces: " + withoutSpaces
    );
}

function generatePassword() {
    const length = Number(document.getElementById("passwordLength").value);

    if (!Number.isInteger(length) || length < 6 || length > 64) {
        showResult("Choose a password length between 6 and 64.");
        return;
    }

    const characters = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*";
    const randomValues = new Uint32Array(length);

    crypto.getRandomValues(randomValues);

    generatedPassword = Array.from(randomValues, value => {
        return characters[value % characters.length];
    }).join("");

    showResult(generatedPassword);
}

async function copyPassword() {
    if (!generatedPassword) {
        showResult("Generate a password first.");
        return;
    }

    try {
        await navigator.clipboard.writeText(generatedPassword);
        showResult("Password copied successfully!");
    } catch {
        showResult("Please select and copy the password manually.");
    }
}

function updateDigitalClock() {
    const clock = document.getElementById("digitalClock");

    if (clock) {
        clock.textContent = new Date().toLocaleTimeString();
    }
}

const clockInterval = setInterval(updateDigitalClock, 1000);

function closeTool() {
    modal.classList.remove("show");
}

closeModal.addEventListener("click", closeTool);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeTool();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeTool();
    }
});

document.querySelectorAll(".tool-button").forEach(button => {
    button.addEventListener("click", () => {
        openTool(button.dataset.tool);
    });
});

filterTools();
