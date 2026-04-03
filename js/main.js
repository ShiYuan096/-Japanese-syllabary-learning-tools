// 1. 数据修复与定义
const SEION = [
    {r:'a', h:'あ', k:'ア'}, {r:'i', h:'い', k:'イ'}, {r:'u', h:'う', k:'ウ'}, {r:'e', h:'え', k:'エ'}, {r:'o', h:'お', k:'オ'},
    {r:'ka', h:'か', k:'カ'}, {r:'ki', h:'き', k:'キ'}, {r:'ku', h:'く', k:'ク'}, {r:'ke', h:'け', k:'ケ'}, {r:'ko', h:'こ', k:'コ'},
    {r:'sa', h:'さ', k:'サ'}, {r:'shi', h:'し', k:'シ'}, {r:'su', h:'す', k:'ス'}, {r:'se', h:'せ', k:'セ'}, {r:'so', h:'そ', k:'ソ'},
    {r:'ta', h:'た', k:'タ'}, {r:'chi', h:'ち', k:'チ'}, {r:'tsu', h:'つ', k:'ツ'}, {r:'te', h:'て', k:'テ'}, {r:'to', h:'と', k:'ト'},
    {r:'na', h:'な', k:'ナ'}, {r:'ni', h:'に', k:'ニ'}, {r:'nu', h:'ぬ', k:'ヌ'}, {r:'ne', h:'ね', k:'ネ'}, {r:'no', h:'の', k:'ノ'},
    {r:'ha', h:'は', k:'ハ'}, {r:'hi', h:'ひ', k:'ヒ'}, {r:'fu', h:'ふ', k:'フ'}, {r:'he', h:'へ', k:'ヘ'}, {r:'ho', h:'ほ', k:'ホ'},
    {r:'ma', h:'ま', k:'マ'}, {r:'mi', h:'み', k:'ミ'}, {r:'mu', h:'む', k:'ム'}, {r:'me', h:'め', k:'メ'}, {r:'mo', h:'も', k:'モ'},
    {r:'ya', h:'や', k:'ヤ'}, {r:'yu', h:'ゆ', k:'ユ'}, {r:'yo', h:'よ', k:'ヨ'}, {r:'', h:'', k:''}, {r:'', h:'', k:''}, /* 占位以保持5列结构对齐 */
    {r:'ra', h:'ら', k:'ラ'}, {r:'ri', h:'り', k:'リ'}, {r:'ru', h:'る', k:'ル'}, {r:'re', h:'れ', k:'レ'}, {r:'ro', h:'ろ', k:'ロ'},
    {r:'wa', h:'わ', k:'ワ'}, {r:'wo', h:'を', k:'ヲ'}, {r:'n', h:'ん', k:'ン'}, {r:'', h:'', k:''}, {r:'', h:'', k:''}
];

const DAKUON = [
    {r:'ga', h:'が', k:'ガ'}, {r:'gi', h:'ぎ', k:'ギ'}, {r:'gu', h:'ぐ', k:'グ'}, {r:'ge', h:'げ', k:'ゲ'}, {r:'go', h:'ご', k:'ゴ'},
    {r:'za', h:'ざ', k:'ザ'}, {r:'ji', h:'じ', k:'ジ'}, {r:'zu', h:'ず', k:'ズ'}, {r:'ze', h:'ぜ', k:'ゼ'}, {r:'zo', h:'ぞ', k:'ゾ'},
    {r:'da', h:'だ', k:'ダ'}, {r:'ji', h:'ぢ', k:'ヂ'}, {r:'zu', h:'づ', k:'ヅ'}, {r:'de', h:'で', k:'デ'}, {r:'do', h:'ど', k:'ド'},
    {r:'ba', h:'ば', k:'バ'}, {r:'bi', h:'び', k:'ビ'}, {r:'bu', h:'ぶ', k:'ブ'}, {r:'be', h:'べ', k:'ベ'}, {r:'bo', h:'ぼ', k:'ボ'},
    {r:'pa', h:'ぱ', k:'パ'}, {r:'pi', h:'ぴ', k:'ピ'}, {r:'pu', h:'ぷ', k:'プ'}, {r:'pe', h:'ぺ', k:'ペ'}, {r:'po', h:'ぽ', k:'ポ'}
];

const YOUON = [
    {r:'kya', h:'きゃ', k:'キャ'}, {r:'kyu', h:'きゅ', k:'キュ'}, {r:'kyo', h:'きょ', k:'キョ'},
    {r:'sha', h:'しゃ', k:'シャ'}, {r:'shu', h:'しゅ', k:'シュ'}, {r:'sho', h:'しょ', k:'ショ'},
    {r:'cha', h:'ちゃ', k:'チャ'}, {r:'chu', h:'ちゅ', k:'チュ'}, {r:'cho', h:'ちょ', k:'チョ'},
    {r:'nya', h:'にゃ', k:'ニャ'}, {r:'nyu', h:'にゅ', k:'ニュ'}, {r:'nyo', h:'にょ', k:'ニョ'},
    {r:'hya', h:'ひゃ', k:'ヒャ'}, {r:'hyu', h:'ひゅ', k:'ヒュ'}, {r:'hyo', h:'ひょ', k:'ヒョ'},
    {r:'mya', h:'みゃ', k:'ミャ'}, {r:'myu', h:'みゅ', k:'ミュ'}, {r:'myo', h:'みょ', k:'ミョ'},
    {r:'rya', h:'りゃ', k:'リャ'}, {r:'ryu', h:'りゅ', k:'リュ'}, {r:'ryo', h:'りょ', k:'リョ'},
    {r:'gya', h:'ぎゃ', k:'ギャ'}, {r:'gyu', h:'ぎゅ', k:'ギュ'}, {r:'gyo', h:'ぎょ', k:'ギョ'},
    {r:'ja', h:'じゃ', k:'ジャ'}, {r:'ju', h:'じゅ', k:'ジュ'}, {r:'jo', h:'じょ', k:'ジョ'},
    {r:'bya', h:'びゃ', k:'ビャ'}, {r:'byu', h:'びゅ', k:'ビュ'}, {r:'byo', h:'びょ', k:'ビョ'},
    {r:'pya', h:'ぴゃ', k:'ピャ'}, {r:'pyu', h:'ぴゅ', k:'ピュ'}, {r:'pyo', h:'ぴょ', k:'ピョ'}
];

// i18n
const i18n = {
    zh: {
        instr_title: "小工具使用方法",
        instr_p1: "1. 在右侧选择合适的“题库内容”与练习“模式”。",
        instr_p2: "2. 看卡片上的假名拼写罗马音，或看罗马音选择正确的假名。",
        instr_p3: "3. 答对后会自动跳转至下一题，答错可重复尝试。",
        lang_txt: "语言 / Language:",
        tab_seion: "清音",
        tab_dakuon: "浊音/半浊",
        tab_youon: "拗音",
        cfg_pool: "题库内容：",
        tag_hira: "平假",
        tag_kata: "片假",
        tag_daku: "浊音",
        tag_you: "拗音",
        cfg_mode: "模式：",
        mode_input: "输入罗马音",
        mode_choice: "看罗马音选假名",
        input_helper: "输入正确后自动跳转",
        btn_restart: "更新题库 / 重新开始",
        btn_help: "⚙️ 帮助与语言",
        alert_nopool: "请选择题库范围",
        fb_correct: "✓ 正确！",
        fb_wrong: "× 错误，再试一次",
        sub_choice: "请选择对应的假名",
        empty_main: "无",
        empty_sub: "请选择题库",
        type_hira: "平假名",
        type_kata: "片假名",
        type_daku_h: "浊音(平)",
        type_daku_k: "浊音(片)",
        type_you_h: "拗音(平)",
        type_you_k: "拗音(片)"
    },
    en: {
        instr_title: "How to use",
        instr_p1: "1. Select 'Question Pool' and 'Mode' on the right.",
        instr_p2: "2. Type Romaji for the Kana, or select the right Kana.",
        instr_p3: "3. Auto-advances when correct. Incorrect can be retried.",
        lang_txt: "Language / 语言:",
        tab_seion: "Seion",
        tab_dakuon: "Dakuon",
        tab_youon: "Youon",
        cfg_pool: "Question Pool:",
        tag_hira: "Hiragana",
        tag_kata: "Katakana",
        tag_daku: "Dakuon",
        tag_you: "Youon",
        cfg_mode: "Mode:",
        mode_input: "Input Romaji",
        mode_choice: "Select Kana",
        input_helper: "Auto-advances when correct",
        btn_restart: "Update Pool / Restart",
        btn_help: "⚙️ Help & Lang",
        alert_nopool: "Please select a pool range",
        fb_correct: "✓ Correct!",
        fb_wrong: "× Wrong, try again",
        sub_choice: "Select corresponding Kana",
        empty_main: "N/A",
        empty_sub: "Select Pool",
        type_hira: "Hiragana",
        type_kata: "Katakana",
        type_daku_h: "Dakuon (Hira)",
        type_daku_k: "Dakuon (Kata)",
        type_you_h: "Youon (Hira)",
        type_you_k: "Youon (Kata)"
    },
    ja: {
        instr_title: "使い方",
        instr_p1: "1. 右側で「出題範囲」と「モード」を選択します。",
        instr_p2: "2. カードを見て入力するか、正しい仮名を選びます。",
        instr_p3: "3. 正解すると次に進みます。間違えた場合は再試行可能。",
        lang_txt: "言語 / Language:",
        tab_seion: "清音",
        tab_dakuon: "濁/半濁音",
        tab_youon: "拗音",
        cfg_pool: "出題範囲：",
        tag_hira: "平仮名",
        tag_kata: "片仮名",
        tag_daku: "濁音",
        tag_you: "拗音",
        cfg_mode: "モード：",
        mode_input: "ローマ字入力",
        mode_choice: "仮名選択",
        input_helper: "正解すると自動的に進みます",
        btn_restart: "範囲更新/リセット",
        btn_help: "⚙️ ヘルプと言語",
        alert_nopool: "出題範囲を選択してください",
        fb_correct: "✓ 正解！",
        fb_wrong: "× 不正解、もう一度",
        sub_choice: "対応する仮名を選択",
        empty_main: "無",
        empty_sub: "範囲を選択",
        type_hira: "平仮名",
        type_kata: "片仮名",
        type_daku_h: "濁音(平)",
        type_daku_k: "濁音(片)",
        type_you_h: "拗音(平)",
        type_you_k: "拗音(片)"
    }
};
let currentLang = 'zh';

function t(key) {
    return i18n[currentLang][key] || key;
}

function changeLang(lang) {
    currentLang = lang;
    document.querySelectorAll('.lang-switch .tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if(i18n[currentLang][key]) {
            if(el.tagName === 'INPUT' && el.type === 'button') el.value = i18n[currentLang][key];
            else el.innerText = i18n[currentLang][key];
        }
    });

    if(pool.length === 0) return;
    const mode = document.querySelector('input[name="mode"]:checked').value;
    const subDisp = document.getElementById('display-sub');
    if(mode === 'input') {
        subDisp.innerText = t(currentItem.type);
    } else {
        subDisp.innerText = t('sub_choice') + " (" + t(currentItem.type) + ")";
    }
}

// 2. 表格渲染
function showTable(event, type) {
    if(event) {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        event.target.classList.add('active');
    }
    const box = document.getElementById('table-box');
    let data = (type==='seion') ? SEION : (type==='dakuon' ? DAKUON : YOUON);
    
    // 清音和浊音是5列，拗音是3列
    let columns = type === 'youon' ? 3 : 5;
    let html = '<table class="kana-table"><tr>';
    
    // Filter out placeholders for rendering if needed or just render empty cells
    let renderData = data.filter((item, index) => {
        if(type === 'seion') return true; 
        return item.r !== ''; // mostly to just pass it through
    });

    data.forEach((item, i) => {
        if(item.r === '') {
            html += `<td></td>`;
        } else {
            html += `<td><span class="k-h">${item.h}</span><span class="k-k">${item.k}</span><span class="k-r">${item.r}</span></td>`;
        }
        if((i+1)%columns === 0 && i !== data.length - 1) html += '</tr><tr>';
    });
    html += '</tr></table>';
    box.innerHTML = html;
}

// 3. 练习逻辑
let pool = [];
let currentItem = null;

function initQuiz() {
    pool = [];
    const poolVal = document.querySelector('input[name="pool"]:checked');
    if(!poolVal) return;
    const val = poolVal.value;

    const cleanSeion = SEION.filter(d => d.r !== '');
    const cleanDakuon = DAKUON.filter(d => d.r !== '');
    const cleanYouon = YOUON.filter(d => d.r !== '');

    if(val === 'hira') cleanSeion.forEach(d => pool.push({q: d.h, a: d.r, type:'type_hira'}));
    if(val === 'kata') cleanSeion.forEach(d => pool.push({q: d.k, a: d.r, type:'type_kata'}));
    if(val === 'daku') cleanDakuon.forEach(d => pool.push({q: d.h, a: d.r, type:'type_daku_h'}));
    if(val === 'you') cleanYouon.forEach(d => pool.push({q: d.h, a: d.r, type:'type_you_h'}));

    if(pool.length === 0) return alert(t('alert_nopool'));
    nextQuestion();
}

function nextQuestion() {
    if(pool.length === 0) {
        document.getElementById('display-main').innerText = t('empty_main');
        document.getElementById('display-sub').innerText = t('empty_sub');
        document.getElementById('display-sub').removeAttribute('data-i18n');
        return;
    }
    currentItem = pool[Math.floor(Math.random() * pool.length)];
    const mode = document.querySelector('input[name="mode"]:checked').value;
    const mainDisp = document.getElementById('display-main');
    const subDisp = document.getElementById('display-sub');
    document.getElementById('feedback').innerText = "";

    if(mode === 'input') {
        mainDisp.innerText = currentItem.q; // 显示假名
        subDisp.innerText = t(currentItem.type);
        subDisp.setAttribute('data-i18n', currentItem.type);
        document.getElementById('user-in').value = "";
        document.getElementById('user-in').focus();
    } else {
        mainDisp.innerText = currentItem.a.toUpperCase(); // 显示罗马音
        subDisp.innerText = t('sub_choice') + " (" + t(currentItem.type) + ")";
        subDisp.removeAttribute('data-i18n'); // we manage this string manually
        renderChoices();
    }
}

function renderChoices() {
    const box = document.getElementById('box-choice');
    box.innerHTML = "";
    let choices = [{q: currentItem.q, a: currentItem.a}];
    
    // Choose distractors from the *same pool* type (平假名 vs 片假名... or just from general pool)
    // To make it easy, just choose randomly from same question pool
    let attempts = 0;
    while(choices.length < 4 && attempts < 100) {
        let randomItem = pool[Math.floor(Math.random()*pool.length)];
        // 确保不重复
        if(!choices.find(c => c.q === randomItem.q)) {
            choices.push({q: randomItem.q, a: randomItem.a});
        }
        attempts++;
    }
    choices.sort(() => Math.random() - 0.5);

    choices.forEach(c => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.innerText = c.q;
        btn.onclick = () => checkAnswer(c.q);
        box.appendChild(btn);
    });
}

function checkAnswer(val) {
    const fb = document.getElementById('feedback');
    const mode = document.querySelector('input[name="mode"]:checked').value;
    
    let isCorrect = false;
    if(mode === 'input') {
        isCorrect = (val.toLowerCase().trim() === currentItem.a.toLowerCase());
    } else {
        isCorrect = (val === currentItem.q);
    }

    if(isCorrect) {
        fb.innerText = t('fb_correct');
        fb.style.color = "var(--accent-green)";
        setTimeout(nextQuestion, 500);
    } else {
        fb.innerText = t('fb_wrong');
        fb.style.color = "var(--accent-red)";
        if(mode === 'input') {
            document.getElementById('user-in').value = "";
        }
    }
}

function toggleMode() {
    const mode = document.querySelector('input[name="mode"]:checked').value;
    document.getElementById('box-input').classList.toggle('hidden', mode !== 'input');
    document.getElementById('box-choice').classList.toggle('hidden', mode !== 'choice');
    if (pool.length > 0) {
        nextQuestion();
    } else {
        initQuiz();
    }
}

function toggleModal() {
    document.getElementById('help-modal').classList.toggle('hidden');
}

// 监听输入
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('user-in').addEventListener('input', (e) => {
        const val = e.target.value.toLowerCase().trim();
        if(val === currentItem.a) {
            checkAnswer(val);
        }
    });

    // 初始化
    showTable(null, 'seion');
    initQuiz();
});
