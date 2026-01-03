
/**
 * Logic implementations for all 50+ tools
 */
const LOGIC = {
  // Calculators
  age: (vals) => {
    if (!vals.date1) return "Please select a birth date.";
    const bday = new Date(vals.date1);
    const now = new Date();
    let age = now.getFullYear() - bday.getFullYear();
    const m = now.getMonth() - bday.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < bday.getDate())) age--;
    return `Age: ${age} Years old`;
  },
  bmi: (vals) => {
    const h = parseFloat(vals.val1) / 100;
    const w = parseFloat(vals.val2);
    if (!h || !w || h <= 0 || w <= 0) return "Please enter valid weight and height.";
    const bmi = (w / (h * h)).toFixed(2);
    let cat = "Normal";
    if (bmi < 18.5) cat = "Underweight";
    else if (bmi >= 25 && bmi < 30) cat = "Overweight";
    else if (bmi >= 30) cat = "Obese";
    return `BMI Score: ${bmi}\nCategory: ${cat}`;
  },
  emi: (vals) => {
    const p = parseFloat(vals.val1);
    const r = parseFloat(vals.val2) / 12 / 100;
    const n = parseFloat(vals.val3);
    if (!p || !r || !n) return "Please fill all loan fields.";
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return `Monthly EMI: $${emi.toFixed(2)}\nTotal Payment: $${(emi * n).toFixed(2)}`;
  },
  gst: (vals) => {
    const amt = parseFloat(vals.val1);
    const perc = parseFloat(vals.val2) || 18;
    if (!amt) return "Enter base amount.";
    const gst = amt * (perc / 100);
    return `GST (${perc}%): $${gst.toFixed(2)}\nTotal: $${(amt + gst).toFixed(2)}`;
  },
  discount: (vals) => {
    const p = parseFloat(vals.val1);
    const d = parseFloat(vals.val2);
    if (!p || isNaN(d)) return "Enter original price and discount.";
    const savings = p * (d / 100);
    return `You Save: $${savings.toFixed(2)}\nFinal Price: $${(p - savings).toFixed(2)}`;
  },
  salary: (vals) => {
    const annual = parseFloat(vals.val1);
    if (!annual) return "Enter annual salary.";
    return `Monthly: $${(annual / 12).toFixed(2)}\nBi-Weekly: $${(annual / 26).toFixed(2)}\nWeekly: $${(annual / 52).toFixed(2)}\nHourly: $${(annual / 2080).toFixed(2)}`;
  },

  // Generators
  password: (vals) => {
    const len = parseInt(vals.val1) || 12;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
    let res = "";
    for (let i = 0; i < len; i++) res += chars.charAt(Math.floor(Math.random() * chars.length));
    return res;
  },
  uuid: () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  },
  random: (vals) => {
    const min = parseInt(vals.val1) || 0;
    const max = parseInt(vals.val2) || 100;
    return `Result: ${Math.floor(Math.random() * (max - min + 1)) + min}`;
  },
  qr: (vals) => {
    const data = vals.text || "https://google.com";
    return `<img src="https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(data)}&size=200x200" alt="QR Code" style="display: block; margin: 10px auto;" />`;
  },

  // Text Tools
  word: (vals) => {
    const t = (vals.text || "").trim();
    if (!t) return "Words: 0\nChars: 0";
    return `Words: ${t.split(/\s+/).length}\nCharacters: ${t.length}\nLines: ${t.split('\n').length}`;
  },
  case: (vals) => {
    const t = vals.text || "";
    return `UPPERCASE:\n${t.toUpperCase()}\n\nlowercase:\n${t.toLowerCase()}`;
  },
  reverse: (vals) => (vals.text || "").split("").reverse().join(""),
  json: (vals) => {
    try {
      return JSON.stringify(JSON.parse(vals.text), null, 2);
    } catch (e) { return "Error: Invalid JSON format."; }
  },
  base64: (vals) => {
    try {
      return btoa(vals.text || "");
    } catch (e) { return "Error encoding to Base64."; }
  },
  
  // Fun
  dice: () => `🎲 You rolled a ${Math.ceil(Math.random() * 6)}!`,
  coin: () => `🪙 Result: ${Math.random() > 0.5 ? "HEADS" : "TAILS"}`,
  quote: () => {
    const q = [
      "Simplicity is the ultimate sophistication.",
      "The only way to do great work is to love what you do.",
      "Logic will get you from A to B. Imagination will take you everywhere."
    ];
    return q[Math.floor(Math.random() * q.length)];
  },
  love: (vals) => {
    const n1 = (vals.val1 || "").toLowerCase().trim();
    const n2 = (vals.val2 || "").toLowerCase().trim();
    if (!n1 || !n2) return "Enter both names!";
    const sum = n1.split('').reduce((a,b)=>a+b.charCodeAt(0),0) + n2.split('').reduce((a,b)=>a+b.charCodeAt(0),0);
    return `Compatibility for ${vals.val1} & ${vals.val2}: ${sum % 101}% ❤️`;
  }
};
