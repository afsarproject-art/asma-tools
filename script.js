
const categories = [
  { name: "Calculators", icon: "⌗", desc: "Calculate with ease" },
  { name: "Text Tools", icon: "T", desc: "Manage your text" },
  { name: "Converters", icon: "⇄", desc: "Convert different formats" },
  { name: "Utilities", icon: "✦", desc: "Everyday useful tools" },
  { name: "Student Tools", icon: "▤", desc: "Tools for learning" },
  { name: "Image & PDF", icon: "▧", desc: "Work with your files" }
];

const tools = [
  { id:"calculator", name:"Basic Calculator", category:"Calculators", icon:"＋", desc:"Perform everyday mathematical calculations." },
  { id:"percentage", name:"Percentage Calculator", category:"Calculators", icon:"％", desc:"Calculate percentages quickly and easily." },
  { id:"age", name:"Age Calculator", category:"Calculators", icon:"◷", desc:"Calculate your exact age from date of birth." },
  { id:"bmi", name:"BMI Calculator", category:"Calculators", icon:"⚖", desc:"Calculate your body mass index." },
  { id:"gst", name:"GST Calculator", category:"Calculators", icon:"₹", desc:"Calculate GST amount and total price." },
  { id:"tip", name:"Tip Calculator", category:"Calculators", icon:"₹", desc:"Calculate tips and split a bill." },
  { id:"word", name:"Word Counter", category:"Text", icon:"Aa", desc:"Count words, characters and sentences." },
  { id:"case", name:"Case Converter", category:"Text", icon:"Tt", desc:"Change text to uppercase or lowercase." },
  { id:"json", name:"JSON Formatter", category:"Text", icon:"{}", desc:"Format and validate JSON data." },
  { id:"password", name:"Password Generator", category:"Utilities", icon:"⚿", desc:"Generate a strong random password." },
  { id:"clock", name:"Digital Clock", category:"Utilities", icon:"◷", desc:"See the current time and date." },
  { id:"url", name:"URL Encoder / Decoder", category:"Converters", icon:"↗", desc:"Encode or decode URL text." },
  { id:"length", name:"Length Converter", category:"Converters", icon:"↔", desc:"Convert metres, centimetres and kilometres." },
  { id:"date", name:"Date Difference", category:"Calculators", icon:"▦", desc:"Find the number of days between dates." },
  { id:"base64", name:"Base64 Converter", category:"Converters", icon:"B", desc:"Encode and decode Base64 text." },
  { id:"qr", name:"QR Code Generator", category:"Utilities", icon:"▦", desc:"Create a QR code from your text or link." },
  { id:"image", name:"Image Compressor", category:"Image & PDF", icon:"▧", desc:"Reduce image file size in your browser." },
  { id:"resize", name:"Image Resizer", category:"Image & PDF", icon:"⤢", desc:"Resize an image to your required dimensions." },
  { id:"student", name:"Percentage to Grade", category:"Student Tools", icon:"A+", desc:"Calculate a simple grade from percentage." },
  { id:"discount", name:"Discount Calculator", category:"Calculators", icon:"％", desc:"Find the sale price after a discount." }
];

const toolsGrid = document.getElementById("toolsGrid");
const categoryGrid = document.getElementById("categoryGrid");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const modal = document.getElementById("toolModal");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const toolContent = document.getElementById("toolContent");
const toolResult = document.getElementById("toolResult");

let currentFilter = "All";
let activeTool = null;
let clockInterval = null;

document.getElementById("year").textContent = new Date().getFullYear();

function renderCategories() {
  categoryGrid.innerHTML = categories.map(category => `
    <button class="category-card" data-category="${category.name}">
      <span class="category-icon">${category.icon}</span>
      <span><strong>${category.name}</strong><small>${category.desc}</small></span>
    </button>
  `).join("");
}

function renderTools() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = tools.filter(tool => {
    const matchesCategory =
      currentFilter === "All" ||
      tool.category === currentFilter;

    const matchesSearch =
      tool.name.toLowerCase().includes(query) ||
      tool.desc.toLowerCase().includes(query) ||
      tool.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  toolsGrid.innerHTML = filtered.map(tool => `
    <button class="tool-card" data-tool="${tool.id}">
      <span class="tool-icon">${tool.icon}</span>
      <h3>${tool.name}</h3>
      <p>${tool.desc}</p>
      <span class="tool-open">Open tool ↗</span>
    </button>
  `).join("");

  resultCount.textContent = `${filtered.length} tools`;
  emptyState.hidden = filtered.length !== 0;
}

function filterTools(category) {
  currentFilter = category;

  document.querySelectorAll(".filter").forEach(button => {
    button.classList.toggle("active", button.dataset.filter === category);
  });

  renderTools();
}

function field(label, name, type = "text", placeholder = "", value = "") {
  return `
    <label>${label}
      <input name="${name}" type="${type}"
        placeholder="${placeholder}" value="${value}" required>
    </label>
  `;
}

function textarea(label, name, placeholder = "") {
  return `
    <label>${label}
      <textarea name="${name}" placeholder="${placeholder}" required></textarea>
    </label>
  `;
}

function selectField(label, name, options) {
  return `
    <label>${label}
      <select name="${name}">
        ${options.map(option =>
          `<option value="${option[0]}">${option[1]}</option>`
        ).join("")}
      </select>
    </label>
  `;
}

function formHTML(content, buttonText = "Calculate") {
  return `<form class="tool-form">${content}
    <button class="action-button" type="submit">${buttonText}</button>
  </form>`;
}

function openTool(id) {
  const tool = tools.find(item => item.id === id);
  if (!tool) return;

  activeTool = tool;
  clearInterval(clockInterval);

  modalTitle.textContent = tool.name;
  modalCategory.textContent = tool.category;
  modalDescription.textContent = tool.desc;
  toolResult.textContent = "";

  const forms = {
    calculator: formHTML(
      field("First number", "a", "number", "Enter first number") +
      field("Second number", "b", "number", "Enter second number") +
      selectField("Operation", "op", [
        ["+", "Addition (+)"], ["-", "Subtraction (-)"],
        ["*", "Multiplication (×)"], ["/", "Division (÷)"]
      ])
    ),

    percentage: formHTML(
      field("Percentage (%)", "a", "number", "Example: 20") +
      field("Number", "b", "number", "Example: 500")
    ),

    age: formHTML(field("Date of birth", "dob", "date")),

    bmi: formHTML(
      field("Weight (kg)", "weight", "number", "Example: 65") +
      field("Height (cm)", "height", "number", "Example: 170")
    ),

    gst: formHTML(
      field("Amount (₹)", "amount", "number", "Enter amount") +
      field("GST rate (%)", "rate", "number", "Example: 18", "18")
    ),

    tip: formHTML(
      field("Bill amount (₹)", "bill", "number", "Enter bill") +
      field("Tip percentage (%)", "tip", "number", "Example: 10", "10") +
      field("Number of people", "people", "number", "Example: 2", "1")
    ),

    word: formHTML(textarea("Enter your text", "text", "Type or paste your text here..."), "Count text"),

    case: formHTML(
      textarea("Enter your text", "text", "Type your text here...") +
      selectField("Choose format", "mode", [
        ["upper", "UPPERCASE"], ["lower", "lowercase"],
        ["title", "Title Case"], ["sentence", "Sentence case"]
      ]),
      "Convert text"
    ),

    json: formHTML(textarea("Paste JSON", "text", '{"name":"Asma"}'), "Format JSON"),

    password: formHTML(
      field("Password length", "length", "number", "12", "16") +
      `<label><input type="checkbox" name="numbers" checked> Include numbers</label>
       <label><input type="checkbox" name="symbols" checked> Include symbols</label>`,
      "Generate password"
    ),

    clock: `<div class="tool-result" id="clockDisplay"></div>`,

    url: formHTML(
      textarea("Enter text or URL", "text", "Paste your text here...") +
      selectField("Action", "mode", [["encode", "Encode URL"], ["decode", "Decode URL"]]),
      "Convert"
    ),

    length: formHTML(
      field("Value", "value", "number", "Enter value") +
      selectField("From", "from", [
        ["m", "Metres"], ["cm", "Centimetres"], ["km", "Kilometres"],
        ["ft", "Feet"], ["in", "Inches"]
      ]) +
      selectField("To", "to", [
        ["m", "Metres"], ["cm", "Centimetres"], ["km", "Kilometres"],
        ["ft", "Feet"], ["in", "Inches"]
      ])
    ),

    date: formHTML(
      field("Start date", "start", "date") +
      field("End date", "end", "date")
    ),

    base64: formHTML(
      textarea("Enter text", "text", "Type or paste text...") +
      selectField("Action", "mode", [["encode", "Encode"], ["decode", "Decode"]]),
      "Convert"
    ),

    qr: formHTML(
      field("Text or website URL", "text", "text", "https://example.com"),
      "Create QR Code"
    ),

    image: formHTML(
      `<label>Select image
        <input name="file" type="file" accept="image/*" required>
      </label>` +
      field("Image quality (10–100)", "quality", "number", "80", "80"),
      "Compress image"
    ),

    resize: formHTML(
      `<label>Select image
        <input name="file" type="file" accept="image/*" required>
      </label>` +
      field("Width (pixels)", "width", "number", "800") +
      field("Height (pixels)", "height", "number", "600"),
      "Resize image"
    ),

    student: formHTML(
      field("Marks obtained", "marks", "number", "Example: 420") +
      field("Total marks", "total", "number", "Example: 500")
    ),

    discount: formHTML(
      field("Original price (₹)", "price", "number", "Example: 1000") +
      field("Discount (%)", "discount", "number", "Example: 20")
    )
  };

  toolContent.innerHTML = forms[id] || "This tool is not available yet.";

  modal.hidden = false;
  document.body.style.overflow = "hidden";

  if (id === "clock") {
    updateClock();
    clockInterval = setInterval(updateClock, 1000);
  }
}

function updateClock() {
  const display = document.getElementById("clockDisplay");
  if (!display) return;

  const now = new Date();
  display.innerHTML = `
    <strong style="font-size:30px">${now.toLocaleTimeString()}</strong>
    <br>${now.toLocaleDateString(undefined, {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    })}
  `;
}

function closeTool() {
  modal.hidden = true;
  document.body.style.overflow = "";
  clearInterval(clockInterval);
  activeTool = null;
}

function showResult(message, value = "") {
  toolResult.textContent = message;

  if (value !== "") {
    const actions = document.createElement("div");
    actions.className = "result-actions";

    const copyButton = document.createElement("button");
    copyButton.textContent = "Copy result";
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(String(value));
        copyButton.textContent = "Copied!";
      } catch {
        copyButton.textContent = "Copy not supported";
      }
    });

    actions.appendChild(copyButton);
    toolResult.appendChild(actions);
  }
}

function number(data, name) {
  const value = Number(data.get(name));
  if (!Number.isFinite(value)) throw new Error("Please enter valid numbers.");
  return value;
}

function calculateAge(dateString) {
  const birth = new Date(dateString + "T00:00:00");
  const today = new Date();

  if (Number.isNaN(birth.getTime()) || birth > today) {
    throw new Error("Please enter a valid date of birth.");
  }

  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();

  if (days < 0) {
    months--;
    const previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += previousMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  return `${years} years, ${months} months and ${days} days`;
}

function titleCase(text) {
  return text.toLowerCase().replace(/\b\w/g, char => char.toUpperCase());
}

async function processTool(data) {
  const id = activeTool.id;

  try {
    if (id === "calculator") {
      const a = number(data, "a");
      const b = number(data, "b");
      const op = data.get("op");
      if (op === "/" && b === 0) throw new Error("Cannot divide by zero.");
      const result = { "+":a+b, "-":a-b, "*":a*b, "/":a/b }[op];
      showResult(`Result: ${result}`, result);
    }

    else if (id === "percentage") {
      const result = number(data, "a") / 100 * number(data, "b");
      showResult(`Result: ${result}`, result);
    }

    else if (id === "age") {
      const result = calculateAge(data.get("dob"));
      showResult(`Your age is ${result}`, result);
    }

    else if (id === "bmi") {
      const weight = number(data, "weight");
      const height = number(data, "height") / 100;
      if (weight <= 0 || height <= 0) throw new Error("Enter positive values.");
      const bmi = weight / (height * height);
      let status = bmi < 18.5 ? "Underweight" :
        bmi < 25 ? "Normal weight" :
        bmi < 30 ? "Overweight" : "Obesity";
      showResult(`Your BMI: ${bmi.toFixed(1)} — ${status}`, bmi.toFixed(1));
    }

    else if (id === "gst") {
      const amount = number(data, "amount");
      const rate = number(data, "rate");
      const gst = amount * rate / 100;
      const total = amount + gst;
      showResult(`GST: ₹${gst.toFixed(2)} | Total: ₹${total.toFixed(2)}`, total.toFixed(2));
    }

    else if (id === "tip") {
      const bill = number(data, "bill");
      const tip = number(data, "tip");
      const people = number(data, "people");
      if (people <= 0) throw new Error("People must be at least 1.");
      const total = bill + bill * tip / 100;
      showResult(`Total: ₹${total.toFixed(2)} | Each person: ₹${(total/people).toFixed(2)}`, (total/people).toFixed(2));
    }

    else if (id === "word") {
      const text = data.get("text");
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      const characters = text.length;
      const noSpaces = text.replace(/\s/g, "").length;
      const sentences = text.split(/[.!?]+/).filter(s => s.trim()).length;
      showResult(`Words: ${words} | Characters: ${characters} | Without spaces: ${noSpaces} | Sentences: ${sentences}`);
    }

    else if (id === "case") {
      const text = data.get("text");
      const mode = data.get("mode");
      let result = text;
      if (mode === "upper") result = text.toUpperCase();
      if (mode === "lower") result = text.toLowerCase();
      if (mode === "title") result = titleCase(text);
      if (mode === "sentence") result = text.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase());
      showResult(result, result);
    }

    else if (id === "json") {
      const result = JSON.stringify(JSON.parse(data.get("text")), null, 2);
      showResult(result, result);
    }

    else if (id === "password") {
      const length = number(data, "length");
      if (!Number.isInteger(length) || length < 4 || length > 128) {
        throw new Error("Password length must be between 4 and 128.");
      }
      let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
      if (data.get("numbers")) chars += "0123456789";
      if (data.get("symbols")) chars += "!@#$%^&*()-_=+";
      const random = new Uint32Array(length);
      crypto.getRandomValues(random);
      const result = Array.from(random, n => chars[n % chars.length]).join("");
      showResult(result, result);
    }

    else if (id === "url") {
      const text = data.get("text");
      const result = data.get("mode") === "encode"
        ? encodeURIComponent(text) : decodeURIComponent(text);
      showResult(result, result);
    }

    else if (id === "length") {
      const factors = { m:1, cm:.01, km:1000, ft:.3048, in:.0254 };
      const value = number(data, "value");
      const result = value * factors[data.get("from")] / factors[data.get("to")];
      showResult(`Result: ${result.toFixed(6)} ${data.get("to")}`, result);
    }

    else if (id === "date") {
      const start = new Date(data.get("start") + "T00:00:00");
      const end = new Date(data.get("end") + "T00:00:00");
      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
        throw new Error("Please select both dates.");
      }
      const days = Math.abs(Math.round((end - start) / 86400000));
      showResult(`Difference: ${days} days`, days);
    }

    else if (id === "base64") {
      const text = data.get("text");
      const result = data.get("mode") === "encode"
        ? btoa(unescape(encodeURIComponent(text)))
        : decodeURIComponent(escape(atob(text.trim())));
      showResult(result, result);
    }

    else if (id === "qr") {
      const text = data.get("text").trim();
      if (!text) throw new Error("Enter some text or a URL.");
      const image = document.createElement("img");
      image.src = "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=" + encodeURIComponent(text);
      image.alt = "Generated QR Code";
      image.style.display = "block";
      image.style.width = "220px";
      image.style.maxWidth = "100%";
      image.style.margin = "10px auto";
      image.style.borderRadius = "8px";
      toolResult.replaceChildren(image);
      const note = document.createElement("p");
      note.textContent = "QR code generated. Internet connection is required for this service.";
      toolResult.appendChild(note);
    }

    else if (id === "image" || id === "resize") {
      await processImage(data, id);
    }

    else if (id === "student") {
      const marks = number(data, "marks");
      const total = number(data, "total");
      if (total <= 0 || marks < 0 || marks > total) throw new Error("Check the marks entered.");
      const percent = marks / total * 100;
      const grade = percent >= 90 ? "A+" : percent >= 80 ? "A" :
        percent >= 70 ? "B" : percent >= 60 ? "C" :
        percent >= 40 ? "D" : "Needs improvement";
      showResult(`Percentage: ${percent.toFixed(2)}% | Grade: ${grade}`);
    }

    else if (id === "discount") {
      const price = number(data, "price");
      const discount = number(data, "discount");
      if (price < 0 || discount < 0 || discount > 100) throw new Error("Enter a valid price and discount.");
      const saved = price * discount / 100;
      const finalPrice = price - saved;
      showResult(`You save: ₹${saved.toFixed(2)} | Final price: ₹${finalPrice.toFixed(2)}`, finalPrice.toFixed(2));
    }

  } catch (error) {
    showResult("Error: " + error.message);
  }
}

async function processImage(data, mode) {
  const file = data.get("file");
  if (!file || !file.type.startsWith("image/")) {
    throw new Error("Please select a valid image.");
  }

  const image = new Image();
  const objectUrl = URL.createObjectURL(file);

  try {
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = reject;
      image.src = objectUrl;
    });

    let width = image.naturalWidth;
    let height = image.naturalHeight;

    if (mode === "resize") {
      width = number(data, "width");
      height = number(data, "height");
      if (width < 1 || height < 1 || width > 6000 || height > 6000) {
        throw new Error("Dimensions must be between 1 and 6000 pixels.");
      }
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d");
    context.drawImage(image, 0, 0, width, height);

    const quality = mode === "image"
      ? Math.min
