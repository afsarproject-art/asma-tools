
"use strict";

/* =====================================
   ASMA TOOLS - MAIN JAVASCRIPT
   ===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const tools = [
    { id: "calculator", name: "Basic Calculator", category: "Calculators", desc: "Add, subtract, multiply and divide.", icon: "🧮" },
    { id: "percentage", name: "Percentage Calculator", category: "Calculators", desc: "Calculate percentages easily.", icon: "%" },
    { id: "age", name: "Age Calculator", category: "Calculators", desc: "Calculate your exact age.", icon: "🎂" },
    { id: "bmi", name: "BMI Calculator", category: "Calculators", desc: "Check your body mass index.", icon: "⚖️" },
    { id: "gst", name: "GST Calculator", category: "Calculators", desc: "Calculate GST amount and total.", icon: "₹" },
    { id: "tip", name: "Tip Calculator", category: "Calculators", desc: "Calculate tip and bill split.", icon: "💰" },
    { id: "word", name: "Word Counter", category: "Text Tools", desc: "Count words, characters and lines.", icon: "📝" },
    { id: "case", name: "Case Converter", category: "Text Tools", desc: "Change text letter case.", icon: "🔠" },
    { id: "json", name: "JSON Formatter", category: "Text Tools", desc: "Format and validate JSON text.", icon: "{ }" },
    { id: "password", name: "Password Generator", category: "Utilities", desc: "Create a strong random password.", icon: "🔐" },
    { id: "clock", name: "Digital Clock", category: "Utilities", desc: "See the current time and date.", icon: "🕒" },
    { id: "url", name: "URL Encoder / Decoder", category: "Text Tools", desc: "Encode or decode URL text.", icon: "🔗" },
    { id: "length", name: "Length Converter", category: "Converters", desc: "Convert common length units.", icon: "📏" },
    { id: "date", name: "Date Difference", category: "Calculators", desc: "Find the days between two dates.", icon: "📅" },
    { id: "base64", name: "Base64 Converter", category: "Converters", desc: "Encode and decode Base64 text.", icon: "🔄" },
    { id: "qr", name: "QR Code Generator", category: "Utilities", desc: "Create a QR code from text or a link.", icon: "▦" },
    { id: "compress", name: "Image Compressor", category: "Image & PDF", desc: "Reduce image file size.", icon: "🖼️" },
    { id: "resize", name: "Image Resizer", category: "Image & PDF", desc: "Resize an image by dimensions.", icon: "📐" },
    { id: "grade", name: "Percentage to Grade", category: "Student Tools", desc: "Convert marks percentage into a grade.", icon: "🎓" },
    { id: "discount", name: "Discount Calculator", category: "Calculators", desc: "Calculate sale price after discount.", icon: "🏷️" }
  ];

  const categories = [
    "All Tools",
    "Calculators",
    "Text Tools",
    "Converters",
    "Utilities",
    "Student Tools",
    "Image & PDF"
  ];

  const toolsGrid = document.getElementById("toolsGrid");
  const categoryGrid = document.getElementById("categoryGrid");
  const searchInput = document.getElementById("searchInput");
  const resultCount = document.getElementById("resultCount");
  const filterRow = document.querySelector(".filter-row");

  let activeCategory = "All Tools";

  if (!toolsGrid) {
    console.error("ASMA TOOLS: toolsGrid element not found.");
    return;
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  function renderCategories() {
    if (categoryGrid) {
      categoryGrid.innerHTML = categories
        .filter(category => category !== "All Tools")
        .map(category => `
          <button class="category-card" type="button"
            data-category="${escapeHTML(category)}">
            <span>${escapeHTML(category)}</span>
            <small>${tools.filter(t => t.category === category).length} tools</small>
          </button>
        `).join("");
    }

    if (filterRow) {
      filterRow.innerHTML = categories.map(category => `
        <button type="button"
          class="filter-btn ${category === activeCategory ? "active" : ""}"
          data-category="${escapeHTML(category)}">
          ${escapeHTML(category)}
        </button>
      `).join("");
    }
  }

  function renderTools() {
    const search = searchInput ? searchInput.value.trim().toLowerCase() : "";

    const filtered = tools.filter(tool => {
      const categoryMatch =
        activeCategory === "All Tools" || tool.category === activeCategory;

      const searchMatch =
        tool.name.toLowerCase().includes(search) ||
        tool.desc.toLowerCase().includes(search) ||
        tool.category.toLowerCase().includes(search);

      return categoryMatch && searchMatch;
    });

    toolsGrid.innerHTML = filtered.length
      ? filtered.map(tool => `
        <article class="tool-card">
          <div class="tool-icon">${tool.icon}</div>
          <h3>${escapeHTML(tool.name)}</h3>
          <p>${escapeHTML(tool.desc)}</p>
          <span class="tool-category">${escapeHTML(tool.category)}</span>
          <button class="use-tool-btn" type="button"
            data-tool="${tool.id}">Use Tool →</button>
        </article>
      `).join("")
      : `<p class="no-results">No tools found. Try another search.</p>`;

    if (resultCount) {
      resultCount.textContent = `${filtered.length} tools available`;
    }

    if (filterRow) {
      filterRow.querySelectorAll(".filter-btn").forEach(button => {
        button.classList.toggle(
          "active",
          button.dataset.category === activeCategory
        );
      });
    }
  }

  /* Create tool window */

  const modal = document.createElement("div");
  modal.className = "asma-tool-modal";
  modal.innerHTML = `
    <div class="asma-modal-box">
      <div class="asma-modal-header">
        <h2 id="asmaModalTitle">ASMA TOOLS</h2>
        <button type="button" id="asmaModalClose" aria-label="Close">✕</button>
      </div>
      <div id="asmaToolContent"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const modalTitle = modal.querySelector("#asmaModalTitle");
  const toolContent = modal.querySelector("#asmaToolContent");

  const modalStyle = document.createElement("style");
  modalStyle.textContent = `
    .asma-tool-modal {
      display:none; position:fixed; inset:0; z-index:99999;
      background:rgba(0,0,0,.72); padding:18px;
      align-items:center; justify-content:center;
    }
    .asma-tool-modal.show { display:flex; }
    .asma-modal-box {
      background:#fff; color:#222; width:100%; max-width:520px;
      max-height:90vh; overflow:auto; border-radius:16px;
      padding:22px; box-shadow:0 10px 40px rgba(0,0,0,.25);
    }
    .asma-modal-header {
      display:flex; align-items:center; justify-content:space-between;
      gap:12px; margin-bottom:20px;
    }
    .asma-modal-header h2 { margin:0; font-size:21px; }
    #asmaModalClose {
      border:0; background:#eee; border-radius:50%;
      width:36px; height:36px; font-size:18px; cursor:pointer;
    }
    .asma-tool-form { display:grid; gap:13px; }
    .asma-tool-form label { display:grid; gap:6px; font-weight:600; }
    .asma-tool-form input, .asma-tool-form textarea,
    .asma-tool-form select {
      width:100%; box-sizing:border-box; padding:11px;
      border:1px solid #ccc; border-radius:8px; font-size:15px;
    }
    .asma-tool-form textarea { min-height:110px; resize:vertical; }
    .asma-tool-form button, .asma-action-btn {
      border:0; border-radius:8px; padding:12px 16px;
      background:#1769e0; color:#fff; cursor:pointer;
      font-weight:600; font-size:15px;
    }
    .asma-result {
      margin-top:15px; padding:13px; border-radius:8px;
      background:#f1f5fb; color:#17233b; overflow-wrap:anywhere;
      white-space:pre-wrap;
    }
    .asma-result:empty { display:none; }
    .asma-clock { font-size:30px; font-weight:700; text-align:center; padding:20px; }
    .asma-muted { color:#666; font-size:13px; }
  `;
  document.head.appendChild(modalStyle);

  function closeTool() {
    modal.classList.remove("show");
    toolContent.innerHTML = "";
  }

  modal.querySelector("#asmaModalClose").addEventListener("click", closeTool);

  modal.addEventListener("click", event => {
    if (event.target === modal) closeTool();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeTool();
  });

  function inputField(label, name, type = "number", placeholder = "") {
    return `
      <label>${label}
        <input name="${name}" type="${type}"
          placeholder="${placeholder}" ${type === "number" ? 'step="any"' : ""} required>
      </label>`;
  }

  function textArea(label, name, placeholder = "") {
    return `
      <label>${label}
        <textarea name="${name}" placeholder="${placeholder}" required></textarea>
      </label>`;
  }

  function selectField(label, name, options) {
    return `
      <label>${label}
        <select name="${name}">
          ${options.map(option =>
            `<option value="${option[0]}">${option[1]}</option>`
          ).join("")}
        </select>
      </label>`;
  }

  function showForm(title, fields, buttonText = "Calculate") {
    modalTitle.textContent = title;
    toolContent.innerHTML = `
      <form class="asma-tool-form" id="asmaForm">
        ${fields}
        <button type="submit">${buttonText}</button>
      </form>
      <div class="asma-result" id="asmaResult"></div>
    `;
  }

  function showResult(message) {
    const result = document.getElementById("asmaResult");
    if (result) result.textContent = message;
  }

  function number(data, name) {
    return Number(data.get(name));
  }

  function openTool(id) {
    const tool = tools.find(item => item.id === id);
    if (!tool) return;

    modal.classList.add("show");

    switch (id) {
      case "calculator":
        showForm(tool.name,
          inputField("First number", "a") +
          selectField("Operation", "op", [
            ["+", "Addition (+)"],
            ["-", "Subtraction (-)"],
            ["*", "Multiplication (×)"],
            ["/", "Division (÷)"]
          ]) +
          inputField("Second number", "b")
        );
        break;

      case "percentage":
        showForm(tool.name,
          inputField("Number", "a") +
          inputField("Percentage (%)", "b")
        );
        break;

      case "age":
        showForm(tool.name,
          `<label>Date of birth
            <input type="date" name="dob" required max="${new Date().toISOString().slice(0,10)}">
          </label>`
        );
        break;

      case "bmi":
        showForm(tool.name,
          inputField("Weight (kg)", "weight") +
          inputField("Height (cm)", "height")
        );
        break;

      case "gst":
        showForm(tool.name,
          inputField("Amount (₹)", "amount") +
          inputField("GST rate (%)", "rate")
        );
        break;

      case "tip":
        showForm(tool.name,
          inputField("Bill amount (₹)", "bill") +
          inputField("Tip percentage (%)", "tip") +
          inputField("Number of people", "people")
        );
        break;

      case "word":
        showForm(tool.name, textArea("Enter your text", "text", "Write or paste text here..."));
        break;

      case "case":
        showForm(tool.name,
          textArea("Enter your text", "text") +
          selectField("Choose case", "mode", [
            ["upper", "UPPERCASE"],
            ["lower", "lowercase"],
            ["title", "Title Case"],
            ["sentence", "Sentence case"]
          ])
        );
        break;

      case "json":
        showForm(tool.name, textArea("Paste JSON", "text", '{"name":"Asma"}'), "Format JSON");
        break;

      case "password":
        showForm(tool.name,
          inputField("Password length (4–64)", "length") +
          `<label><input type="checkbox" name="upper" checked> Include uppercase letters</label>
           <label><input type="checkbox" name="numbers" checked> Include numbers</label>
           <label><input type="checkbox" name="symbols" checked> Include symbols</label>`,
          "Generate Password"
        );
        break;

      case "clock":
        modalTitle.textContent = tool.name;
        toolContent.innerHTML = `
          <div class="asma-clock" id="asmaClock"></div>
          <p class="asma-muted" style="text-align:center">Your device's local time</p>
        `;
        const updateClock = () => {
          const clock = document.getElementById("asmaClock");
          if (clock && modal.classList.contains("show")) {
            clock.textContent = new Date().toLocaleString();
          }
        };
        updateClock();
        const clockTimer = setInterval(() => {
          if (!modal.classList.contains("show")) {
            clearInterval(clockTimer);
          } else {
            updateClock();
          }
        }, 1000);
        break;

      case "url":
        showForm(tool.name,
          textArea("Enter text or URL", "text") +
          selectField("Action", "mode", [
            ["encode", "Encode"],
            ["decode", "Decode"]
          ])
        );
        break;

      case "length":
        showForm(tool.name,
          inputField("Value", "value") +
          selectField("From", "from", [
            ["m", "Meters"], ["km", "Kilometers"],
            ["cm", "Centimeters"], ["mm", "Millimeters"],
            ["mi", "Miles"], ["ft", "Feet"], ["in", "Inches"]
          ]) +
          selectField("To", "to", [
            ["m", "Meters"], ["km", "Kilometers"],
            ["cm", "Centimeters"], ["mm", "Millimeters"],
            ["mi", "Miles"], ["ft", "Feet"], ["in", "Inches"]
          ])
        );
        break;

      case "date":
        showForm(tool.name,
          `<label>Start date<input type="date" name="start" required></label>
           <label>End date<input type="date" name="end" required></label>`
        );
        break;

      case "base64":
        showForm(tool.name,
          textArea("Enter text", "text") +
          selectField("Action", "mode", [
            ["encode", "Encode"],
            ["decode", "Decode"]
          ])
        );
        break;

      case "qr":
        showForm(tool.name,
          `<label>Text or website URL
            <input type="text" name="text" placeholder="https://example.com" required>
          </label>`,
          "Generate QR Code"
        );
        break;

      case "compress":
        showForm(tool.name,
          `<label>Select image<input type="file" name="image" accept="image/*" required></label>
           ${inputField("Quality (1–100)", "quality")}`,
          "Compress Image"
        );
        break;

      case "resize":
        showForm(tool.name,
          `<label>Select image<input type="file" name="image" accept="image/*" required></label>
           ${inputField("Width in pixels", "width")}
           ${inputField("Height in pixels", "height")}
           <label><input type="checkbox" name="keep" checked> Keep aspect ratio</label>`,
          "Resize Image"
        );
        break;

      case "grade":
        showForm(tool.name,
          inputField("Obtained marks", "marks") +
          inputField("Total marks", "total")
        );
        break;

      case "discount":
        showForm(tool.name,
          inputField("Original price (₹)", "price") +
          inputField("Discount (%)", "discount")
        );
        break;
    }
  }

  /* Tool calculations */

  toolContent.addEventListener("submit", async event => {
    if (event.target.id !== "asmaForm") return;
    event.preventDefault();

    const data = new FormData(event.target);
    const id = tools.find(tool => tool.name === modalTitle.textContent)?.id;

    try {
      switch (id) {
        case "calculator": {
          const a = number(data, "a");
          const b = number(data, "b");
          const op = data.get("op");
          if (op === "/" && b === 0) throw new Error("Cannot divide by zero.");
          const answer = { "+": a + b, "-": a - b, "*": a * b, "/": a / b }[op];
          showResult(`Answer: ${answer}`);
          break;
        }

        case "percentage": {
          const a = number(data, "a");
          const b = number(data, "b");
          showResult(`${b}% of ${a} = ${(a * b / 100).toFixed(2)}`);
          break;
        }

        case "age": {
          const dob = new Date(data.get("dob") + "T00:00:00");
          const today = new Date();
          if (Number.isNaN(dob.getTime()) || dob > today) throw new Error("Enter a valid date of birth.");
          let years = today.getFullYear() - dob.getFullYear();
          let months = today.getMonth() - dob.getMonth();
          let days = today.getDate() - dob.getDate();
          if (days < 0) {
            months--;
            days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
          }
          if (months < 0) {
            years--;
            months += 12;
          }
          showResult(`Your age is ${years} years, ${months} months and ${days} days.`);
          break;
        }

        case "bmi": {
          const weight = number(data, "weight");
          const height = number(data, "height") / 100;
          if (weight <= 0 || height <= 0) throw new Error("Enter valid positive values.");
          const bmi = weight / (height * height);
          const status = bmi < 18.5 ? "Underweight" :
            bmi < 25 ? "Normal weight" :
            bmi < 30 ? "Overweight" : "Obesity";
          showResult(`Your BMI: ${bmi.toFixed(2)}\nCategory: ${status}`);
          break;
        }

        case "gst": {
          const amount = number(data, "amount");
          const rate = number(data, "rate");
          const gst = amount * rate / 100;
          showResult(`GST amount: ₹${gst.toFixed(2)}\nTotal amount: ₹${(amount + gst).toFixed(2)}`);
          break;
        }

        case "tip": {
          const bill = number(data, "bill");
          const tip = number(data, "tip");
          const people = number(data, "people");
          if (people < 1) throw new Error("Number of people must be at least 1.");
          const tipAmount = bill * tip / 100;
          showResult(`Tip: ₹${tipAmount.toFixed(2)}\nTotal: ₹${(bill + tipAmount).toFixed(2)}\nEach person pays: ₹${((bill + tipAmount) / people).toFixed(2)}`);
          break;
        }

        case "word": {
          const text = data.get("text");
          const words = text.trim() ? text.trim().split(/\s+/).length : 0;
          const lines = text ? text.split(/\r\n|\r|\n/).length : 0;
          showResult(`Words: ${words}\nCharacters: ${text.length}\nCharacters without spaces: ${text.replace(/\s/g, "").length}\nLines: ${lines}`);
          break;
        }

        case "case": {
          const text = data.get("text");
          const mode = data.get("mode");
          let output = text;
          if (mode === "upper") output = text.toUpperCase();
          if (mode === "lower") output = text.toLowerCase();
          if (mode === "title") output = text.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
          if (mode === "sentence") output = text.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, c => c.toUpperCase());
          showResult(output);
          break;
        }

        case "json": {
          const parsed = JSON.parse(data.get("text"));
          showResult(JSON.stringify(parsed, null, 2));
          break;
        }

        case "password": {
          const length = number(data, "length");
          if (!Number.isInteger(length) || length < 4 || length > 64) throw new Error("Length must be between 4 and 64.");
          let chars = "abcdefghijklmnopqrstuvwxyz";
          if (data.has("upper")) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
          if (data.has("numbers")) chars += "0123456789";
          if (data.has("symbols")) chars += "!@#$%^&*()-_=+";
          const random = new Uint32Array(length);
        
