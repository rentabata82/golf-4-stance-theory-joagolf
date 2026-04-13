const questions = [
    {
        q: "コップを持つとき、しっくりくるのはどっち？",
        a: { text: "指先（第2関節まで）", type: "A" },
        b: { text: "手のひら全体", type: "B" }
    },
    {
        q: "土踏まずのどこに重心をかけると安定する？",
        a: { text: "前側（つま先寄り）", type: "A" },
        b: { text: "後ろ側（かかと寄り）", type: "B" }
    },
    {
        q: "うちわで仰ぐとき、動かしやすいのは？",
        a: { text: "手首を支点にする", type: "1" },
        b: { text: "肘を支点にする", type: "2" }
    },
    {
        q: "どちらが自然に立ちやすい？",
        a: { text: "足の内側に力を入れる", type: "1" },
        b: { text: "足の外側に力を入れる", type: "2" }
    }
];

let currentIndex = 0;
let results = { A: 0, B: 0, type1: 0, type2: 0 };

// 【新設】診断開始ボタンを押した時の処理
function startQuiz() {
    document.getElementById("start-area").style.display = "none";
    document.getElementById("question-area").style.display = "block";
    showQuestion();
}

function showQuestion() {
    const q = questions[currentIndex];
    document.getElementById("question-text").innerText = q.q;
    document.getElementById("progress").innerText = `第 ${currentIndex + 1} 問 / ${questions.length} 問`;

    const btnArea = document.getElementById("answer-buttons");
    btnArea.innerHTML = ""; // 一旦クリア

    // 回答ボタン生成
    const btnA = document.createElement("button");
    btnA.innerText = q.a.text;
    btnA.onclick = () => next(currentIndex < 2 ? 'AorB' : '1or2', q.a.type);
    
    const btnB = document.createElement("button");
    btnB.innerText = q.b.text;
    btnB.onclick = () => next(currentIndex < 2 ? 'AorB' : '1or2', q.b.type);

    btnArea.appendChild(btnA);
    btnArea.appendChild(btnB);
}

function next(category, value) {
    if (category === 'AorB') {
        if (value === 'A') results.A++; else results.B++;
    } else {
        if (value === '1') results.type1++; else results.type2++;
    }

    currentIndex++;
    if (currentIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("question-area").style.display = "none";
    document.getElementById("result-area").style.display = "block";

    const nameEl = document.getElementById("animal-name");
    const imgEl = document.getElementById("animal-img");
    const descEl = document.getElementById("animal-description");

    if (results.A > 0 && results.type1 > 0) {
        nameEl.innerText = "さる（A1タイプ）";
        imgEl.src = "monkey.jpeg";
        descEl.innerText = "つま先・内側重心の「さる」タイプ。指先でクラブを扱い、膝を使ってリズムを取るキレのあるスイングが得意です。";
    } else if (results.A > 0 && results.type2 > 0) {
        nameEl.innerText = "うさぎ（A2タイプ）";
        imgEl.src = "rabbit.jpeg";
        descEl.innerText = "つま先・外側重心の「うさぎ」タイプ。体幹を入れ替えながら、流れるようにダイナミックに動くスイングが特徴。";
    } else if (results.B > 0 && results.type1 > 0) {
        nameEl.innerText = "ゴリラ（B1タイプ）";
        imgEl.src = "gorilla.jpeg";
        descEl.innerText = "かかと・内側重心の「ゴリラ」タイプ。手のひらでしっかり握り、体幹を縮めるようにパワーを溜めて打つのが得意。";
    } else {
        nameEl.innerText = "くま（B2タイプ）";
        imgEl.src = "bear.jpeg";
        descEl.innerText = "かかと・外側重心の「くま」タイプ。どっしりと構え、首の付け根を軸にして大きく円を描くようなスイングが魅力。";
    }
}
