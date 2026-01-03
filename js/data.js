
const TOOLS = [
  // Calculators
  { id: "age", name: "Age Calculator", cat: "Calculators", icon: "📅", desc: "Calculate exact age in years, months, and days." },
  { id: "bmi", name: "BMI Calculator", cat: "Calculators", icon: "⚖️", desc: "Check your Body Mass Index for health assessment." },
  { id: "emi", name: "EMI Calculator", cat: "Finance", icon: "🏦", desc: "Calculate monthly installments for any loan." },
  { id: "gst", name: "GST Calculator", cat: "Finance", icon: "💸", desc: "Add or subtract GST from your price." },
  { id: "discount", name: "Discount Calculator", cat: "Finance", icon: "🏷️", desc: "Quickly find the final price after discounts." },
  { id: "tip", name: "Tip Calculator", cat: "Finance", icon: "🍽️", desc: "Split bills and calculate tips easily." },
  { id: "salary", name: "Salary Calculator", cat: "Finance", icon: "💼", desc: "Convert annual salary to monthly, weekly, or hourly." },
  { id: "fuel", name: "Fuel Cost Calculator", cat: "Finance", icon: "⛽", desc: "Estimate total fuel expense for your trip." },
  { id: "pl", name: "Profit/Loss Calculator", cat: "Finance", icon: "📈", desc: "Determine profit or loss percentage for sales." },
  { id: "roi", name: "ROI Calculator", cat: "Finance", icon: "💰", desc: "Return on investment calculator for business." },

  // Generators
  { id: "password", name: "Password Generator", cat: "Security", icon: "🔒", desc: "Secure and random password generator." },
  { id: "uuid", name: "UUID Generator", cat: "Security", icon: "🆔", desc: "Generate unique identifiers (v4)." },
  { id: "random", name: "Random Number", cat: "Generators", icon: "🎲", desc: "Generate random numbers within a range." },
  { id: "qr", name: "QR Code Generator", cat: "Generators", icon: "🏁", desc: "Create QR codes for URLs or text." },
  { id: "username", name: "Username Generator", cat: "Generators", icon: "👤", desc: "Cool random username ideas." },
  { id: "email", name: "Email Generator", cat: "Generators", icon: "📧", desc: "Temporary or mock email address ideas." },
  { id: "lorem", name: "Lorem Ipsum", cat: "Text Tools", icon: "📜", desc: "Standard placeholder text generator." },
  
  // Text Tools
  { id: "word", name: "Word Counter", cat: "Text Tools", icon: "📝", desc: "Count words, characters, and paragraphs." },
  { id: "case", name: "Case Converter", cat: "Text Tools", icon: "🔠", desc: "Uppercase, lowercase, title case converter." },
  { id: "reverse", name: "Reverse Text", cat: "Text Tools", icon: "◀️", desc: "Flip your text backwards." },
  { id: "space", name: "Space Remover", cat: "Text Tools", icon: "🚫", desc: "Remove extra white spaces from text." },
  { id: "binary", name: "Binary Converter", cat: "Text Tools", icon: "01", desc: "Text to Binary and Binary to Text." },
  { id: "morse", name: "Morse Code", cat: "Text Tools", icon: "•••", desc: "Convert text to Morse code signals." },

  // Converters
  { id: "currency", name: "Currency Converter", cat: "Converters", icon: "💵", desc: "Real-time exchange rate converter." },
  { id: "unit", name: "Unit Converter", cat: "Converters", icon: "📏", desc: "Convert length, mass, and volume units." },
  { id: "temp", name: "Temperature Converter", cat: "Converters", icon: "🌡️", desc: "Celsius, Fahrenheit, and Kelvin." },
  { id: "date", name: "Date Difference", cat: "Converters", icon: "🗓️", desc: "Find days between two specific dates." },
  { id: "time", name: "Time Converter", cat: "Converters", icon: "🕒", desc: "Convert between time units like hours, minutes." },

  // Fun Tools
  { id: "dice", name: "Dice Roller", cat: "Fun", icon: "🎲", desc: "Roll virtual dice for your games." },
  { id: "coin", name: "Coin Flip", cat: "Fun", icon: "🪙", desc: "Heads or tails? Let fate decide." },
  { id: "love", name: "Love Calculator", cat: "Fun", icon: "❤️", desc: "Funny compatibility percentage tool." },
  { id: "quote", name: "Random Quote", cat: "Fun", icon: "💬", desc: "Inspirational and famous quotes." },
  { id: "joke", name: "Daily Joke", cat: "Fun", icon: "😂", desc: "Get a random joke to brighten your day." },

  // Developers
  { id: "json", name: "JSON Formatter", cat: "Developers", icon: "💻", desc: "Prettify or minify JSON code." },
  { id: "base64", name: "Base64 Encoder", cat: "Developers", icon: "🔗", desc: "Encode or decode strings to Base64." },
  { id: "color", name: "Color Picker", cat: "Developers", icon: "🎨", desc: "Pick colors and get Hex/RGB codes." },
  { id: "html", name: "HTML Entity", cat: "Developers", icon: "🌐", desc: "Encode/Decode special HTML characters." },
  { id: "md5", name: "MD5 Hasher", cat: "Developers", icon: "🔑", desc: "Generate MD5 hashes for strings." },
  { id: "diff", name: "Text Diff", cat: "Developers", icon: "📉", desc: "Compare two strings for differences." },
  
  // Additional (bringing to 50+)
  { id: "percentage", name: "Percentage", cat: "Calculators", icon: "％", desc: "Easy percentage calculations." },
  { id: "vat", name: "VAT Calculator", cat: "Finance", icon: "📉", desc: "Calculate Value Added Tax." },
  { id: "mortgage", name: "Mortgage Calc", cat: "Finance", icon: "🏠", desc: "Home loan repayment estimator." },
  { id: "slug", name: "URL Slug", cat: "Generators", icon: "🔗", desc: "Generate SEO friendly URL slugs." },
  { id: "base64img", name: "Image to Base64", cat: "Developers", icon: "🖼️", desc: "Convert image files to string data." },
  { id: "whitespace", name: "Whitespace Tool", cat: "Text Tools", icon: "␣", desc: "Identify and visualize invisible spaces." },
  { id: "wordfrequency", name: "Word Frequency", cat: "Text Tools", icon: "📊", desc: "Analyze word usage in long text." },
  { id: "sha256", name: "SHA-256 Hasher", cat: "Security", icon: "🛡️", desc: "Secure hashing for sensitive data." },
  { id: "alphabetizer", name: "Alphabetizer", cat: "Text Tools", icon: "🔤", desc: "Sort lines of text alphabetically." },
  { id: "json2csv", name: "JSON to CSV", cat: "Developers", icon: "🗃️", desc: "Convert data formats easily." },
  { id: "csv2json", name: "CSV to JSON", cat: "Developers", icon: "📁", desc: "Import spreadsheets to JSON." }
];
