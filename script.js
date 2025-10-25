let width, height, depth, radius, correctAnswer;
let currentShape;

let bgmEnabled = true; // BGMが有効かどうかを管理するフラグ

// 初回のユーザークリックでBGMを再生（bgmEnabledがtrueの場合のみ）
document.addEventListener("click", () => {
  const bgm = document.getElementById("bgm");
  if (bgmEnabled && bgm.paused) {
    bgm.play();
  }
}, { once: true });

// BGM切り替え関数（ボタン操作時）
function toggleBGM() {
  const bgm = document.getElementById("bgm");
  const btn = document.getElementById("bgm-toggle");

  if (bgm.paused) {
    bgmEnabled = true;      // ONに切り替え
    bgm.play();
    btn.textContent = "♪ BGM ON";
  } else {
    bgm.pause();            // 再生を止めて
    bgmEnabled = false;     // OFFに設定（再再生防止）
    btn.textContent = "♪ BGM OFF";
  }
}

// ヒントを表示
function showHint() {
  document.getElementById("hint-popup").style.display = "block";
}

// ヒントを閉じる
function closeHint() {
  document.getElementById("hint-popup").style.display = "none";
}
// ページ読み込み時に問題を生成
window.onload = () => {
  generateProblem();
};

function generateProblem() {
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const shapes = ["cube", "cuboid", "cylinder"];
  currentShape = shapes[Math.floor(Math.random() * shapes.length)];

  document.getElementById("answer").style.display = "inline";
  document.getElementById("choice-buttons").style.display = "none";
  document.getElementById("feedback").textContent = "";

  const scale = 30;
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;

  ctx.font = "16px sans-serif";
  ctx.fillStyle = "black";

  if (currentShape === "cube") {
    width = Math.floor(Math.random() * 5) + 3;
    correctAnswer = width ** 3;
    document.getElementById("question").textContent = `1辺が ${width}cm の立方体の体積は？`;

    const w = width * scale;
    const offset = 20;

    // 正面
    ctx.fillStyle = "#4CAF50";
    ctx.fillRect(centerX - w / 2, centerY - w / 2, w, w);

    // 側面
    ctx.fillStyle = "#43A047";
    ctx.beginPath();
    ctx.moveTo(centerX + w / 2, centerY - w / 2);
    ctx.lineTo(centerX + w / 2 + offset, centerY - w / 2 - offset);
    ctx.lineTo(centerX + w / 2 + offset, centerY + w / 2 - offset);
    ctx.lineTo(centerX + w / 2, centerY + w / 2);
    ctx.closePath();
    ctx.fill();

    // 上面
    ctx.fillStyle = "#66BB6A";
    ctx.beginPath();
    ctx.moveTo(centerX - w / 2, centerY - w / 2);
    ctx.lineTo(centerX - w / 2 + offset, centerY - w / 2 - offset);
    ctx.lineTo(centerX + w / 2 + offset, centerY - w / 2 - offset);
    ctx.lineTo(centerX + w / 2, centerY - w / 2);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "black";
    ctx.fillText(`${width}cm`, centerX - 20, centerY + w / 2 + 30);

  } else if (currentShape === "cuboid") {
    width = Math.floor(Math.random() * 5) + 3;
    height = Math.floor(Math.random() * 5) + 3;
    depth = Math.floor(Math.random() * 5) + 3;
    correctAnswer = width * height * depth;
    document.getElementById("question").textContent = `縦${height}cm・横${width}cm・高さ${depth}cmの直方体の体積は？`;

    const w = width * scale;
    const h = height * scale;
    const d = depth * scale;

    // 正面
    ctx.fillStyle = "#2196F3";
    ctx.fillRect(centerX - w / 2, centerY - h / 2, w, h);

    // 側面
    ctx.fillStyle = "#1E88E5";
    ctx.beginPath();
    ctx.moveTo(centerX + w / 2, centerY - h / 2);
    ctx.lineTo(centerX + w / 2 + d / 2, centerY - h / 2 - d / 2);
    ctx.lineTo(centerX + w / 2 + d / 2, centerY + h / 2 - d / 2);
    ctx.lineTo(centerX + w / 2, centerY + h / 2);
    ctx.closePath();
    ctx.fill();

    // 上面
    ctx.fillStyle = "#64B5F6";
    ctx.beginPath();
    ctx.moveTo(centerX - w / 2, centerY - h / 2);
    ctx.lineTo(centerX - w / 2 + d / 2, centerY - h / 2 - d / 2);
    ctx.lineTo(centerX + w / 2 + d / 2, centerY - h / 2 - d / 2);
    ctx.lineTo(centerX + w / 2, centerY - h / 2);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "black";
    ctx.fillText(`${width}cm`, centerX - 20, centerY + h / 2 + 30);
    ctx.fillText(`${height}cm`, centerX + w / 2 + 10, centerY);
    ctx.fillText(`${depth}cm`, centerX, centerY - h / 2 - d / 2 - 10);

    // 寸法の描画（テキスト）
    ctx.fillStyle = "black";
    ctx.font = "16px sans-serif";

    // 半径の表示（底面の右端に）
    ctx.fillText(`${radius}cm`, centerX + r + 10, bottomEllipseY);

    // 高さの表示（右側中央に）
    ctx.fillText(`${height}cm`, centerX + r + 10, centerY);

  } else if (currentShape === "cylinder") {
    radius = Math.floor(Math.random() * 4) + 2;
    height = Math.floor(Math.random() * 5) + 3;
    correctAnswer = radius * radius * height;
  
    document.getElementById("question").textContent =
      `半径${radius}cm・高さ${height}cm の円柱の体積は？（πを使って答えてくれい）`;
  
      const r = radius * scale;
      const h = height * scale;
      
      const topEllipseY = centerY - h / 2;
      const bottomEllipseY = centerY + h / 2;
      
      // 側面（やや暗い色で奥行きを演出）
      ctx.fillStyle = "#F57C00";
      ctx.beginPath();
      ctx.moveTo(centerX - r, topEllipseY);
      ctx.lineTo(centerX - r, bottomEllipseY);
      ctx.lineTo(centerX + r, bottomEllipseY);
      ctx.lineTo(centerX + r, topEllipseY);
      ctx.closePath();
      ctx.fill();
      
      // 背面楕円（上面、側面より明るくして立体感を演出）
      ctx.fillStyle = "#FF9800";
      ctx.beginPath();
      ctx.ellipse(centerX, topEllipseY, r, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      
      // 前面楕円（手前にある底面）
      ctx.beginPath();
      ctx.ellipse(centerX, bottomEllipseY, r, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      // 寸法の描画（テキスト）
      ctx.fillStyle = "black";
      ctx.font = "16px sans-serif";

      // 半径の表示（底面の右端に）
      ctx.fillText(`${radius}cm`, centerX , bottomEllipseY);

      // 高さの表示（右側中央に）
      ctx.fillText(`${height}cm`, centerX + r + 10, centerY);
  
    // 選択肢を「〇π」形式で生成
    const choices = shuffle([
      `${correctAnswer}π`,
      `${correctAnswer + 1}π`,
      `${correctAnswer - 1}π`
    ]);
  
    const buttons = document.getElementById("choice-buttons").getElementsByTagName("button");
    for (let i = 0; i < buttons.length; i++) {
      buttons[i].textContent = `${choices[i]} cm³`;
      buttons[i].value = choices[i];
    }
    document.getElementById("choice-buttons").style.display = "block";
    document.getElementById("answer").style.display = "none";
  }
}

function checkAnswer() {
  if (currentShape === "cylinder") return;
  const userAnswer = Number(document.getElementById("answer").value);
  const feedback = document.getElementById("feedback");

  if (userAnswer === correctAnswer) {
    feedback.textContent = "✅ 正解！";
    feedback.style.color = "green";
  } else {
    feedback.textContent = `❌ 不正解… 正解は ${correctAnswer} cm³ です`;
    feedback.style.color = "red";
  }
  setTimeout(() => {
    document.getElementById("answer").value = "";
    feedback.textContent = "";
    generateProblem();
  }, 2000);
}

function selectChoice(btn) {
  const selected = btn.value;
  const feedback = document.getElementById("feedback");

  if (selected === `${correctAnswer}π`) {
    feedback.textContent = "✅ 正解！";
    feedback.style.color = "green";
  } else {
    feedback.textContent = `❌ 不正解… 正解は ${correctAnswer}π cm³ です`;
    feedback.style.color = "red";
  }

  setTimeout(() => {
    feedback.textContent = "";
    generateProblem();
  }, 2000);
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    const input = document.getElementById("answer");
    if (input.style.display !== "none") {
      checkAnswer();
    }
  }
});