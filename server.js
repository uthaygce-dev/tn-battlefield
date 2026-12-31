const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "votes.json");
const HTML_FILE = path.join(__dirname, "index.html");

const DEFAULT_STATE = {
  politics: {
    label: { en: "TN Politics", ta: "தமிழ்நாடு அரசியல்" },
    contenders: [
      { id: "vijay", name: { en: "CM Vijay", ta: "முதல்வர் விஜய்" }, sub: { en: "TVK", ta: "த.வெ.க" }, img: "/images/vijay.jpg" },
      { id: "stalin", name: { en: "M.K. Stalin", ta: "மு.க. ஸ்டாலின்" }, sub: { en: "DMK", ta: "தி.மு.க" }, img: "/images/m.k.stalin.jpg" },
      { id: "udhayanidhi", name: { en: "Udhayanidhi Stalin", ta: "உதயநிதி ஸ்டாலின்" }, sub: { en: "DMK Youth", ta: "தி.மு.க இளைஞரணி" }, img: "/images/udayanidhi.jpg" },
      { id: "eps", name: { en: "EPS", ta: "எடப்பாடி பழனிசாமி" }, sub: { en: "AIADMK", ta: "அ.தி.மு.க" }, img: "/images/eps.jpg" }
    ],
    questions: [
      {
        id: "pol_q1",
        tag: { en: "Daily Battlefield #1", ta: "தினசரி போர்க்களம் #1" },
        title: {
          en: "Who commands the strongest youth & first-time voter energy right now?",
          ta: "இளைஞர்கள் மற்றும் முதல் தலைமுறை வாக்காளர்களின் ஆதரவு யாருக்கு அதிகம்?"
        },
        votes: { vijay: 0, stalin: 0, udhayanidhi: 0, eps: 0 }
      },
      {
        id: "pol_q2",
        tag: { en: "Daily Battlefield #2", ta: "தினசரி போர்க்களம் #2" },
        title: {
          en: "Who handles high-pressure crisis governance & administration best?",
          ta: "நெருக்கடியான சூழலில் நிர்வாகத்தை யார் சிறப்பாகக் கையாள்வார்?"
        },
        votes: { vijay: 0, stalin: 0, udhayanidhi: 0, eps: 0 }
      },
      {
        id: "pol_q3",
        tag: { en: "Daily Battlefield #3", ta: "தினசரி போர்க்களம் #3" },
        title: {
          en: "Who would win a 1-on-1 live unscripted public debate?",
          ta: "நேரடி பொது விவாதத்தில் யார் வெற்றி பெறுவார்?"
        },
        votes: { vijay: 0, stalin: 0, udhayanidhi: 0, eps: 0 }
      },
      {
        id: "pol_q4",
        tag: { en: "Daily Battlefield #4", ta: "தினசரி போர்க்களம் #4" },
        title: {
          en: "Who has the strongest grassroots & booth-level organization?",
          ta: "கிராமம் மற்றும் பூத் அளவில் யாருடைய கட்டமைப்பு மிக வலுவானது?"
        },
        votes: { vijay: 0, stalin: 0, udhayanidhi: 0, eps: 0 }
      }
    ]
  },
  cinema: {
    label: { en: "TN Cinema", ta: "தமிழ் சினிமா" },
    contenders: [
      { id: "rajini", name: { en: "Rajinikanth", ta: "ரஜினிகாந்த்" }, sub: { en: "Superstar", ta: "சூப்பர் ஸ்டார்" }, img: "/images/rajinikanth.jpg" },
      { id: "kamal", name: { en: "Kamal Haasan", ta: "கமல்ஹாசன்" }, sub: { en: "Ulaganayagan", ta: "உலகநாயகன்" }, img: "/images/kamal_hassan.jpg" },
      { id: "vijay_c", name: { en: "Thalapathy Vijay", ta: "தளபதி விஜய்" }, sub: { en: "Box Office", ta: "பாக்ஸ் ஆபீஸ்" }, img: "/images/vijay.jpg" },
      { id: "ajith", name: { en: "Ajith Kumar", ta: "அஜித் குமார்" }, sub: { en: "AK", ta: "ஏ.கே" }, img: "/images/ajith.jpg" }
    ],
    questions: [
      {
        id: "cin_q1",
        tag: { en: "Daily Battlefield #1", ta: "தினசரி போர்க்களம் #1" },
        title: {
          en: "Whose First-Day First-Show (FDFS) theatre atmosphere is unmatched?",
          ta: "முதல் நாள் முதல் காட்சி (FDFS) திரையரங்க கொண்டாட்டம் யாருக்கு நிகரற்றது?"
        },
        votes: { rajini: 0, kamal: 0, vijay_c: 0, ajith: 0 }
      },
      {
        id: "cin_q2",
        tag: { en: "Daily Battlefield #2", ta: "தினசரி போர்க்களம் #2" },
        title: {
          en: "Who has the most iconic screen presence & mass dialogue delivery?",
          ta: "திரையில் மாஸ் வசன உச்சரிப்பும் கம்பீரமும் யாருக்கு அதிகம்?"
        },
        votes: { rajini: 0, kamal: 0, vijay_c: 0, ajith: 0 }
      },
      {
        id: "cin_q3",
        tag: { en: "Daily Battlefield #3", ta: "தினசரி போர்க்களம் #3" },
        title: {
          en: "Who takes the boldest acting & filmmaking risks?",
          ta: "நடிப்பிலும் கதைத் தேர்விலும் மிகத் துணிச்சலான முயற்சிகள் எடுப்பவர் யார்?"
        },
        votes: { rajini: 0, kamal: 0, vijay_c: 0, ajith: 0 }
      },
      {
        id: "cin_q4",
        tag: { en: "Daily Battlefield #4", ta: "தினசரி போர்க்களம் #4" },
        title: {
          en: "Whose film album & BGM hype breaks the internet every time?",
          ta: "யாருடைய படத்தின் பாடல்களும் BGM-ம் எப்போதும் இணையத்தைத் தெறிக்கவிடும்?"
        },
        votes: { rajini: 0, kamal: 0, vijay_c: 0, ajith: 0 }
      }
    ]
  }
};

const UPSTASH_URL = process.env.UPSTASH_REDIS_REST_URL;
const UPSTASH_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const REDIS_KEY = "votely_state_v1";

async function loadState() {
  if (UPSTASH_URL && UPSTASH_TOKEN) {
    try {
      const res = await fetch(`${UPSTASH_URL}/get/${REDIS_KEY}`, {
        headers: { Authorization: `Bearer ${UPSTASH_TOKEN}` }
      });
      const json = await res.json();
      if (json && json.result) {
        return JSON.parse(json.result);
      }
    } catch (e) {
      console.error("Upstash load error:", e.message);
    }
  }
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

async function saveState(state) {
  if (UPSTASH_URL && UPSTASH_TOKEN) {
    try {
      await fetch(`${UPSTASH_URL}/set/${REDIS_KEY}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${UPSTASH_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(JSON.stringify(state))
      });
    } catch (e) {
      console.error("Upstash save error:", e.message);
    }
  }
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(state, null, 2));
  } catch (e) {}
}

let state = JSON.parse(JSON.stringify(DEFAULT_STATE));
loadState().then((loaded) => {
  state = loaded;
});

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === "GET" && req.url === "/api/state") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(state));
  }

  if (req.method === "POST" && req.url === "/api/vote") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        const { category, questionId, contenderId, prevContenderId } = JSON.parse(body);
        const cat = state[category];
        const q = cat?.questions.find((x) => x.id === questionId);
        if (!q) {
          res.writeHead(400, { "Content-Type": "application/json" });
          return res.end(JSON.stringify({ error: "Invalid question" }));
        }

        if (prevContenderId && prevContenderId !== contenderId) {
          q.votes[prevContenderId] = Math.max(0, (q.votes[prevContenderId] || 0) - 1);
        }
        if (prevContenderId !== contenderId) {
          q.votes[contenderId] = (q.votes[contenderId] || 0) + 1;
        }

        saveState(state);
        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify(state));
      } catch (e) {
        res.writeHead(400, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ error: "Bad request" }));
      }
    });
    return;
  }

  const cleanUrl = req.url.split("?")[0];

  if (req.method === "GET" && (cleanUrl === "/" || cleanUrl === "/index.html")) {
    const html = fs.readFileSync(HTML_FILE, "utf8");
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return res.end(html);
  }

  if (req.method === "GET" && cleanUrl.startsWith("/images/")) {
    const safeName = path.basename(cleanUrl);
    const imgPath = path.join(__dirname, "images", safeName);
    if (fs.existsSync(imgPath)) {
      const ext = path.extname(safeName).toLowerCase();
      const mime = ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : "image/jpeg";
      res.writeHead(200, { "Content-Type": mime });
      return fs.createReadStream(imgPath).pipe(res);
    }
  }

  res.writeHead(404);
  res.end("Not found");
});

server.listen(PORT, () => {
  console.log(`TN Battlefield server running at http://localhost:${PORT}`);
});
