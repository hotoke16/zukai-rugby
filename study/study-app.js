document.addEventListener("DOMContentLoaded", () => {
  // 無料版判定（study-free.html で window.APP_MODE = "free" が指定された場合のみ制限）
  const isFreeMode = window.APP_MODE === "free";
  const freeThemeId = window.FREE_THEME_ID || "basic";

  // localStorage 保存用キー（有料版・無料版で完全共通）
  const STORAGE_KEYS = {
    FAVORITES: "zukai_study_favorites",
    COMPLETED: "zukai_study_completed",
    MEMOS: "zukai_study_memos"
  };

  // 状態管理
  let favorites = JSON.parse(localStorage.getItem(STORAGE_KEYS.FAVORITES) || "[]");
  let completed = JSON.parse(localStorage.getItem(STORAGE_KEYS.COMPLETED) || "[]");
  let memos = JSON.parse(localStorage.getItem(STORAGE_KEYS.MEMOS) || "{}");

  let currentMode = "theme";
  let currentThemeIndex = 0;
  let currentLessonList = [];
  let currentLessonIndex = 0;
  let currentSlideIndex = 0;

  // DOM要素取得
  const views = {
    home: document.getElementById("view-home"),
    subthemes: document.getElementById("view-subthemes"),
    lesson: document.getElementById("view-lesson")
  };

  function switchView(viewName) {
    Object.values(views).forEach(v => v.classList.remove("active"));
    views[viewName].classList.add("active");
    window.scrollTo(0, 0);
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    localStorage.setItem(STORAGE_KEYS.COMPLETED, JSON.stringify(completed));
    localStorage.setItem(STORAGE_KEYS.MEMOS, JSON.stringify(memos));
  }

  // 現在表示中のレッスンが「無料版の制限対象（第2章以降）」か判定
  function isCurrentLessonLocked() {
    if (!isFreeMode) return false;
    const lesson = currentLessonList[currentLessonIndex];
    return lesson && lesson.parentThemeId !== freeThemeId;
  }

  // 完全版案内ポップアップ制御
  const premiumModal = document.getElementById("premium-modal");
  const modalThemeLabel = document.getElementById("premium-modal-theme-name");
  const closeModalBtn = document.getElementById("btn-close-premium-modal");

  function openPremiumModal(featureLabel) {
    if (!premiumModal) return;
    if (modalThemeLabel) {
      modalThemeLabel.textContent = featureLabel
        ? `「${featureLabel}」は完全版メンバー限定機能です`
        : "この機能は完全版メンバー限定コンテンツです";
    }
    premiumModal.style.display = "flex";
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", () => {
      premiumModal.style.display = "none";
    });
  }
  if (premiumModal) {
    premiumModal.addEventListener("click", e => {
      if (e.target === premiumModal) {
        premiumModal.style.display = "none";
      }
    });
  }

  // ==========================================
  // ① ホーム画面の描画
  // ==========================================
  function renderHome() {
    const themeListEl = document.getElementById("theme-list");
    themeListEl.innerHTML = "";

    let totalLessons = 0;
    let totalDone = 0;

    STUDY_THEMES.forEach((theme, index) => {
      const num = index + 1;
      if (theme.isPublished && theme.lessons) {
        totalLessons += theme.lessons.length;
        theme.lessons.forEach(l => {
          if (completed.includes(l.id)) totalDone++;
        });
      }

      const card = document.createElement("button");
      card.type = "button";

      if (!theme.isPublished) {
        // 未公開（準備中）のテーマ
        card.className = "theme-card is-disabled";
        card.innerHTML = `
          <div class="theme-card-left">
            <span class="theme-num">${num}</span>
            <span class="theme-name">${theme.title}</span>
          </div>
          <span class="theme-status is-coming">準備中</span>
        `;
        card.disabled = true;
      } else {
        // 公開済みテーマ（無料版でも2章以降をタップして子テーマへ進める）
        const isTrialTheme = isFreeMode && theme.id !== freeThemeId;
        card.className = "theme-card" + (isTrialTheme ? " is-trial" : "");

        let badgeLabel = "学習する ›";
        let badgeClass = "is-open";
        if (isFreeMode) {
          badgeLabel = isTrialTheme ? "お試し ›" : "無料学習 ›";
          badgeClass = isTrialTheme ? "is-trial" : "is-open";
        }

        card.innerHTML = `
          <div class="theme-card-left">
            <span class="theme-num">${num}</span>
            <span class="theme-name">${theme.title}</span>
          </div>
          <span class="theme-status ${badgeClass}">${badgeLabel}</span>
        `;
        card.addEventListener("click", () => {
          currentMode = "theme";
          currentThemeIndex = index;
          renderSubthemes();
          switchView("subthemes");
        });
      }

      themeListEl.appendChild(card);
    });

    // 進捗バーとお気に入り数の更新
    const percent = totalLessons > 0 ? Math.round((totalDone / totalLessons) * 100) : 0;
    document.getElementById("total-progress-text").textContent = `${totalDone} / ${totalLessons} 完了 (${percent}%)`;
    document.getElementById("total-progress-bar").style.width = `${percent}%`;
    document.getElementById("favorite-count-badge").textContent = favorites.length;
  }

  // お気に入り一覧を開く
  document.getElementById("btn-open-favorites").addEventListener("click", () => {
    const allFavLessons = [];
    STUDY_THEMES.forEach((theme, tIdx) => {
      if (theme.isPublished && theme.lessons) {
        theme.lessons.forEach((lesson, lIdx) => {
          if (favorites.includes(lesson.id)) {
            allFavLessons.push({
              ...lesson,
              parentThemeId: theme.id,
              parentThemeTitle: theme.title,
              numberLabel: `${tIdx + 1}-${lIdx + 1}`
            });
          }
        });
      }
    });

    if (allFavLessons.length === 0) {
      alert("まだお気に入りに登録された項目がありません。\n学習画面右上の「★ お気に入り（保存）」から登録できます。");
      return;
    }

    currentMode = "favorite";
    currentLessonList = allFavLessons;
    renderFavoriteSubthemes();
    switchView("subthemes");
  });

  // ==========================================
  // ② 子テーマ一覧の描画
  // ==========================================
  function renderSubthemes() {
    const theme = STUDY_THEMES[currentThemeIndex];
    const themeNum = currentThemeIndex + 1;
    const numStr = String(themeNum).padStart(2, "0");

    document.getElementById("subtheme-header-number").textContent = `THEME ${numStr}`;
    document.getElementById("subtheme-header-title").textContent = theme.title;

    currentLessonList = theme.lessons.map((l, idx) => ({
      ...l,
      parentThemeId: theme.id,
      parentThemeTitle: theme.title,
      numberLabel: `${themeNum}-${idx + 1}`
    }));

    const doneCount = currentLessonList.filter(l => completed.includes(l.id)).length;
    document.getElementById("subtheme-progress-pill").textContent = `${doneCount} / ${currentLessonList.length} 理解済み`;

    renderLessonCards(currentLessonList);
  }

  function renderFavoriteSubthemes() {
    document.getElementById("subtheme-header-number").textContent = "FAVORITES";
    document.getElementById("subtheme-header-title").textContent = "★ お気に入り復習リスト";
    document.getElementById("subtheme-progress-pill").textContent = `${currentLessonList.length} 件保存中`;

    renderLessonCards(currentLessonList);
  }

  function renderLessonCards(list) {
    const listEl = document.getElementById("subtheme-list");
    listEl.innerHTML = "";

    list.forEach((lesson, idx) => {
      const isDone = completed.includes(lesson.id);
      const isFav = favorites.includes(lesson.id);
      const hasMemo = Boolean(memos[lesson.id] && memos[lesson.id].trim() !== "");

      const card = document.createElement("button");
      card.type = "button";
      card.className = "subtheme-card" + (isDone ? " is-completed" : "");

      let badgesHtml = "";
      if (isDone) badgesHtml += `<span class="mini-badge done">✓ 理解済み</span>`;
      if (isFav) badgesHtml += `<span class="mini-badge fav">★ お気に入り</span>`;
      if (hasMemo) badgesHtml += `<span class="mini-badge memo">📝 メモあり</span>`;

      card.innerHTML = `
        <div class="subtheme-title-wrap">
          <span class="subtheme-title">${lesson.numberLabel}. ${lesson.title}</span>
          ${badgesHtml ? `<div class="subtheme-badges">${badgesHtml}</div>` : ""}
        </div>
        <span class="subtheme-arrow">›</span>
      `;

      card.addEventListener("click", () => {
        currentLessonIndex = idx;
        renderLesson();
        switchView("lesson");
      });

      listEl.appendChild(card);
    });
  }

  // ==========================================
  // ③ 学習詳細画面の描画
  // ==========================================
  function renderLesson() {
    const lesson = currentLessonList[currentLessonIndex];
    const isLocked = isCurrentLessonLocked();
    currentSlideIndex = 0;

    document.getElementById("lesson-theme-name").textContent = `テーマ：${lesson.parentThemeTitle}`;
    document.getElementById("lesson-title").textContent = `${lesson.numberLabel}. ${lesson.title}`;

    updateHeaderActionButtons(lesson.id);
    renderCarousel(lesson.images || [], true);

    const expEl = document.getElementById("lesson-explanation");
    expEl.innerHTML = escapeHtml(lesson.explanation).replace(/\n/g, "<br>");

    renderRelatedVideos(lesson.relatedVideos || []);
    renderYoutubeVideo(lesson.youtubeVideo);

    // マイメモ読み込み（第2章以降の無料版では読み取り専用にしてタップ時にポップアップ）
    const memoTextarea = document.getElementById("lesson-memo");
    memoTextarea.value = memos[lesson.id] || "";
    if (isLocked) {
      memoTextarea.setAttribute("readonly", "readonly");
      memoTextarea.placeholder = "🔒 マイメモ機能は完全版で利用できます（タップで詳細）";
    } else {
      memoTextarea.removeAttribute("readonly");
      memoTextarea.placeholder = "💡 ここに気づいたことやメモを入力...";
    }
    document.getElementById("memo-status").classList.remove("is-visible");

    document.getElementById("btn-prev-lesson").disabled = currentLessonIndex === 0;
    document.getElementById("btn-next-lesson").disabled = currentLessonIndex >= currentLessonList.length - 1;
  }

  function updateHeaderActionButtons(lessonId) {
    const favBtn = document.getElementById("btn-toggle-favorite");
    const compBtn = document.getElementById("btn-toggle-complete");

    if (favorites.includes(lessonId)) {
      favBtn.classList.add("is-active");
      favBtn.textContent = "★ お気に入り済み";
    } else {
      favBtn.classList.remove("is-active");
      favBtn.textContent = "★ お気に入り（保存）";
    }

    if (completed.includes(lessonId)) {
      compBtn.classList.add("is-completed");
      compBtn.textContent = "✓ 理解済み！";
    } else {
      compBtn.classList.remove("is-completed");
      compBtn.textContent = "✓ 理解したらチェック";
    }
  }

  // カルーセル描画（1枚目は表示し、2枚目以降への操作時にポップアップ）
  function renderCarousel(images, withFade = true) {
    const wrapper = document.getElementById("carousel-wrapper");
    if (!images || images.length === 0) {
      wrapper.style.display = "none";
      return;
    }

    wrapper.style.display = "block";
    const imgEl = document.getElementById("carousel-img");
    const dotsEl = document.getElementById("carousel-dots");
    const counterEl = document.getElementById("carousel-counter");
    const prevArrow = document.getElementById("btn-slide-prev");
    const nextArrow = document.getElementById("btn-slide-next");
    const isLocked = isCurrentLessonLocked();

    if (withFade) {
      imgEl.classList.remove("is-fading");
      void imgEl.offsetWidth;
      imgEl.classList.add("is-fading");
    }

    imgEl.src = images[currentSlideIndex];

    // 1枚だけの場合は矢印とインジケーターを隠す
    if (images.length === 1) {
      prevArrow.style.display = "none";
      nextArrow.style.display = "none";
      document.getElementById("carousel-indicators").style.display = "none";
      return;
    }

    prevArrow.style.display = "flex";
    nextArrow.style.display = "flex";
    document.getElementById("carousel-indicators").style.display = "flex";

    dotsEl.innerHTML = "";
    images.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot" + (i === currentSlideIndex ? " active" : "");
      dot.addEventListener("click", () => {
        if (isLocked && i > 0) {
          openPremiumModal("2枚目以降の図解スライド");
          return;
        }
        if (currentSlideIndex === i) return;
        currentSlideIndex = i;
        renderCarousel(images, true);
      });
      dotsEl.appendChild(dot);
    });

    counterEl.textContent = isLocked
      ? `1/${images.length}（続きは完全版）`
      : `${currentSlideIndex + 1}/${images.length}`;
  }

  // 左右矢印ボタン
  document.getElementById("btn-slide-prev").addEventListener("click", () => {
    if (isCurrentLessonLocked()) {
      openPremiumModal("図解スライドの切り替え");
      return;
    }
    const images = currentLessonList[currentLessonIndex].images || [];
    if (images.length <= 1) return;
    currentSlideIndex = (currentSlideIndex - 1 + images.length) % images.length;
    renderCarousel(images, true);
  });

  document.getElementById("btn-slide-next").addEventListener("click", () => {
    if (isCurrentLessonLocked()) {
      openPremiumModal("2枚目以降の図解スライド");
      return;
    }
    const images = currentLessonList[currentLessonIndex].images || [];
    if (images.length <= 1) return;
    currentSlideIndex = (currentSlideIndex + 1) % images.length;
    renderCarousel(images, true);
  });

  // スマホ左右スワイプ操作（第2章以降はスワイプでポップアップ表示）
  let touchStartX = 0;
  const stageEl = document.getElementById("carousel-stage");
  stageEl.addEventListener("touchstart", e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  stageEl.addEventListener("touchend", e => {
    const diffX = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diffX) <= 35) return;

    if (isCurrentLessonLocked()) {
      openPremiumModal("図解スライドの切り替え");
      return;
    }

    const images = currentLessonList[currentLessonIndex].images || [];
    if (images.length <= 1) return;
    if (diffX > 35) {
      currentSlideIndex = (currentSlideIndex - 1 + images.length) % images.length;
      renderCarousel(images, true);
    } else if (diffX < -35) {
      currentSlideIndex = (currentSlideIndex + 1) % images.length;
      renderCarousel(images, true);
    }
  }, { passive: true });

  // 関連動画（X・Instagram）描画
  function renderRelatedVideos(videos) {
    const section = document.getElementById("related-videos-section");
    const grid = document.getElementById("related-videos-grid");

    if (!videos || videos.length === 0) {
      section.style.display = "none";
      return;
    }

    section.style.display = "block";
    grid.innerHTML = "";
    grid.className = "sns-grid" + (videos.length === 1 ? " is-single" : "");

    videos.forEach(v => {
      const isIg = v.platform === "instagram";
      const iconSvg = isIg
        ? `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`
        : `<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;

      const a = document.createElement("a");
      a.href = v.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "sns-card";
      a.innerHTML = `
        <span class="sns-badge-icon ${isIg ? "is-ig" : "is-x"}">${iconSvg}</span>
        <span class="sns-card-title">${escapeHtml(v.title)}</span>
      `;

      // 第2章以降の無料版ではリンク遷移を止めてポップアップを表示
      a.addEventListener("click", e => {
        if (isCurrentLessonLocked()) {
          e.preventDefault();
          openPremiumModal("関連動画（X・Instagram）");
        }
      });

      grid.appendChild(a);
    });
  }

  // YouTube解説動画描画＆クリック制御
  function renderYoutubeVideo(yt) {
    const section = document.getElementById("youtube-section");
    if (!yt || !yt.url) {
      section.style.display = "none";
      return;
    }

    section.style.display = "block";
    document.getElementById("youtube-card-link").href = yt.url;
    document.getElementById("youtube-video-title").textContent = yt.title;
  }

  document.getElementById("youtube-card-link").addEventListener("click", e => {
    if (isCurrentLessonLocked()) {
      e.preventDefault();
      openPremiumModal("YouTube解説動画");
    }
  });

  // お気に入り・理解済み・メモの操作イベント
  document.getElementById("btn-toggle-favorite").addEventListener("click", () => {
    const id = currentLessonList[currentLessonIndex].id;
    if (favorites.includes(id)) {
      favorites = favorites.filter(item => item !== id);
    } else {
      favorites.push(id);
    }
    saveState();
    updateHeaderActionButtons(id);
  });

  document.getElementById("btn-toggle-complete").addEventListener("click", () => {
    const id = currentLessonList[currentLessonIndex].id;
    if (completed.includes(id)) {
      completed = completed.filter(item => item !== id);
    } else {
      completed.push(id);
    }
    saveState();
    updateHeaderActionButtons(id);
  });

  // マイメモ：第2章以降の無料版ではタップ時にポップアップ表示
  const memoTextareaEl = document.getElementById("lesson-memo");
  memoTextareaEl.addEventListener("click", e => {
    if (isCurrentLessonLocked()) {
      e.preventDefault();
      memoTextareaEl.blur();
      openPremiumModal("マイメモ機能");
    }
  });

  memoTextareaEl.addEventListener("focus", e => {
    if (isCurrentLessonLocked()) {
      e.preventDefault();
      memoTextareaEl.blur();
      openPremiumModal("マイメモ機能");
    }
  });

  let memoTimer = null;
  memoTextareaEl.addEventListener("input", e => {
    if (isCurrentLessonLocked()) return;
    const id = currentLessonList[currentLessonIndex].id;
    memos[id] = e.target.value;
    saveState();

    const statusEl = document.getElementById("memo-status");
    statusEl.classList.add("is-visible");
    clearTimeout(memoTimer);
    memoTimer = setTimeout(() => {
      statusEl.classList.remove("is-visible");
    }, 1500);
  });

  // ナビゲーションボタンイベント
  document.getElementById("btn-prev-lesson").addEventListener("click", () => {
    if (currentLessonIndex > 0) {
      currentLessonIndex--;
      renderLesson();
      window.scrollTo(0, 0);
    }
  });

  document.getElementById("btn-next-lesson").addEventListener("click", () => {
    if (currentLessonIndex < currentLessonList.length - 1) {
      currentLessonIndex++;
      renderLesson();
      window.scrollTo(0, 0);
    }
  });

  document.getElementById("btn-back-to-theme").addEventListener("click", () => {
    if (currentMode === "favorite") {
      renderFavoriteSubthemes();
    } else {
      renderSubthemes();
    }
    switchView("subthemes");
  });

  document.getElementById("btn-back-to-home").addEventListener("click", () => {
    renderHome();
    switchView("home");
  });

  document.getElementById("btn-subtheme-to-home").addEventListener("click", () => {
    renderHome();
    switchView("home");
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  renderHome();
});