
// 🌷 タロットカード22枚のデータ

const tarotCards = [
  {
    number: "0",
    name: "愚者",
    english: "THE FOOL",
    emoji: "🦋",
    message: "新しい冒険が始まりそうです。好奇心を大切に、心のままに一歩踏み出してみましょう。"
  },
  {
    number: "I",
    name: "魔術師",
    english: "THE MAGICIAN",
    emoji: "✨",
    message: "あなたには素敵な可能性があります。自分の力を信じて、やってみたいことに挑戦してみましょう。"
  },
  {
    number: "II",
    name: "女教皇",
    english: "THE HIGH PRIESTESS",
    emoji: "🌙",
    message: "静かな時間が大切なときです。焦らず、自分の心の声に耳を傾けてみましょう。"
  },
  {
    number: "III",
    name: "女帝",
    english: "THE EMPRESS",
    emoji: "🌷",
    message: "愛情と豊かさに恵まれる予感。自分にも周りの人にも優しくすることで幸せが広がります。"
  },
  {
    number: "IV",
    name: "皇帝",
    english: "THE EMPEROR",
    emoji: "👑",
    message: "落ち着いて物事を進められるときです。目標を決めて、少しずつ取り組んでみましょう。"
  },
  {
    number: "V",
    name: "教皇",
    english: "THE HIEROPHANT",
    emoji: "🕊️",
    message: "信頼できる人とのつながりが幸運の鍵。誰かの言葉に素敵なヒントが隠れているかもしれません。"
  },
  {
    number: "VI",
    name: "恋人",
    english: "THE LOVERS",
    emoji: "💗",
    message: "心がときめく出会いや喜びの予感。自分が本当に大切にしたいものを選びましょう。"
  },
  {
    number: "VII",
    name: "戦車",
    english: "THE CHARIOT",
    emoji: "🌈",
    message: "前向きな行動が未来を変えていきます。迷ったときこそ、自分を信じて進んでみましょう。"
  },
  {
    number: "VIII",
    name: "力",
    english: "STRENGTH",
    emoji: "🦁",
    message: "あなたの中には優しくて強い力があります。焦らず、穏やかな気持ちで進みましょう。"
  },
  {
    number: "IX",
    name: "隠者",
    english: "THE HERMIT",
    emoji: "🕯️",
    message: "ひとりでゆっくり考える時間が心を整えてくれます。自分らしさを見つけるチャンスです。"
  },
  {
    number: "X",
    name: "運命の輪",
    english: "WHEEL OF FORTUNE",
    emoji: "☀️",
    message: "新しい流れが訪れるかもしれません。小さな変化も楽しみながら受け入れてみましょう。"
  },
  {
    number: "XI",
    name: "正義",
    english: "JUSTICE",
    emoji: "⚖️",
    message: "心のバランスを整えるときです。自分にも周りにも誠実でいることを大切にしましょう。"
  },
  {
    number: "XII",
    name: "吊るされた男",
    english: "THE HANGED MAN",
    emoji: "🌿",
    message: "少し立ち止まってみましょう。いつもと違う視点から眺めると、新しい発見がありそうです。"
  },
  {
    number: "XIII",
    name: "死神",
    english: "DEATH",
    emoji: "🦋",
    message: "終わりは新しい始まりでもあります。過去にこだわらず、心を軽くして進んでみましょう。"
  },
  {
    number: "XIV",
    name: "節制",
    english: "TEMPERANCE",
    emoji: "🫧",
    message: "無理をせず、自分のペースを大切に。心と体の調和を意識すると穏やかに過ごせそうです。"
  },
  {
    number: "XV",
    name: "悪魔",
    english: "THE DEVIL",
    emoji: "🍎",
    message: "何かにとらわれていないか、少し振り返ってみましょう。自分を縛るものから自由になるチャンスです。"
  },
  {
    number: "XVI",
    name: "塔",
    english: "THE TOWER",
    emoji: "⚡",
    message: "思いがけない変化も、新しい自分に出会うきっかけになります。柔軟な気持ちを大切に。"
  },
  {
    number: "XVII",
    name: "星",
    english: "THE STAR",
    emoji: "⭐",
    message: "希望の光が見えてきそうです。小さな夢を大切に育てていけば、素敵な未来につながります。"
  },
  {
    number: "XVIII",
    name: "月",
    english: "THE MOON",
    emoji: "🌕",
    message: "不安な気持ちは無理に消さなくても大丈夫。ゆっくり休んで、自分の心をいたわりましょう。"
  },
  {
    number: "XIX",
    name: "太陽",
    english: "THE SUN",
    emoji: "🌞",
    message: "明るく楽しい出来事が訪れそうです。笑顔を忘れず、今ある幸せを感じてみましょう。"
  },
  {
    number: "XX",
    name: "審判",
    english: "JUDGEMENT",
    emoji: "🕊️",
    message: "新しい気づきが訪れるときです。もう一度挑戦したいことがあれば、前向きに考えてみましょう。"
  },
  {
    number: "XXI",
    name: "世界",
    english: "THE WORLD",
    emoji: "🌍",
    message: "ひとつの大切な節目を迎えそうです。これまで頑張ってきた自分を、たくさん褒めてあげましょう。"
  }
];


// 🌸 占いの位置

const positions = [
  {
    name: "現在",
    emoji: "🌸",
    description: "今のあなた"
  },
  {
    name: "過去",
    emoji: "🌼",
    description: "これまでのあなた"
  },
  {
    name: "未来",
    emoji: "🌟",
    description: "これからのあなた"
  }
];


// ✨ 3枚のカードを引く

function drawCards() {

  const button = document.getElementById("drawButton");

  button.disabled = true;
  button.textContent = "🌙 カードをめくっています...";

  document.getElementById("instruction").textContent =
    "どんなメッセージが届くかな？ ✨";

  document.getElementById("result").classList.add("hidden");

  // カードをシャッフルする
  const shuffled = [...tarotCards].sort(
    () => Math.random() - 0.5
  );

  // 3枚選ぶ
  const selectedCards = shuffled.slice(0, 3);

  // 順番にカードをめくる
  selectedCards.forEach((card, index) => {

    setTimeout(() => {

      const cardElement = document.getElementById(
        `card${index}`
      );

      const front = cardElement.querySelector(".card-front");

      front.innerHTML = `
        <div class="card-number">No. ${card.number}</div>
        <div class="card-emoji">${card.emoji}</div>
        <div class="card-name">${card.name}</div>
        <div class="card-number">${card.english}</div>
      `;

      cardElement.classList.add("flipped");

    }, 700 * (index + 1));

  });

  // 3枚がめくれたら結果を表示
  setTimeout(() => {

    showResults(selectedCards);

    document.getElementById("instruction").textContent =
      "あなたへのメッセージが届きました 💗";

    document.getElementById("result").classList.remove("hidden");

    button.textContent = "✨ 占い完了 ✨";

    button.disabled = true;

  }, 2800);

}


// 💗 占い結果を表示

function showResults(cards) {

  const resultContents = document.getElementById(
    "resultContents"
  );

  resultContents.innerHTML = "";

  cards.forEach((card, index) => {

    const item = document.createElement("div");

    item.className = "result-item";

    const heading = document.createElement("h3");
    heading.textContent =
      `${positions[index].emoji} ${positions[index].name}`;

    const cardTitle = document.createElement("p");
    cardTitle.textContent =
      `【${card.name}】 ${card.emoji}`;

    const description = document.createElement("p");
    description.textContent = card.message;

    item.appendChild(heading);
    item.appendChild(cardTitle);
    item.appendChild(description);

    resultContents.appendChild(item);

  });

}


// 🌷 もう一度占う

function resetCards() {

  for (let i = 0; i < 3; i++) {

    const cardElement = document.getElementById(`card${i}`);

    cardElement.classList.remove("flipped");

    cardElement.querySelector(".card-front").innerHTML = "";

  }

  document.getElementById("result").classList.add("hidden");

  document.getElementById("instruction").textContent =
    "心を落ち着けて、カードを引いてみてね。";

  const button = document.getElementById("drawButton");

  button.disabled = false;
  button.textContent = "✨ 3枚のカードを引く ✨";

}
