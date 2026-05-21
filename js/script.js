// ========================================
// こころのガチャ - メインスクリプト
// jQuery を使ってクリック→ランダム表示→揺れアニメーション を行う
// ========================================

// カテゴリとメッセージを持つ配列（出題仕様どおり12件）
const capsules = [
  {
    category: "ほっとする言葉",
    message: "今日は、ちゃんとここまで来ただけで十分です。"
  },
  {
    category: "ほっとする言葉",
    message: "焦らなくても大丈夫。深呼吸ひとつ分だけ、前に進めばいい。"
  },
  {
    category: "ほっとする言葉",
    message: "全部を今日片づけなくてもいい。"
  },
  {
    category: "小さなアドバイス",
    message: "まずは水を一口飲みましょう。"
  },
  {
    category: "小さなアドバイス",
    message: "スマホを閉じて、10秒だけ遠くを見てみましょう。"
  },
  {
    category: "小さなアドバイス",
    message: "次にやることを、ひとつだけ決めれば大丈夫です。"
  },
  {
    category: "短い格言",
    message: "静かな人ほど、深く進んでいる。"
  },
  {
    category: "短い格言",
    message: "整えることも、前に進むことの一部です。"
  },
  {
    category: "短い格言",
    message: "急がないことが、崩れない強さになる。"
  },
  {
    category: "自分を整える一言",
    message: "今の自分に必要なのは、気合いではなく余白かもしれません。"
  },
  {
    category: "自分を整える一言",
    message: "考えすぎたら、まず身体をゆるめる。"
  },
  {
    category: "自分を整える一言",
    message: "今日は完璧より、回復を優先していい。"
  }
];

// 回した回数をカウントする変数（初期値 0）
let count = 0;

// ページ読み込み後に処理を開始する
$(function () {

  // カテゴリ名 → CSS クラス名のマップ（カプセル色の切替に使う）
  const categoryClassMap = {
    "ほっとする言葉": "cat-relax",
    "小さなアドバイス": "cat-advice",
    "短い格言": "cat-quote",
    "自分を整える一言": "cat-balance"
  };

  // 「ガチャを回す」ボタンがクリックされたら処理を実行
  $("#gacha-button").on("click", function () {

    // 1. count を 1 増やす
    count = count + 1;

    // 2. Math.random() で capsules 配列からランダムに1つ選ぶ
    const randomIndex = Math.floor(Math.random() * capsules.length);
    const selected = capsules[randomIndex];

    // 3. 回した回数はすぐに更新（ガチャを回した瞬間に反映）
    $("#count-text").text("回した回数：" + count + "回");

    // 4. ガチャマシーンに shake クラスを付与して揺らす
    $("#gacha-machine").addClass("shake");

    // 5. shake アニメーションが終わってから（500ms 後）結果を表示する
    setTimeout(function () {
      // shake クラスを削除
      $("#gacha-machine").removeClass("shake");

      // 選ばれた category と message を画面に表示
      $("#category").text(selected.category);
      $("#message").text(selected.message);

      // カプセル色をカテゴリに合わせて切替＋開くアニメーション
      const $capsule = $(".capsule-icon");
      $capsule.removeClass("cat-relax cat-advice cat-quote cat-balance open");
      const newCatClass = categoryClassMap[selected.category];
      if (newCatClass) {
        $capsule.addClass(newCatClass);
      }
      // 強制再描画してアニメーションを必ず再生させる
      void document.querySelector(".capsule-icon").offsetWidth;
      $capsule.addClass("open");

      // 結果カードに fade-in クラスを付与（毎回再生されるよう一度外して付け直す）
      $("#result-card").removeClass("fade-in");
      void document.getElementById("result-card").offsetWidth;
      $("#result-card").addClass("fade-in");

      // カプセルは少し開いたまま保持してから閉じる
      setTimeout(function () {
        $capsule.removeClass("open");
      }, 1200);

    }, 500); // ← shake と同じ長さ。これで「揺れ終わってから結果が出る」

  });

});
