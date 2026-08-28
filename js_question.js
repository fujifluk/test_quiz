// 5 Questions Data
const questions = [
    {
        title: "1. เวลาว่างคุณอยากเข้าไปทำอะไรในโลกของเกมมากที่สุด?",
        options: [
            { text: "ลุยบอสสุดท้าทาย ฝึกฝีมือ หลบแล้วสวน!", category: "action", icon: "fa-crosshairs" },
            { text: "สื่อสารกับทีม วางแผนยิงยึดพื้นที่กับเพื่อน", category: "fps", icon: "fa-bullseye" },
            { text: "ทำฟาร์ม แต่งบ้าน ตกปลา เสพบรรยากาศชิลๆ", category: "cozy", icon: "fa-seedling" },
            { text: "ออกสำรวจโลกกว้าง ค้นหาความลับและเนื้อเรื่อง", category: "rpg", icon: "fa-compass" }
        ]
    },
    {
        title: "2. หากคุณต้องเลือกบทบาทในทีม คุณชอบเป็นอะไร?",
        options: [
            { text: "สายลุยเดี่ยว ไม่ต้องรอใคร พร้อมซัดเสมอ", category: "action", icon: "fa-hand-fist" },
            { text: "สไนเปอร์ซุ่มยิง หรือตัวเปิดไฟต์ให้ทีม", category: "fps", icon: "fa-gun" },
            { text: "สายซัพพอร์ต ปลูกผัก คอยสนับสนุนเสบียง", category: "cozy", icon: "fa-heart" },
            { text: "ผู้นำทัพ วางกลยุทธ์ ค้นหาวิธีชนะที่มีประสิทธิภาพ", category: "rpg", icon: "fa-chess" }
        ]
    },
    {
        title: "3. บรรยากาศเกมแบบไหนที่ทำให้คุณเล่นได้ทั้งคืน?",
        options: [
            { text: "ฉากต่อสู้ดุเดือด แสงสีอลังการ ดนตรีเร้าใจ", category: "action", icon: "fa-fire" },
            { text: "การแข่งขันตึงๆ ตื่นเต้นทุกวินาที พลาดนิดเดียวแพ้", category: "fps", icon: "fa-shield-halved" },
            { text: "เสียงธรรมชาติ เพลงผ่อนคลาย ไม่มีแรงกดดันเรื่องเวลา", category: "cozy", icon: "fa-mug-hot" },
            { text: "โลกแฟนตาซีลึกลับ เวทมนตร์ ปริศนาและวิวสวยงาม", category: "rpg", icon: "fa-wand-magic-sparkles" }
        ]
    },
    {
        title: "4. เมื่อเกิดอุปสรรคหรือเล่นแพ้ คุณมักจะตอบสนองอย่างไร?",
        options: [
            { text: "ลองใหม่จนกว่าจะผ่าน พัฒนาจังหวะการหลบให้เป๊ะ!", category: "action", icon: "fa-rotate-right" },
            { text: "นัดทีมคุยแทคติก ปรับเปลี่ยนกลยุทธ์แก้เกม", category: "fps", icon: "fa-headset" },
            { text: "พักไว้ก่อน แล้วไปเดินเล่น ตกปลา หรือเปลี่ยนกิจกรรมชิลๆ", category: "cozy", icon: "fa-cloud-sun" },
            { text: "ไปฟาร์มของ อัปเกรดตัวละครให้เก่งขึ้นแล้วค่อยกลับมาสู้", category: "rpg", icon: "fa-gem" }
        ]
    },
    {
        title: "5. ความรู้สึกแบบไหนที่คุณปรารถนาที่สุดหลังปิดเกม?",
        options: [
            { text: "สะใจที่ได้เอาชนะศัตรูโหดๆ ด้วยความสามารถตนเอง", category: "action", icon: "fa-skull" },
            { text: "ฟินที่พาไต่แรงก์ชนะ ร่วมกับเพื่อนในทีม", category: "fps", icon: "fa-ranking-star" },
            { text: "สบายใจ อบอุ่น ผ่อนคลายความเครียดจากวันทำงาน", category: "cozy", icon: "fa-face-smile-beam" },
            { text: "ประทับใจในเรื่องราวและประวัติศาสตร์ของโลกในเกม", category: "rpg", icon: "fa-book-open" }
        ]
    }
];

// Recommended Games Database
const gameResults = {
    action: {
        title: "Elden Ring / Souls-like",
        genre: "Hardcore Action RPG",
        icon: "fa-dragon",
        desc: "คุณคือสายบ้าพลัง ชอบความท้าทายระดับโหด! ไม่เกรงกลัวความล้มเหลว ยิ่งยากยิ่งสะใจ Elden Ring หรือเกมแนว Action Soulslike คือเกมที่สร้างมาเพื่อคุณโดยเฉพาะ!",
        tags: ["#Soulslike", "#ท้าทาย", "#การต่อสู้สุดมันส์", "#ฝีมือล้วนๆ"],
        matchRate: "98%"
    },
    fps: {
        title: "VALORANT / Tactical FPS",
        genre: "Competitive Tactical Shooter",
        icon: "fa-crosshairs",
        desc: "คุณเป็นนักแข่งขันตัวจริง! ชอบความตื่นเต้น การสื่อสาร และแม่นยำ เกมแนว Tactical FPS อย่าง VALORANT หรือ CS:2 จะดึงศักยภาพการทำงานเป็นทีมและไหวพริบของคุณออกมาได้ดีที่สุด!",
        tags: ["#Esports", "#ไต่แรงก์", "#ยิงคมๆ", "#เล่นกับเพื่อน"],
        matchRate: "96%"
    },
    cozy: {
        title: "Stardew Valley / Animal Crossing",
        genre: "Cozy Life Simulation",
        icon: "fa-wheat-awn",
        desc: "คุณใช้เกมเป็นพื้นที่พักผ่อนฮีลใจ! ไม่ชอบการแข่งขันหรือความเครียด Stardew Valley หรือ Animal Crossing จะตอบโจทย์ความสุขในการสร้างสรรค์ ทำฟาร์ม และใช้ชีวิตชิลๆ ได้อย่างสมบูรณ์แบบ!",
        tags: ["#ฮีลใจ", "#ปลูกผักแต่งบ้าน", "#ไม่มีความเครียด", "#ผ่อนคลาย"],
        matchRate: "99%"
    },
    rpg: {
        title: "Genshin Impact / Black Myth: Wukong",
        genre: "Open-World Fantasy RPG",
        icon: "fa-wand-magic-sparkles",
        desc: "คุณคือนักเดินทางผู้หลงใหลในเรื่องราวและการสำรวจ! ชอบตื่นตาตื่นใจกับกราฟิกสุดอลังการ ค้นหาความลับ และอัปเกรดตัวละครสไตล์ Open World RPG คือสิ่งที่ใช่ที่สุดสำหรับคุณ!",
        tags: ["#OpenWorld", "#แฟนตาซี", "#เสบเรื่องราว", "#สำรวจโลก"],
        matchRate: "97%"
    }
};

// State Variables
let currentQuestionIndex = 0;
let scores = { action: 0, fps: 0, cozy: 0, rpg: 0 };

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

const questionTitle = document.getElementById('question-title');
const optionsContainer = document.getElementById('options-container');
const questionCount = document.getElementById('question-count');
const progressPercent = document.getElementById('progress-percent');
const progressBar = document.getElementById('progress-bar');

const gameTitle = document.getElementById('game-title');
const gameGenre = document.getElementById('game-genre');
const gameDesc = document.getElementById('game-desc');
const gameTags = document.getElementById('game-tags');
const matchRate = document.getElementById('match-rate');
const resultIcon = document.getElementById('result-icon');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', restartQuiz);

function startQuiz() {
    scores = { action: 0, fps: 0, cozy: 0, rpg: 0 };
    currentQuestionIndex = 0;
    
    startScreen.classList.remove('active');
    setTimeout(() => {
        quizScreen.classList.add('active');
        loadQuestion();
    }, 200);
}

function loadQuestion() {
    const q = questions[currentQuestionIndex];
    
    // Update progress header
    questionCount.textContent = `คำถามที่ ${currentQuestionIndex + 1} จาก ${questions.length}`;
    const percent = Math.round(((currentQuestionIndex + 1) / questions.length) * 100);
    progressPercent.textContent = `${percent}%`;
    progressBar.style.width = `${percent}%`;

    // Set question text
    questionTitle.textContent = q.title;

    // Render options
    optionsContainer.innerHTML = '';
    q.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `
            <div class="option-icon"><i class="fa-solid ${opt.icon}"></i></div>
            <span>${opt.text}</span>
        `;
        btn.addEventListener('click', () => selectOption(opt.category));
        optionsContainer.appendChild(btn);
    });
}

function selectOption(category) {
    scores[category]++;

    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    // Find category with highest score
    let highestCategory = 'action';
    let maxScore = -1;

    for (const [cat, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            highestCategory = cat;
        }
    }

    const result = gameResults[highestCategory];

    // Dynamic match percentage calculation: (maxScore / totalQuestions) * 100
    const calculatedMatchPercent = Math.round((maxScore / questions.length) * 100);

    // Update Result UI
    gameTitle.textContent = result.title;
    gameGenre.textContent = result.genre;
    gameDesc.textContent = result.desc;
    matchRate.textContent = `🔥 ตรงกับคุณ ${calculatedMatchPercent}%`;
    resultIcon.className = `fa-solid ${result.icon}`;

    gameTags.innerHTML = '';
    result.tags.forEach(tag => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = tag;
        gameTags.appendChild(span);
    });

    quizScreen.classList.remove('active');
    setTimeout(() => {
        resultScreen.classList.add('active');
    }, 200);
}

function restartQuiz() {
    resultScreen.classList.remove('active');
    setTimeout(() => {
        startScreen.classList.add('active');
    }, 200);
}