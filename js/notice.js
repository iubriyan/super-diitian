/* ============================================================
   Super DIITian — Smart Weather & 38 Funny Random Vibes Engine
   ============================================================ */

const FUNNY_RANDOM_VIBES = [
  // পড়াশোনা, ল্যাব ও কোডিং নিয়ে ফানি ভাইভ
  "কোডে একটা সেমিকোলন মিসিং, আর কম্পাইলার এমনভাবে এরর দিচ্ছে যেন আমি সার্ভার পুড়িয়ে দিয়েছি! 😂💻",
  "ল্যাবে সার্কিট লাগিয়ে ১০ মিনিট মিটার দেখার পর মনে পড়লো—পাওয়ার সাপ্লাই অনই করিনি! ⚡😅",
  "‘আজ একটু দ্রুত ঘুমিয়ে কাল সকালে পড়বো’—এই বাক্যটা গত এক বছরে সবচেয়ে বেশি মিথ্যা প্রমাণিত হয়েছে! ⏰🛌",
  "ল্যাব রিপোর্টের কভার পেজ সবচেয়ে সুন্দর হবে, ভেতরের লেখা নিয়ে পরে ভাবা যাবে! 📄✨",
  "‘মাত্র ৫ মিনিট ফোন দেখবো’ বলে হাত বাড়ানোর পর ঘড়ির কাঁটা সোজা ১ ঘণ্টা এগিয়ে যায়! 📱⏳",
  "নোট খাতা খুললেই মনে হয় লেখাগুলো কি আসলেই আমার হাতের, নাকি কোনো প্রাচীন লিপি? 📝🔍",
  "পরীক্ষার আগের রাতে পড়াশোনার গতি হঠাৎ আলোর গতির কাছাকাছি পৌঁছে যায়! 🚀📚",
  "‘একটু চোখ বুজে রেস্ট নিচ্ছি’ বলতে বলতে যে ঘুমটা শুরু হয়, সেটার কোনো বর্ডার নাই! 😴🛋️",

  // আবহাওয়া ও ডেইলি লাইফ নিয়ে ফানি ভাইভ
  "বাইরের আবহাওয়া যা-ই হোক, ছাতা আর পানির বোতল সাথে রাখলে অর্ধেক বিপদ এমনিতেই কমে যায়! ☂️💧",
  "গরমে ঘামতে ঘামতে মনে হয় শরীর থেকে ডিরেক্ট মিনারেল ওয়াটার এক্সপোর্ট হচ্ছে! 🥵💦",
  "বৃষ্টি নামলেই অনেকের ভেতর হঠাৎ কবি ও চা-প্রেমী জেগে ওঠে, কাজকর্ম সব ছুটি! 🌧️☕",
  "ভোরের দিকে যারা এখনো জেগে আছে, তারা আসলে রাতের শিফটের গর্বিত সদস্য! 🦉🌙",
  "সকালবেলা ঘুম থেকে ওঠার চেয়ে কঠিন কোনো থিসিস পৃথিবীতে এখনো আবিষ্কার হয়নি! 🌅😫",
  "‘এক কাপ চা খেয়েই উঠছি’—এই এক কাপ চা যে কতবার খাওয়া হয় তার হিসাব নাই! ☕😂",
  "বিকেলের দিকে হঠাৎ ক্ষুধা লাগাটা একটা প্রাকৃতিক দুর্যোগ, এর কোনো চিকিৎসা নাই! 🥟🕒",
  "রাত বাড়ার সাথে সাথে মানুষের সিরিয়াসনেস কমে আর দার্শনিকতা বেড়ে যায়! 🌙🤔",

  // দেশ, রাজনীতি ও দুনিয়া নিয়ে ফানি ভাইভ
  "দেশে ও দুনিয়ায় এত খবর, তবুও দিনের শেষে নিজের পকেটের খবরটাই সবচেয়ে জরুরি! 🌍💼",
  "রাজনীতির টকশো দেখলে মনে হয় সবাই সমাধান জানে, শুধু মাঠের কাজটাই বাকি পড়ে আছে! 📺😂",
  "দুনিয়ায় এত আপডেট আসে, কিন্তু ‘কবে সব কাজ সময়মতো শেষ হবে’—এই আপডেটটা এখনো পেন্ডিং! 🌐⏳",
  "ফেসবুক-টিকটক স্ক্রল করলে মনে হয় পুরো দুনিয়া ব্যস্ত, আর আমি শুধু স্ক্রল করছি! 📲😅",
  "‘পরিস্থিতি পর্যবেক্ষণ করছি’—এই লাইনটা দেশ থেকে শুরু করে গ্রুপ চ্যাট, সব জায়গাতেই হিট! 👀💬",
  "বড় বড় আলোচনার মাঝখানেও আসল প্রশ্ন একটাই—আজকে দুপুরে কী খাওয়া হবে? 🍽️😎",
  "ইন্টারনেটের দুনিয়ায় সবাই এক্সপার্ট, শুধু নিজের কাজের ডেডলাইন এলেই সবাই ব্যস্ত! ⚡💻",
  "দুনিয়া যতই স্মার্ট হোক, চার্জার আর ইয়ারফোন ঠিক সময়মতো খুঁজে পাওয়া এখনো চ্যালেঞ্জ! 🔌🎧",

  // আরও মজার র‍্যান্ডম ভাইভ
  "‘সব গুছিয়ে নিচ্ছি’ বলতে বলতে টেবিলের জিনিসগুলো শুধু এক জায়গা থেকে আরেক জায়গায় সরে! 📦😂",
  "আজকের প্ল্যান ছিল ১০টা কাজ করার, হলো কয়টা—সেটা জিজ্ঞেস না করাই ভালো! 🎯😅",
  "মন ভালো করার সবচেয়ে দ্রুত উপায় হলো ভালো খাবার আর একটু শান্তির ঘুম! 🍲💤",
  "অজুহাত বানানোর প্রতিযোগিতা হলে অনেকেই বিশ্বরেকর্ড করে ফেলতো! 🏆🎭",
  "কাজের মাঝখানে ব্রেক নেওয়া ভালো, কিন্তু ব্রেকটাই যদি মেইন ইভেন্ট হয়ে যায় তাহলে সমস্যা! ⏸️😆",
  "সবাই বলে সময় নাকি দ্রুত যায়, অথচ কাজের সময় ঘড়ি কেন যেন স্লো মোশনে চলে? 🕰️😒",
  "নিজের ওপর বিশ্বাস রাখো, আর কপি-পেস্ট করার আগে একটু চোখ বুলিয়ে নিও! 😉📋",
  "হুটহাট প্ল্যান চেঞ্জ হওয়াটা এখন আধুনিক জীবনের অফিশিয়াল ফিচার! 🔄😎",
  "যতই ব্যস্ত থাকো, একটু হেসে নিলে দিনটা অনেক হালকা লাগে! 😄✨",
  "‘কাল থেকে একদম রুটিনমতো চলবো’—এই প্রতিজ্ঞাটা চিরসবুজ! 📅🌿",
  "মোবাইলের ব্যাটারি ১% দেখলেই মানুষের ভেতর হঠাৎ সুপার-ফাস্ট চার্জিং মোড অন হয়ে যায়! 🔋🏃‍♂️",
  "ক্লাস বা কাজের ফাঁকে এক গ্লাস পানি খেলে মাথাটা একটু হলেও ঠান্ডা থাকে! 💧🧠",
  "দুনিয়ার সবচেয়ে বড় রহস্য হলো—‘আমি কোন কাজের জন্য ঘর থেকে বের হয়েছিলাম?’ 🚶‍♂️❓",
  "আজকের দিনটা যেমনই যাক, শেষে একটু শান্তি পেলেই যথেষ্ট! 🌟😊"
];

let lastVibeIdx = -1;
let vibeAutoTimer = null;

function pickRandomVibe() {
  if (!FUNNY_RANDOM_VIBES.length) return "";
  let idx = Math.floor(Math.random() * FUNNY_RANDOM_VIBES.length);
  if (FUNNY_RANDOM_VIBES.length > 1 && idx === lastVibeIdx) {
    idx = (idx + 1) % FUNNY_RANDOM_VIBES.length;
  }
  lastVibeIdx = idx;
  return FUNNY_RANDOM_VIBES[idx];
}

function applyRandomVibe() {
  const vibeEl = document.getElementById("vibeMessage");
  if (!vibeEl) return;
  vibeEl.innerText = pickRandomVibe();
}

async function initSmartWeatherVibe() {
  const tempEl = document.getElementById("wTemp");
  const condEl = document.getElementById("wCondition");
  const humEl = document.getElementById("wHumidity");
  const windEl = document.getElementById("wWind");
  const vibeEl = document.getElementById("vibeMessage");

  if (!tempEl && !vibeEl) return;

  applyRandomVibe();

  if (vibeAutoTimer) {
    clearInterval(vibeAutoTimer);
  }
  // প্রতি ১২ সেকেন্ড পরপর র‍্যান্ডমলি নতুন ফানি ভাইভ পরিবর্তন হবে
  vibeAutoTimer = setInterval(() => {
    applyRandomVibe();
  }, 12000);

  const weather = {
    temp: 28,
    text: "Clear Sky",
    icon: "☀️",
    humidity: 78,
    wind: 12
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=23.8103&longitude=90.4125&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code",
      { signal: controller.signal }
    );
    const data = await res.json();

    if (data && data.current) {
      weather.temp = Math.round(data.current.temperature_2m);
      if (typeof data.current.relative_humidity_2m === "number") {
        weather.humidity = Math.round(data.current.relative_humidity_2m);
      }
      if (typeof data.current.wind_speed_10m === "number") {
        weather.wind = Math.round(data.current.wind_speed_10m);
      }

      const code = data.current.weather_code;
      if ([95, 96, 99].includes(code)) {
        weather.text = "Thunderstorm";
        weather.icon = "⛈️";
      } else if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
        weather.text = "Rainy Breeze";
        weather.icon = "🌧️";
      } else if (weather.temp >= 33) {
        weather.text = "Scorching Heat";
        weather.icon = "🔥";
      } else if (weather.temp <= 18) {
        weather.text = "Cool Breeze";
        weather.icon = "❄️";
      } else {
        weather.text = "Clear Sky";
        weather.icon = "☀️";
      }
    }
  } catch (_err) {
    // নেটওয়ার্ক বা API সমস্যা হলে ডিফল্ট মান দেখাবে
  } finally {
    clearTimeout(timeoutId);
  }

  if (tempEl) tempEl.innerHTML = `${weather.icon} ${weather.temp}°C`;
  if (condEl) condEl.innerText = weather.text.toUpperCase();
  if (humEl) humEl.innerText = `Hum: ${weather.humidity}%`;
  if (windEl) windEl.innerText = `Wind: ${weather.wind} km/h`;
}

window.fetchNews = async function fetchNews(category = "politics", btnEl = null) {
  if (btnEl) {
    document.querySelectorAll(".news-cat-btn").forEach((b) => b.classList.remove("is-active"));
    btnEl.classList.add("is-active");
  }

  const container = document.getElementById("newsGridContainer");
  if (!container) return;

  container.innerHTML = `<div class="news-loading">📰 লাইভ নিউজ ফেচ করা হচ্ছে...</div>`;

  const apiKey = "pub_f8e8d9bebd8043288900e37fd51e7f08";
  const apiUrl = `https://newsdata.io/api/1/latest?apikey=${apiKey}&language=bn&category=${encodeURIComponent(category)}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 6500);

  try {
    const res = await fetch(apiUrl, { signal: controller.signal });
    const data = await res.json();

    if (!data || !Array.isArray(data.results) || data.results.length === 0) {
      container.innerHTML = `<div class="news-error">⚠️ এই মুহূর্তে কোনো নিউজ পাওয়া যায়নি।</div>`;
      return;
    }

    const fallbackImg = "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=600&auto=format&fit=crop&q=60";

    container.innerHTML = data.results.map((item) => {
      const dateStr = item.pubDate
        ? new Date(item.pubDate).toLocaleDateString("bn-BD", { day: "numeric", month: "short", year: "numeric" })
        : "সদ্য প্রকাশিত";

      return `
        <a href="${item.link || "#"}" target="_blank" rel="noopener" class="news-card">
          <div class="news-card__img-wrap">
            <img src="${item.image_url || fallbackImg}" alt="News" loading="lazy" onerror="this.onerror=null;this.src='${fallbackImg}';">
          </div>
          <div class="news-card__content">
            <span class="news-card__source">🌐 ${item.source_id || "Online News"}</span>
            <h3 class="news-card__title">${item.title || "শিরোনাম পাওয়া যায়নি"}</h3>
            <p class="news-card__desc">${item.description || item.content || "বিস্তারিত পড়তে ক্লিক করুন..."}</p>
            <div class="news-card__footer">
              <span>📅 ${dateStr}</span>
              <span style="color:#0284c7; font-weight:700;">বিস্তারিত পড়ুন &rarr;</span>
            </div>
          </div>
        </a>
      `;
    }).join("");
  } catch (_e) {
    container.innerHTML = `<div class="news-error">❌ নিউজ লোড করতে গিয়ে এরর হয়েছে!</div>`;
  } finally {
    clearTimeout(timeoutId);
  }
};

const WIKI_TOPICS = {
  science: ["কোয়ান্টম বলবিদ্যা", "ব্ল্যাক হোল", "আপেক্ষিকতার তত্ত্ব", "ডিএনএ", "মহাবিস্ফোরণ"],
  space: ["মঙ্গল গ্রহ", "বৃহস্পতি", "আন্তর্জাতিক মহাকাশ স্টেশন", "সৌরজগৎ"],
  technology: ["কৃত্রিম বুদ্ধিমত্তা", "কোয়ান্টাম কম্পিউটার", "ইন্টারনেট", "রোবট"],
  history: ["মিশরের পিরামিড", "শিল্প বিপ্লব", "রেনেসাঁ", "দ্বিতীয় বিশ্বযুদ্ধ"],
  nature: ["অক্টোপাস", "নীল তিমি", "রয়েল বেঙ্গল টাইগার", "অ্যামাজন বৃষ্টিঅরণ্য"],
  psychology: ["মনোবিজ্ঞান", "স্মৃতি", "স্বপ্ন", "সচেতনতা"]
};

window.fetchKnowledge = async function fetchKnowledge(categoryKey = "science", categoryName = "বিজ্ঞান", btnEl = null) {
  if (btnEl) {
    document.querySelectorAll(".k-cat-btn").forEach((b) => b.classList.remove("is-active"));
    btnEl.classList.add("is-active");
  }

  const container = document.getElementById("knowledgeCardContainer");
  if (!container) return;

  container.innerHTML = `<div class="knowledge-loading">🧠 "${categoryName}" থেকে তথ্য খোঁজা হচ্ছে...</div>`;

  const list = WIKI_TOPICS[categoryKey] || WIKI_TOPICS.science;
  const topic = list[Math.floor(Math.random() * list.length)];

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 5500);

  try {
    const res = await fetch(
      `https://bn.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topic)}`,
      { signal: ctrl.signal }
    );
    const data = await res.json();

    if (!data || !data.extract) {
      container.innerHTML = `<div class="knowledge-loading">⚠️ তথ্য পাওয়া যায়নি।</div>`;
      return;
    }

    container.innerHTML = `
      <div class="knowledge-card">
        <div class="knowledge-card__header">
          <span class="knowledge-badge">✨ ${categoryName} জ্ঞান</span>
          <span class="knowledge-source">📚 Wikipedia</span>
        </div>
        <h2 class="knowledge-card__title">${data.title || topic}</h2>
        ${data.thumbnail?.source ? `<div style="max-height:220px; overflow:hidden; border-radius:12px;"><img src="${data.thumbnail.source}" alt="Topic" style="width:100%; object-fit:cover;"></div>` : ""}
        <p class="knowledge-card__body">${data.extract}</p>
        <div class="knowledge-card__footer">
          <span>প্রতিবার নতুন জানতে আবার ক্লিক করুন! 🚀</span>
          <a href="${data.content_urls?.desktop?.page || "#"}" target="_blank" rel="noopener" class="wiki-read-more-btn">উইকিপিডিয়ায় পড়ুন &rarr;</a>
        </div>
      </div>
    `;
  } catch (_e) {
    container.innerHTML = `<div class="knowledge-loading">❌ নেটওয়ার্ক এরর!</div>`;
  } finally {
    clearTimeout(timer);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initSmartWeatherVibe();
});