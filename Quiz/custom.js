$(document).ready(function () {
  // 共通ストレージキー（無料版・有料版で完全共有し、IDで引き継ぐ）
  const STORAGE_KEYS = {
    FAVS: "zukai_rugby_quiz_favs",
    MEMOS: "zukai_rugby_quiz_memos",
  };

  let currentQuestions = [];
  let currentIndex = 0;
  let score = 0;
  let isListMode = false; // 右上スイッチ（一覧モード）の状態
  let isSingleQuestionPlay = false; // 一覧から1問だけ解いている状態か
  let lastListContext = null; // 一覧へ戻るための履歴

  // 全データを統合
  const rawAllData = [
    ...(typeof beginnerData !== "undefined" ? beginnerData : []),
    ...(typeof intermediateData !== "undefined" ? intermediateData : []),
    ...(typeof advancedData !== "undefined" ? advancedData : []),
  ];

  // 有料版かどうかを判定
  function isPremiumMode() {
    return window.APP_MODE === "premium";
  }

  // 無料版で解放する中級テーマタグを取得（例："キック", "ラインアウト"）
  function getFreeTag() {
    return window.FREE_TAG || "";
  }

  // 無料版の場合、対象ボタンに自動で赤枠ハイライトと「（無料）」ラベルを付与
  if (!isPremiumMode()) {
    const freeTag = getFreeTag();
    $('.mode-btn[data-mode="beginner"]').addClass("free-highlight");

    if (freeTag) {
      const $targetBtn = $(
        `.mode-btn[data-mode="intermediate"][data-tag="${freeTag}"]`
      );
      $targetBtn.addClass("free-highlight");
      if ($targetBtn.length && !$targetBtn.text().includes("無料")) {
        $targetBtn.text(`${$targetBtn.text().trim()}`);
      }
    }
  }

  // 現在のページで利用可能な問題プールを取得
  function getAvailableDataPool() {
    if (isPremiumMode()) return rawAllData;

    const freeTag = getFreeTag();
    const bPool = (
      typeof beginnerData !== "undefined" ? beginnerData : []
    ).filter((q) => q.isFree === true);
    const iPool = (
      typeof intermediateData !== "undefined" ? intermediateData : []
    ).filter(
      (q) => q.isFree === true && freeTag && q.tags && q.tags.includes(freeTag)
    );
    const aPool = (
      typeof advancedData !== "undefined" ? advancedData : []
    ).filter((q) => q.isFree === true);

    return [...bPool, ...iPool, ...aPool];
  }

  /* ====================================
     ストレージ操作（お気に入り・メモ）
  ==================================== */
  function getFavorites() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.FAVS)) || [];
  }

  function toggleFavorite(questionId) {
    let favs = getFavorites();
    if (favs.includes(questionId)) {
      favs = favs.filter((id) => id !== questionId);
    } else {
      favs.push(questionId);
    }
    localStorage.setItem(STORAGE_KEYS.FAVS, JSON.stringify(favs));
    updateStarUI(questionId);
  }

  function updateStarUI(questionId) {
    const favs = getFavorites();
    const $favBtn = $("#fav-btn");
    if (favs.includes(questionId)) {
      $favBtn.text("★").addClass("active");
    } else {
      $favBtn.text("☆").removeClass("active");
    }
  }

  function getMemos() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.MEMOS)) || {};
  }

  function saveMemo(questionId, text) {
    if (!questionId) return;
    const memos = getMemos();
    if (text.trim() === "") {
      delete memos[questionId];
    } else {
      memos[questionId] = text;
    }
    localStorage.setItem(STORAGE_KEYS.MEMOS, JSON.stringify(memos));
  }

  /* ====================================
     右上：一覧モード切替スイッチ
  ==================================== */
  $("#list-mode-toggle").on("change", function () {
    isListMode = $(this).is(":checked");
    if (isListMode) {
      $("#list-mode-badge").text("ON").addClass("is-on");
    } else {
      $("#list-mode-badge").text("OFF").removeClass("is-on");
    }
  });

  /* ====================================
     有料誘導アラート（無料版用）
  ==================================== */
  function showPremiumAlert() {
    $("#custom-settings").slideUp(200);
    $("#premium-alert")
      .stop(true, true)
      .slideDown(200, function () {
        $("html, body").animate(
          { scrollTop: $("#premium-alert").offset().top - 100 },
          400
        );
      });
  }

  /* ====================================
     ナビゲーション（カテゴリー選択）
  ==================================== */
  $(".mode-btn").on("click", function () {
    const mode = $(this).data("mode");
    const tag = $(this).data("tag");
    const isPremium = isPremiumMode();
    const freeTag = getFreeTag();

    // 無料版のアクセス制限チェック（初級・お気に入り・指定された無料タグのみ許可）
    if (!isPremium) {
      const isAllowedFree =
        mode === "beginner" ||
        mode === "favorite" ||
        (mode === "intermediate" && freeTag && tag === freeTag);

      if (!isAllowedFree) {
        showPremiumAlert();
        return;
      }
    }

    $("#premium-alert").hide();

    let filteredData = [];
    let title = "";

    if (mode === "favorite") {
      const favs = getFavorites();
      filteredData = getAvailableDataPool().filter((q) => favs.includes(q.id));
      if (filteredData.length === 0) {
        alert(
          "お気に入りに登録された問題がありません。\n各問題の右上の「☆」をタップして登録してください！"
        );
        return;
      }
      title = "【★ お気に入りクイズ】";
    } else if (mode === "beginner") {
      const pool = typeof beginnerData !== "undefined" ? beginnerData : [];
      filteredData = isPremium ? pool : pool.filter((q) => q.isFree === true);
      title = "【初級コース】";
    } else if (mode === "advanced") {
      const pool = typeof advancedData !== "undefined" ? advancedData : [];
      filteredData = isPremium ? pool : pool.filter((q) => q.isFree === true);
      title = "【上級コース】";
    } else if (mode === "intermediate") {
      const pool =
        typeof intermediateData !== "undefined" ? intermediateData : [];
      const tagMatched = pool.filter((q) => q.tags && q.tags.includes(tag));
      filteredData = isPremium
        ? tagMatched
        : tagMatched.filter((q) => q.isFree === true);
      title = `【中級コース：${tag}】`;
    }

    if (filteredData.length === 0) {
      alert("該当する問題がまだ登録されていません。");
      return;
    }

    // 一覧モードがONの場合は問題一覧画面へ
    if (isListMode) {
      lastListContext = { data: filteredData, title: title };
      showQuestionList(filteredData, title);
      return;
    }

    // 通常モード：シャッフルして最大10問出題
    const quizSet = shuffleArray(filteredData).slice(0, 10);
    isSingleQuestionPlay = false;
    startQuiz(quizSet, title);
  });

  // カスタムクイズ開始
  $("#start-custom-btn").on("click", function () {
    const count = parseInt($("#custom-count").val(), 10);
    const selectedTags = [];
    $(".tag-label input:checked").each(function () {
      selectedTags.push($(this).val());
    });

    if (selectedTags.length === 0) {
      alert("対象カテゴリーを1つ以上選択してください。");
      return;
    }

    // 無料版の場合は「お気に入り」のみ選択時だけ許可
    if (!isPremiumMode()) {
      const onlyFavorite =
        selectedTags.length === 1 && selectedTags[0] === "お気に入り";
      if (!onlyFavorite) {
        showPremiumAlert();
        return;
      }
    }

    const favs = getFavorites();
    const isFavChecked = selectedTags.includes("お気に入り");

    let customPool = getAvailableDataPool().filter((q) => {
      const matchTag =
        q.tags &&
        q.tags.some((t) => selectedTags.includes(t) && t !== "お気に入り");
      const matchFav = isFavChecked && favs.includes(q.id);
      return matchTag || matchFav;
    });

    if (customPool.length === 0) {
      alert("該当する問題がありません。");
      return;
    }

    $("#premium-alert").hide();
    $("#custom-settings").slideUp(200);

    if (isListMode) {
      lastListContext = { data: customPool, title: "【カスタム一覧】" };
      showQuestionList(customPool, "【カスタム一覧】");
      return;
    }

    const quizSet = shuffleArray(customPool).slice(0, count);
    isSingleQuestionPlay = false;
    startQuiz(quizSet, "【カスタムクイズ】");
  });

  /* ====================================
     問題一覧画面（スタディ風リスト）
  ==================================== */
  function showQuestionList(dataArray, titleLabel) {
    $("#nav-screen").hide();
    $("#quiz-screen").hide();
    $("#result-screen").hide();

    $("#list-category-title").text(titleLabel);
    $("#list-count-label").text(`全 ${dataArray.length} 問`);

    const favs = getFavorites();
    const memos = getMemos();
    const $container = $("#question-list-container");
    $container.empty();

    dataArray.forEach((qData, index) => {
      const isFav = qData.id && favs.includes(qData.id);
      const hasMemo =
        qData.id && memos[qData.id] && memos[qData.id].trim() !== "";

      let badges = "";
      if (isFav) badges += `<span class="list-badge fav">★ お気に入り</span>`;
      if (hasMemo) badges += `<span class="list-badge memo">📝 メモあり</span>`;

      const $item = $(`
        <button type="button" class="q-list-item">
          <div class="q-list-item-main">
            <span class="q-list-num">Q${index + 1}</span>
            <div class="q-list-text-wrap">
              <div class="q-list-title">${escapeHtml(qData.q)}</div>
              ${badges ? `<div class="q-list-badges">${badges}</div>` : ""}
            </div>
          </div>
          <span class="q-list-arrow">›</span>
        </button>
      `);

      $item.on("click", function () {
        isSingleQuestionPlay = true;
        startQuiz([qData], titleLabel);
      });

      $container.append($item);
    });

    $("#list-screen").fadeIn(250);
    window.scrollTo(0, 0);
  }

  // 一覧画面からトップへ戻る
  $("#btn-list-to-top").on("click", function () {
    $("#list-screen").hide();
    $("#nav-screen").fadeIn(250);
    window.scrollTo(0, 0);
  });

  /* ====================================
     クイズ実行・正誤判定ロジック
  ==================================== */
  function startQuiz(dataArray, titleLabel) {
    if (!dataArray || dataArray.length === 0) return;

    currentQuestions = [...dataArray];
    currentIndex = 0;
    score = 0;

    $("#nav-screen").hide();
    $("#list-screen").hide();
    $("#result-screen").hide();
    $("#q-category-label").text(titleLabel);
    $("#quiz-screen").fadeIn(250);
    window.scrollTo(0, 0);

    loadQuestion();
  }

  function loadQuestion() {
    const qData = currentQuestions[currentIndex];

    $("#feedback-area").hide();
    $("#exp-image-area").hide();
    $("#exp-image-container").empty();
    $("#memo-saved-msg").hide();

    $("#submit-btn").show().prop("disabled", true);

    if (isSingleQuestionPlay) {
      $("#q-num-wrap").text("一覧から出題（1問限定）");
    } else {
      $("#q-num-wrap").html(
        `第 <span id="q-num">${currentIndex + 1}</span> / ${currentQuestions.length} 問`
      );
    }

    $("#q-text").text(qData.q);

    // 星マーク更新
    if (qData.id) {
      updateStarUI(qData.id);
      $("#fav-btn").show();
    } else {
      $("#fav-btn").hide();
    }

    // 選択肢ボタン生成
    const $choices = $("#choices-area");
    $choices.empty();

    qData.choices.forEach((choiceText, index) => {
      const $btn = $("<button>")
        .addClass("choice-btn")
        .text(choiceText)
        .attr("data-index", index);

      $btn.on("click", function () {
        $(this).toggleClass("selected");
        $("#submit-btn").prop("disabled", $(".choice-btn.selected").length === 0);
      });
      $choices.append($btn);
    });
  }

  // お気に入り星タップ
  $("#fav-btn").on("click", function () {
    const currentQ = currentQuestions[currentIndex];
    if (currentQ && currentQ.id) {
      toggleFavorite(currentQ.id);
    }
  });

  // 「回答する」ボタン
  $("#submit-btn").on("click", function () {
    const qData = currentQuestions[currentIndex];

    let userAns = [];
    $(".choice-btn.selected").each(function () {
      userAns.push(parseInt($(this).attr("data-index"), 10));
    });
    userAns.sort();

    const correctAns = qData.ans.slice().sort();
    const isCorrect = JSON.stringify(userAns) === JSON.stringify(correctAns);

    $(".choice-btn").prop("disabled", true);
    $("#submit-btn").hide();

    $(".choice-btn").each(function () {
      const idx = parseInt($(this).attr("data-index"), 10);
      if (correctAns.includes(idx)) {
        $(this).css({
          "border-color": "var(--primary-green)",
          "background-color": "#f1f8e9",
        });
      }
    });

    const $judge = $("#judge-text");
    if (isCorrect) {
      $judge.text("⭕️ 正解！").removeClass("incorrect").addClass("correct");
      score++;
    } else {
      $judge.text("❌ 不正解...").removeClass("correct").addClass("incorrect");
    }

    // 解説テキスト
    $("#exp-text").html(`<strong>解説：</strong><br>${qData.exp}`);

    // 解説画像（複数配列 expImages と単数 expImage の両方に対応）
    const $imgContainer = $("#exp-image-container");
    $imgContainer.empty();

    let images = [];
    if (Array.isArray(qData.expImages) && qData.expImages.length > 0) {
      images = qData.expImages;
    } else if (qData.expImage) {
      images = [qData.expImage];
    }

    if (images.length > 0) {
      images.forEach(function (imgSrc) {
        $imgContainer.append(
          `<img src="${imgSrc}" alt="解説図解" style="max-width: 100%; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">`
        );
      });
      $("#exp-image-area").hide().delay(150).fadeIn(600);
    } else {
      $("#exp-image-area").hide();
    }

    // 保存済みメモの読み込み（問題IDに紐づけて取得）
    const memos = getMemos();
    if (qData.id && memos[qData.id]) {
      $("#q-memo").val(memos[qData.id]);
    } else {
      $("#q-memo").val("");
    }

    // ボタンの切り替え（1問限定モードなら「一覧に戻る」を表示）
    if (isSingleQuestionPlay) {
      $("#next-btn").hide();
      $("#back-to-list-after-q-btn").show();
    } else {
      $("#back-to-list-after-q-btn").hide();
      $("#next-btn")
        .text(
          currentIndex + 1 < currentQuestions.length
            ? "次の問題へ"
            : "結果を見る"
        )
        .show();
    }

    $("#feedback-area").fadeIn(350);
  });

  // メモ保存ボタン＆入力時の自動保存
  $("#save-memo-btn").on("click", function () {
    const currentQ = currentQuestions[currentIndex];
    if (!currentQ || !currentQ.id) return;
    saveMemo(currentQ.id, $("#q-memo").val());
    $("#memo-saved-msg").stop(true, true).fadeIn(200).delay(1500).fadeOut(200);
  });

  $("#q-memo").on("input", function () {
    const currentQ = currentQuestions[currentIndex];
    if (!currentQ || !currentQ.id) return;
    saveMemo(currentQ.id, $(this).val());
  });

  // 次の問題へ
  $("#next-btn").on("click", function () {
    currentIndex++;
    if (currentIndex < currentQuestions.length) {
      loadQuestion();
      window.scrollTo(0, 0);
    } else {
      showResult();
    }
  });

  // 1問解答後に一覧へ戻る
  $("#back-to-list-after-q-btn").on("click", function () {
    if (lastListContext) {
      showQuestionList(lastListContext.data, lastListContext.title);
    } else {
      $("#quiz-screen").hide();
      $("#nav-screen").fadeIn(250);
    }
  });

  function showResult() {
    $("#quiz-screen").hide();
    const total = currentQuestions.length;
    $("#result-score").text(`${total}問中 ${score}問正解！`);

    const $msg = $("#result-msg");
    if (score === total) {
      $msg
        .text("全問正解おめでとう！素晴らしい！")
        .css("color", "var(--correct)");
    } else if (score >= total * 0.7) {
      $msg
        .text("惜しい！あともう少し！")
        .css("color", "var(--primary-green)");
    } else {
      $msg
        .text("がんばろう！もう一度チャレンジ！")
        .css("color", "var(--incorrect)");
    }
    $("#result-screen").fadeIn(350);
  }

  function shuffleArray(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
});