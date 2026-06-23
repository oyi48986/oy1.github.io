/* =========================================================
   夜的向日葵 / JavaScript
   最常修改的内容都集中在“数据配置区”
   ========================================================= */

/* ---------- 数据配置区：文字作品 ---------- */
const WRITINGS = [
  {
    title: "梦与现实是否该区分界限",
    categories: ["梦", "自我"],
    excerpt: "梦呓，是意识未完全回归现实时的低语。",
    text: `梦呓，是意识未完全回归现实时的低语。
是一片模糊的海洋，漂浮其中，未曾完全醒来，却又不完全沉睡。
它穿越时空的缝隙，游走在记忆与欲望之间，不明不白，却又真切可感。
而现实，是一座无形的城墙。
它设立规则，划定界限，要求所有事物都被看见、被触摸、被解释。`
  },
  {
    title: "夜的向日葵",
    categories: ["夜", "爱"],
    excerpt: "有些人不是太阳，却让夜晚有了朝向。",
    text: `有些人不是太阳，却让夜晚有了朝向。
他们不负责照亮世界，只在某些隐秘的时刻，让一个人重新确认自己的心跳。
我把这种存在称为夜的向日葵。
它不盛大，不宣告，不要求被看见，却让黑暗内部出现了秩序。`
  },
  {
    title: "故乡与远方",
    categories: ["故乡", "旅行"],
    excerpt: "故乡不是地图上的坐标，而是晚上忽然想起的人。",
    text: `故乡不是地图上的坐标，而是晚上忽然想起的人。
它不是行政区划，也不是车票终点。
它是某种被时间延迟归还的感受。
当人走得越远，故乡反而越像一枚藏在身体里的旧印章。`
  },
  {
    title: "器齿",
    categories: ["自我"],
    excerpt: "牙齿是检验标准的第二真理。",
    text: `牙齿是检验标准的第二真理。
人在咬碎世界以前，先被世界咬出形状。
所谓成长，也许不是变得完整，而是承认自己身上那些被生活留下的齿痕。`
  },
  {
    title: "台北雨夜",
    categories: ["旅行", "夜"],
    excerpt: "我坐在便利店里，看一场小雨把城市洗得很轻。",
    text: `我坐在便利店里，看一场小雨把城市洗得很轻。
货架、玻璃、白光、冰柜、塑料袋的声音，都像一部没有剧情的电影。
那一刻我忽然觉得，孤独也可以是干净的。
人不一定非要被谁陪着，才算完整地活在某个夜晚。`
  },
  {
    title: "冬天的底稿",
    categories: ["夜", "自我"],
    excerpt: "冬天是一整年的底稿。",
    text: `冬天是一整年的底稿。
所有没说出口的东西，都在低温里慢慢显影。
一些人离开，一些事沉下去，一些名字被风吹得模糊。
可我仍然相信，寒冷并不只负责杀死，它也负责保存。`
  },
  {
    title: "一碗隔夜的粥",
    categories: ["自我", "梦"],
    excerpt: "一碗隔夜的粥，等同一缸死去十分钟的金鱼。",
    text: `一碗隔夜的粥，等同一缸死去十分钟的金鱼。
它们都还保留着原来的形状，却已经失去了某种不可挽回的温度。
人有时也是这样。
外表仍旧完整，内部却已经发生过一场无人知晓的退潮。`
  },
  {
    title: "人吃土一生，土吃人一次",
    categories: ["自我", "故乡"],
    excerpt: "人吃土一生，土吃人一次。",
    text: `人吃土一生，土吃人一次。
我们从土地里得到粮食、方言、亲缘、故乡和命运。
最后又把身体还给它。
这不是悲观，而是一种古老、冷静、近乎公平的循环。`
  }
];

/* ---------- 数据配置区：旅行城市 ---------- */
const CITIES = [
  {
    name: "台湾 / 台北与台南", shortName: "台湾", code: "TW-01", mark: "臺",
    keywords: ["台北", "台南", "东吴大学", "便利店", "小雨", "人文气息", "自由感", "自洽"],
    scene: "我坐在台北的便利店里，外面下着小雨。冰柜发出轻微的电流声，城市像被洗淡了一层。我什么也不急着证明，只在心里说：真的很好。",
    meaning: "台湾对我来说，不只是目的地。它更像一种精神空气：开放、人文、自由、温柔，却仍然具体。"
  },
  {
    name: "日本 / 东京、镰仓、京都、大阪", shortName: "日本", code: "JP-02", mark: "日",
    keywords: ["东京", "镰仓", "京都", "大阪", "街道", "电车", "旧书店", "低饱和电影感"],
    scene: "我想走在日本某个阴天的街角。不必发生什么宏大的故事。一家旧书店、一辆电车、一盏自动贩卖机的灯，就已经足够。",
    meaning: "日本像一种低饱和的秩序。它让我想把自己放慢，也让我相信细节可以构成生活的美学。"
  },
  {
    name: "韩国 / 首尔", shortName: "韩国", code: "KR-03", mark: "韓",
    keywords: ["首尔", "夜景", "都市", "韩系审美", "清冷感", "漂亮的疏离"],
    scene: "首尔的夜晚适合发生一些轻微而漂亮的故事。街灯、玻璃、咖啡店、地铁口，所有东西都像刚刚下过雨。",
    meaning: "韩国对我来说更像一种审美投射。清冷、干净、漂亮，也带着都市爱情里的暧昧感。"
  },
  {
    name: "广州与深圳", shortName: "广州与深圳", code: "CN-04", mark: "南",
    keywords: ["南方", "湿热", "灯火", "商业", "现实感", "流动", "野心"],
    scene: "南方城市的晚上总是潮湿。灯光落在路面上，像某种没有完全凝固的现实。雨水落下，生意仍要继续。",
    meaning: "广州和深圳提醒我：浪漫不能离现实太远。一个人既要会感受雨，也要会计算现金流。"
  }
];

/* ---------- 数据配置区：关键词 ---------- */
const KEYWORDS = [
  ["夜", "夜晚让我重新获得自己。"],
  ["雨", "雨让世界失焦，也让情绪变得合法。"],
  ["文学", "文学不是装饰，而是一种保存复杂性的方式。"],
  ["电影", "我喜欢电影里那些没有被解释干净的人。"],
  ["摇滚", "摇滚不是吵闹，而是一种不肯完全驯服的心跳。"],
  ["朋克", "朋克是对廉价秩序的一次冷笑。"],
  ["台湾", "台湾像一阵更自由、更柔软的人文空气。"],
  ["日本", "日本像低饱和的秩序和安静的街角。"],
  ["翡翠", "翡翠让我接触现实的质地：价格、眼力、风险和运气。"],
  ["商业", "商业是现实世界的语法。"],
  ["野心", "野心是深夜不肯认输的沉默。"],
  ["自洽", "自洽不是没有矛盾，而是矛盾仍然被我承认并收纳。"]
];

/* ---------- 数据配置区：深夜电台句子 ---------- */
const RADIO_QUOTES = [
  "我把一些没有出口的情绪，暂时交给夜晚保管。",
  "雨落下来时，城市终于不再要求人保持清晰。",
  "人不是非要被理解，才算真实存在。",
  "我喜欢那些没有说完的话，因为它们还保留着呼吸。",
  "现实是一座机器，而我试图在齿轮之间保存一点柔软。",
  "野心有时候不是声音，而是凌晨两点还没有熄灭的屏幕。",
  "便利店的白光，是城市夜晚最温柔的临时收容所。",
  "我仍然相信，一个人可以既清醒又浪漫。",
  "故乡在远离之后，才真正开始显影。",
  "我想去一些有灯、有雨、有电车的地方。"
];

/* =========================================================
   功能模块
   ========================================================= */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function initMeta() {
  const now = new Date();
  $("#currentDate").textContent = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")}`;
  $("#footerYear").textContent = now.getFullYear();
}

/* 主题切换：选择会保存到浏览器 */
function initTheme() {
  const root = document.documentElement;
  const button = $("#themeToggle");
  const label = $(".theme-label", button);
  const saved = localStorage.getItem("night-sunflower-theme");
  const initial = saved === "paper" ? "paper" : "night";

  function applyTheme(theme) {
    root.dataset.theme = theme;
    label.textContent = theme === "night" ? "PAPER" : "NIGHT";
    document.querySelector('meta[name="theme-color"]').content = theme === "night" ? "#11191f" : "#d8d0c0";
    localStorage.setItem("night-sunflower-theme", theme);
  }

  applyTheme(initial);
  button.addEventListener("click", () => applyTheme(root.dataset.theme === "night" ? "paper" : "night"));
}

/* 手机菜单 */
function initMobileMenu() {
  const button = $("#menuToggle");
  const menu = $("#mobileMenu");
  const setOpen = (open) => {
    button.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-hidden", String(!open));
    menu.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
  };
  button.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
  $$("a", menu).forEach((link) => link.addEventListener("click", () => setOpen(false)));
}

/* 慢速打字机；尊重系统的“减少动态效果”设置 */
function initTypewriter() {
  const target = $("#typewriter");
  const text = target.getAttribute("aria-label");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    target.textContent = text;
    return;
  }
  let index = 0;
  const write = () => {
    target.textContent = text.slice(0, index);
    index += 1;
    if (index <= text.length) setTimeout(write, index < 8 ? 135 : 90 + Math.random() * 45);
  };
  setTimeout(write, 650);
}

/* 滚动淡入、阅读进度、返回顶部、导航高亮 */
function initScrollSystem() {
  const header = $("#siteHeader");
  const progress = $("#readingProgress");
  const backTop = $("#backTop");
  const navLinks = $$(".desktop-nav a");

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.09 });
  $$(".reveal").forEach((element) => revealObserver.observe(element));

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-38% 0px -53% 0px" });
  $$(".observed-section").forEach((section) => sectionObserver.observe(section));

  const onScroll = () => {
    const scrollable = document.documentElement.scrollHeight - innerHeight;
    progress.style.height = `${scrollable > 0 ? (scrollY / scrollable) * 100 : 0}%`;
    header.classList.toggle("scrolled", scrollY > 35);
    backTop.classList.toggle("visible", scrollY > innerHeight * .75);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* 精神档案折叠 */
function initArchive() {
  $$(".archive-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".archive-item");
      const open = !item.classList.contains("open");
      item.classList.toggle("open", open);
      trigger.setAttribute("aria-expanded", String(open));
    });
  });
}

/* 文字库：从 WRITINGS 数组生成，支持筛选和弹窗 */
function initWritingLibrary() {
  const library = $("#writingLibrary");
  const count = $("#visibleWorks");
  const dialog = $("#manuscriptDialog");

  library.innerHTML = WRITINGS.map((work, index) => `
    <button class="work-card reveal" type="button" data-index="${index}" data-categories="${work.categories.join(",")}">
      <small>MANUSCRIPT ${String(index + 1).padStart(2, "0")} / ${work.categories.join(" · ")}</small>
      <h3>${work.title}</h3>
      <p>${work.excerpt}</p>
      <footer><span>ARCHIVE-${String(index + 1).padStart(3, "0")}</span><span>OPEN ↗</span></footer>
    </button>
  `).join("");

  // 动态创建后补上淡入观察
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible"));
  }, { threshold: .08 });
  $$(".work-card", library).forEach((card) => cardObserver.observe(card));

  $("#writingFilters").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    $$("#writingFilters button").forEach((item) => item.classList.toggle("active", item === button));
    const filter = button.dataset.filter;
    let visible = 0;
    $$(".work-card", library).forEach((card) => {
      const show = filter === "全部" || card.dataset.categories.split(",").includes(filter);
      card.classList.toggle("hide", !show);
      if (show) visible += 1;
    });
    count.textContent = String(visible).padStart(2, "0");
  });

  library.addEventListener("click", (event) => {
    const card = event.target.closest(".work-card");
    if (!card) return;
    const work = WRITINGS[Number(card.dataset.index)];
    $("#dialogNumber").textContent = `MANUSCRIPT ${String(Number(card.dataset.index) + 1).padStart(2, "0")}`;
    $("#dialogTitle").textContent = work.title;
    $("#dialogText").textContent = work.text;
    dialog.showModal();
  });

  $(".dialog-close", dialog).addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

/* 音乐与电影 Tab */
function initMuseum() {
  $$(".museum-tabs button").forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.museum;
      $$(".museum-tabs button").forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });
      $$(".museum-panel").forEach((panel) => {
        const active = panel.dataset.panel === selected;
        panel.classList.toggle("active", active);
        panel.hidden = !active;
      });
    });
  });
}

/* 旅行地图：左侧城市按钮控制右侧详情 */
function initTravel() {
  const list = $("#cityList");
  const detail = $("#cityDetail");

  list.innerHTML = CITIES.map((city, index) => `
    <button class="city-button ${index === 0 ? "active" : ""}" type="button" role="tab" aria-selected="${index === 0}" data-city="${index}">
      <span>${String(index + 1).padStart(2, "0")}</span>
      <span><small>${city.code}</small><b>${city.shortName}</b></span><i>↗</i>
    </button>
  `).join("");

  function showCity(index) {
    const city = CITIES[index];
    detail.dataset.mark = city.mark;
    detail.innerHTML = `
      <small>${city.code} / PRIVATE COORDINATE</small>
      <h3>${city.name}</h3>
      <div class="city-keywords">${city.keywords.map((word) => `<span>${word}</span>`).join("")}</div>
      <section><small>IMAGINED SCENE</small><p>${city.scene}</p></section>
      <section><small>INNER MEANING</small><p>${city.meaning}</p></section>
    `;
    $$(".city-button", list).forEach((button, buttonIndex) => {
      const active = buttonIndex === index;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", String(active));
    });
  }

  list.addEventListener("click", (event) => {
    const button = event.target.closest(".city-button");
    if (button) showCity(Number(button.dataset.city));
  });
  showCity(0);
}

/* 关键词星图：位置和字号按固定序列生成，保持每次排版稳定 */
function initKeywords() {
  const cloud = $("#keywordCloud");
  const reading = $("#keywordReading");
  const positions = [
    [14,18,20],[38,14,14],[68,19,17],[87,31,13],[21,43,15],[49,39,22],
    [77,51,14],[12,70,13],[36,68,18],[62,76,14],[86,72,19],[52,89,15]
  ];
  cloud.innerHTML = KEYWORDS.map(([word], index) => {
    const [left, top, size] = positions[index];
    return `<button class="keyword-button ${index === 0 ? "active" : ""}" type="button" style="left:${left}%;top:${top}%;--size:${size}px" data-keyword="${index}">${word}</button>`;
  }).join("");

  cloud.addEventListener("click", (event) => {
    const button = event.target.closest(".keyword-button");
    if (!button) return;
    const index = Number(button.dataset.keyword);
    const [word, description] = KEYWORDS[index];
    $$(".keyword-button", cloud).forEach((item) => item.classList.toggle("active", item === button));
    reading.innerHTML = `<small>SELECTED KEYWORD / ${String(index + 1).padStart(2, "0")}</small><h3>${word}</h3><p>${description}</p>`;
  });
}

/* 深夜电台随机句子，避免连续抽中同一句 */
function initRadio() {
  const quote = $("#radioQuote");
  let currentIndex = Math.floor(Math.random() * RADIO_QUOTES.length);
  const show = (index) => {
    quote.classList.remove("switching");
    void quote.offsetWidth;
    quote.textContent = `“${RADIO_QUOTES[index]}”`;
    quote.classList.add("switching");
  };
  show(currentIndex);
  $("#radioButton").addEventListener("click", () => {
    let next = currentIndex;
    while (next === currentIndex) next = Math.floor(Math.random() * RADIO_QUOTES.length);
    currentIndex = next;
    show(currentIndex);
  });
}

/* 启动全部模块 */
document.addEventListener("DOMContentLoaded", () => {
  initMeta();
  initTheme();
  initMobileMenu();
  initTypewriter();
  initScrollSystem();
  initArchive();
  initWritingLibrary();
  initMuseum();
  initTravel();
  initKeywords();
  initRadio();
});
