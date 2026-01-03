
const LOGIC = {
  // Calculators
  age: (vals) => {
    const bday = new Date(vals.date1);
    const diff = new Date() - bday;
    return `Age: ${Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25))} Years`;
  },
  bmi: (vals) => {
    const h = parseFloat(vals.val1) / 100;
    const w = parseFloat(vals.val2);
    if (!h || !w) return "Please enter weight and height.";
    const bmi = (w / (h * h)).toFixed(2);
    let cat = "Normal";
    if (bmi < 18.5) cat = "Underweight";
    else if (bmi > 25) cat = "Overweight";
    return `BMI: ${bmi} (${cat})`;
  },
  emi: (vals) => {
    const p = parseFloat(vals.val1);
    const r = parseFloat(vals.val2) / 12 / 100;
    const n = parseFloat(vals.val3);
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return `Monthly EMI: $${emi.toFixed(2)}`;
  },
  gst: (vals) => {
    const amt = parseFloat(vals.val1);
    const perc = parseFloat(vals.val2) || 18;
    const gst = amt * (perc / 100);
    return `GST Amount: ${gst.toFixed(2)}\nTotal: ${(amt + gst).toFixed(2)}`;
  },
  discount: (vals) => {
    const p = parseFloat(vals.val1);
    const d = parseFloat(vals.val2);
    const final = p - (p * d / 100);
    return `Savings: ${(p - final).toFixed(2)}\nFinal Price: ${final.toFixed(2)}`;
  },
  salary: (vals) => {
    const annual = parseFloat(vals.val1);
    return `Monthly: ${(annual / 12).toFixed(2)}\nWeekly: ${(annual / 52).toFixed(2)}\nHourly (40h/wk): ${(annual / 2080).toFixed(2)}`;
  },
  fuel: (vals) => {
    const dist = parseFloat(vals.val1);
    const mil = parseFloat(vals.val2);
    const price = parseFloat(vals.val3);
    const cost = (dist / mil) * price;
    return `Estimated Fuel Cost: $${cost.toFixed(2)}`;
  },

  // Generators
  password: (vals) => {
    const len = parseInt(vals.val1) || 12;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
    let res = "";
    for (let i = 0; i < len; i++) res += chars.charAt(Math.floor(Math.random() * chars.length));
    return res;
  },
  uuid: () => crypto.randomUUID(),
  random: (vals) => {
    const min = parseInt(vals.val1) || 0;
    const max = parseInt(vals.val2) || 100;
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },
  qr: (vals) => {
    const data = vals.text || "Hello";
    return `<img src="https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(data)}&size=200x200" alt="QR Code" />`;
  },
  lorem: (vals) => {
    const count = parseInt(vals.val1) || 1;
    const text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ";
    return text.repeat(count);
  },

  // Text Tools
  word: (vals) => {
    const t = vals.text.trim();
    if (!t) return "Words: 0\nChars: 0";
    return `Words: ${t.split(/\s+/).length}\nCharacters: ${t.length}`;
  },
  case: (vals) => {
    const t = vals.text;
    return `UPPER: ${t.toUpperCase()}\nlower: ${t.toLowerCase()}`;
  },
  reverse: (vals) => vals.text.split("").reverse().join(""),
  space: (vals) => vals.text.replace(/\s+/g, " "),
  binary: (vals) => {
    return vals.text.split('').map(char => char.charCodeAt(0).toString(2).padStart(8, '0')).join(' ');
  },

  // Developers
  json: (vals) => {
    try {
      return JSON.stringify(JSON.parse(vals.text), null, 2);
    } catch (e) { return "Invalid JSON"; }
  },
  base64: (vals) => {
    try {
      return btoa(vals.text);
    } catch (e) { return "Encoding error"; }
  },
  color: (vals) => vals.val1,
  md5: (vals) => "Hash: (MD5 Implementation Required) - " + vals.text.length, // Placeholder for external lib if needed

  // Fun
  dice: () => `Rolled: ${Math.ceil(Math.random() * 6)}`,
  coin: () => Math.random() > 0.5 ? "Heads" : "Tails",
  love: (vals) => {
    const score = Math.floor(Math.random() * 100);
    return `${vals.val1} & ${vals.val2} compatibility: ${score}%`;
  },
  quote: () => {
    const quotes = ["Be the change you wish to see.", "Stay hungry, stay foolish.", "Life is what happens while you're making plans."];
    return quotes[Math.floor(Math.random() * quotes.length)];
  }
};
