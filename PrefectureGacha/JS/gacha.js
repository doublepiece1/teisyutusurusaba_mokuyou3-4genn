
// 47都道府県のデータ
const prefectures = [
    "北海道",
    "青森県", "岩手県", "宮城県", "秋田県", "山形県", "福島県",
    "茨城県", "栃木県", "群馬県", "埼玉県", "千葉県", "東京都",
    "神奈川県", "新潟県", "富山県", "石川県", "福井県", "山梨県",
    "長野県", "岐阜県", "静岡県", "愛知県", "三重県", "滋賀県",
    "京都府", "大阪府", "兵庫県", "奈良県", "和歌山県", "鳥取県",
    "島根県", "岡山県", "広島県", "山口県", "徳島県", "香川県",
    "愛媛県", "高知県", "福岡県", "佐賀県", "長崎県", "熊本県",
    "大分県", "宮崎県", "鹿児島県", "沖縄県"
];

// 外れ枠
const missItem = "謎の石";

// 獲得済みの都道府県
const collected = new Set();

// HTMLの要素を取得
const singleButton = document.getElementById("singleButton");
const tenButton = document.getElementById("tenButton");
const resultArea = document.getElementById("resultArea");
const collectionCount = document.getElementById("collectionCount");
const collectionArea = document.getElementById("collectionArea");

//画像の場所を取得する
function getImagePath(name){
    return `image/$(name).png`;
}

// 単発ガチャ
singleButton.addEventListener("click", () => {
    playGacha(1);
});

// 10連ガチャ
tenButton.addEventListener("click", () => {
    playGacha(10);
});

// ガチャを回す
function playGacha(count) {

    resultArea.innerHTML = "";

    for (let i = 0; i < count; i++) {

        const result = drawGacha();

        showResult(result);
    }

    updateCollection();
    checkComplete();
}

// 抽選処理
function drawGacha() {

    // 1%の確率で謎の石
    if (Math.random() < 0.01) {
        return {
            name: missItem,
            isMiss: true,
            isNew: false
        };
    }

    // 都道府県をランダムに選択
    const index = Math.floor(Math.random() * prefectures.length);
    const name = prefectures[index];

    // 初めて出たか確認
    const isNew = !collected.has(name);

    // 獲得済みに登録s
    collected.add(name);

    return {
        name: name,
        isMiss: false,
        isNew: isNew
    };
}

// ガチャ結果を表示
function showResult(result) {

    const card = document.createElement("div");
    card.classList.add("result-card");

    if (result.isMiss) {

        card.classList.add("miss");
        card.innerHTML = `
            <h3>🪨 謎の石</h3>
            <p>何に使うのか不明。</p>
            <p>残念！</p>
        `;

    } else {

        if (result.isNew) {
            card.classList.add("new");
        }

        card.innerHTML = `
        <img
            src="${getImagePath(result.name)}"
            alt="${result.name}"
            class="prefecture-image"
        >
            <h3>${result.name}</h3>
            <p>${result.isNew ? "NEW！初獲得！" : "重複！"}</p>
        `;
    }

    resultArea.appendChild(card);
}

// 図鑑を更新
function updateCollection() {

    collectionCount.textContent =
        `${collected.size} / 47 都道府県`;

    collectionArea.innerHTML = "";

    prefectures.forEach(name => {

        const card = document.createElement("div");
        card.classList.add("prefecture-card");

        if (collected.has(name)) {
            card.innerHTML = `
            <img
                src="${getImagePath(name)}"
                alt="${name}"
                class="prefecture-image"
                >
                <p>${name}</p>
            `;
        } else {
            card.classList.add("locked");
            card.innerHTML =`
            <div class="unknown-image">?</div>
            <p>???</p>
            `;
        }

        collectionArea.appendChild(card);
    });
}

// コンプリート判定
function checkComplete() {

    if (collected.size === 47) {

        alert("おめでとうございます！47都道府県コンプリート！");
    }
}

// 最初の図鑑を表示
updateCollection();