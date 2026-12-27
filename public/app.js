(() => {
  'use strict';

  const STORAGE_KEYS = {
    FAVORITES: 'shiwei_favorites_v1',
    SHOPPING: 'shiwei_shopping_v1',
  };

  // State (recipes are loaded read-only from server GET /api/recipes)
  const state = {
    recipes: [],
    favorites: new Set(loadJSON(STORAGE_KEYS.FAVORITES, [])),
    shoppingList: loadJSON(STORAGE_KEYS.SHOPPING, []),
    searchQuery: '',
    category: '全部',
    timeFilter: 'all',
    activeRecipeId: null,
    activeServings: 2,
    checkedIngredients: new Set(),
    completedSteps: new Set(),
    timer: {
      intervalId: null,
      remainingSec: 0,
      paused: false,
      label: '',
    },
  };

  // DOM References
  const el = {
    searchInput: document.getElementById('search-input'),
    btnClearSearch: document.getElementById('btn-clear-search'),
    categoryPills: document.getElementById('category-pills'),
    timeFilter: document.getElementById('time-filter'),
    resultCount: document.getElementById('result-count'),
    favCount: document.getElementById('fav-count'),
    shoppingCount: document.getElementById('shopping-count'),
    recipeGrid: document.getElementById('recipe-grid'),
    emptyState: document.getElementById('empty-state'),
    btnResetFilters: document.getElementById('btn-reset-filters'),
    heroSpotlight: document.getElementById('hero-spotlight'),
    spotlightImg: document.getElementById('spotlight-img'),
    spotlightCat: document.getElementById('spotlight-cat'),
    spotlightTime: document.getElementById('spotlight-time'),
    spotlightTitle: document.getElementById('spotlight-title'),
    spotlightSummary: document.getElementById('spotlight-summary'),
    btnRandom: document.getElementById('btn-random-recipe'),
    // Detail modal
    recipeModal: document.getElementById('recipe-modal'),
    btnCloseDetail: document.getElementById('btn-close-detail'),
    detailImg: document.getElementById('detail-img'),
    detailCategory: document.getElementById('detail-category'),
    detailFavBtn: document.getElementById('detail-fav-btn'),
    detailTitle: document.getElementById('modal-recipe-title'),
    detailDesc: document.getElementById('detail-desc'),
    detailTime: document.getElementById('detail-time'),
    detailDifficulty: document.getElementById('detail-difficulty'),
    detailCalories: document.getElementById('detail-calories'),
    detailServings: document.getElementById('detail-servings'),
    btnServingsDec: document.getElementById('btn-servings-dec'),
    btnServingsInc: document.getElementById('btn-servings-inc'),
    btnAddToShopping: document.getElementById('btn-add-to-shopping'),
    detailIngredientsList: document.getElementById('detail-ingredients-list'),
    detailStepsList: document.getElementById('detail-steps-list'),
    detailProgressText: document.getElementById('detail-progress-text'),
    detailTipBox: document.getElementById('detail-tip-box'),
    detailTip: document.getElementById('detail-tip'),
    // Shopping drawer
    shoppingDrawer: document.getElementById('shopping-drawer'),
    btnOpenShopping: document.getElementById('btn-open-shopping'),
    btnCloseShopping: document.getElementById('btn-close-shopping'),
    shoppingList: document.getElementById('shopping-list'),
    shoppingEmpty: document.getElementById('shopping-empty'),
    btnClearChecked: document.getElementById('btn-clear-checked'),
    btnClearAllShopping: document.getElementById('btn-clear-all-shopping'),
    // Timer & Toast
    floatingTimer: document.getElementById('floating-timer'),
    floatingTimerLabel: document.getElementById('floating-timer-label'),
    floatingTimerClock: document.getElementById('floating-timer-clock'),
    btnTimerToggle: document.getElementById('btn-timer-toggle'),
    btnTimerStop: document.getElementById('btn-timer-stop'),
    toast: document.getElementById('toast'),
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function findRecipe(id) {
    return state.recipes.find((r) => r.id === id);
  }

  function formatAmount(num) {
    if (!Number.isFinite(num)) return '';
    const rounded = Math.round(num * 10) / 10;
    if (rounded === 0.5) return '½';
    if (Number.isInteger(rounded)) return String(rounded);
    return String(rounded);
  }

  let toastTimer = null;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Render Spotlight (uses first server recipe)
  function renderSpotlight() {
    const spotlight = state.recipes[0];
    if (!spotlight) return;
    el.heroSpotlight.dataset.id = spotlight.id;
    el.spotlightImg.src = spotlight.image;
    el.spotlightImg.alt = spotlight.title;
    el.spotlightCat.textContent = spotlight.category;
    el.spotlightTime.textContent = `${spotlight.time} 分钟`;
    el.spotlightTitle.textContent = spotlight.title;
    el.spotlightSummary.textContent = spotlight.desc;
  }

  // Filter & Render Grid
  function getFilteredRecipes() {
    const q = state.searchQuery.trim().toLowerCase();
    return state.recipes.filter((recipe) => {
      if (state.category === '我的收藏') {
        if (!state.favorites.has(recipe.id)) return false;
      } else if (state.category !== '全部' && recipe.category !== state.category) {
        return false;
      }

      if (state.timeFilter === '15' && recipe.time > 15) return false;
      if (state.timeFilter === '30' && recipe.time > 30) return false;
      if (state.timeFilter === '60' && recipe.time <= 30) return false;

      if (q) {
        const hay = [
          recipe.title,
          recipe.category,
          recipe.desc,
          ...recipe.ingredients.map((i) => i.name),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderGrid() {
    const list = getFilteredRecipes();
    el.resultCount.textContent = `共 ${list.length} 道菜谱`;
    el.favCount.textContent = String(state.favorites.size);

    if (list.length === 0) {
      el.recipeGrid.innerHTML = '';
      el.emptyState.hidden = false;
      return;
    }

    el.emptyState.hidden = true;
    el.recipeGrid.innerHTML = list
      .map((recipe) => {
        const isFav = state.favorites.has(recipe.id);
        return `
        <article class="recipe-card" data-id="${recipe.id}" tabindex="0" role="button" aria-label="查看${escapeHtml(recipe.title)}菜谱">
          <div class="card-media">
            <img src="${recipe.image}" alt="${escapeHtml(recipe.title)}" loading="lazy" />
            <span class="card-cat">${escapeHtml(recipe.category)}</span>
            <button
              type="button"
              class="card-fav ${isFav ? 'is-fav' : ''}"
              data-fav-id="${recipe.id}"
              aria-label="${isFav ? '取消收藏' : '收藏'}${escapeHtml(recipe.title)}"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
          </div>
          <div class="card-body">
            <h3 class="card-title">${escapeHtml(recipe.title)}</h3>
            <p class="card-desc">${escapeHtml(recipe.desc)}</p>
            <div class="card-meta">
              <div class="card-meta-group">
                <span class="meta-pill">⏱ ${recipe.time} 分钟</span>
                <span class="meta-pill">🍽 ${recipe.servings} 人份</span>
              </div>
              <span>${escapeHtml(recipe.difficulty)}</span>
            </div>
          </div>
        </article>
      `;
      })
      .join('');
  }

  // Favorites
  function toggleFavorite(id) {
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      showToast('已取消收藏');
    } else {
      state.favorites.add(id);
      showToast('已加入我的收藏');
    }
    saveJSON(STORAGE_KEYS.FAVORITES, [...state.favorites]);
    renderGrid();
    if (state.activeRecipeId === id) {
      el.detailFavBtn.classList.toggle('is-fav', state.favorites.has(id));
    }
  }

  // Detail Modal
  function openRecipeDetail(id) {
    const recipe = findRecipe(id);
    if (!recipe) return;

    state.activeRecipeId = id;
    state.activeServings = recipe.servings;
    state.checkedIngredients = new Set();
    state.completedSteps = new Set();

    el.detailImg.src = recipe.image;
    el.detailImg.alt = recipe.title;
    el.detailCategory.textContent = recipe.category;
    el.detailTitle.textContent = recipe.title;
    el.detailDesc.textContent = recipe.desc;
    el.detailTime.textContent = `${recipe.time} 分钟`;
    el.detailDifficulty.textContent = recipe.difficulty;
    el.detailCalories.textContent = recipe.calories || '约 300 kcal';
    el.detailFavBtn.classList.toggle('is-fav', state.favorites.has(id));

    if (recipe.tip) {
      el.detailTip.textContent = recipe.tip;
      el.detailTipBox.hidden = false;
    } else {
      el.detailTipBox.hidden = true;
    }

    renderDetailBody(recipe);
    el.recipeModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeRecipeDetail() {
    el.recipeModal.hidden = true;
    state.activeRecipeId = null;
    document.body.style.overflow = '';
  }

  function renderDetailBody(recipe) {
    const ratio = state.activeServings / recipe.servings;
    el.detailServings.textContent = `${state.activeServings} 人份`;

    el.detailIngredientsList.innerHTML = recipe.ingredients
      .map((item, idx) => {
        const checked = state.checkedIngredients.has(idx);
        const scaled = item.amount ? `${formatAmount(item.amount * ratio)} ${item.unit}` : item.unit;
        return `
        <li class="ingredient-item ${checked ? 'checked' : ''}" data-ing-idx="${idx}">
          <div class="ingredient-left">
            <input type="checkbox" ${checked ? 'checked' : ''} aria-label="${escapeHtml(item.name)}" />
            <span class="ingredient-name">${escapeHtml(item.name)}</span>
          </div>
          <span class="ingredient-amount">${escapeHtml(scaled)}</span>
        </li>
      `;
      })
      .join('');

    el.detailProgressText.textContent = `${state.completedSteps.size} / ${recipe.steps.length} 完成`;
    el.detailStepsList.innerHTML = recipe.steps
      .map((step, idx) => {
        const done = state.completedSteps.has(idx);
        const timerBtn =
          step.timerMinutes > 0
            ? `<button type="button" class="step-timer-btn" data-timer-min="${step.timerMinutes}" data-timer-label="${escapeHtml(recipe.title)} · 步骤${idx + 1}">⏱ 启动 ${step.timerMinutes} 分钟计时</button>`
            : '';
        return `
        <li class="step-item ${done ? 'done' : ''}" data-step-idx="${idx}">
          <span class="step-num">${done ? '✓' : idx + 1}</span>
          <div class="step-body">
            <p class="step-text">${escapeHtml(step.text)}</p>
            ${timerBtn}
          </div>
        </li>
      `;
      })
      .join('');
  }

  // Cooking Timer
  function playTimerChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.18);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.18 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.18);
        osc.stop(ctx.currentTime + i * 0.18 + 0.36);
      });
    } catch {
      // Ignore audio errors
    }
  }

  function updateTimerDisplay() {
    const mins = Math.floor(state.timer.remainingSec / 60);
    const secs = state.timer.remainingSec % 60;
    el.floatingTimerClock.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    el.floatingTimerLabel.textContent = state.timer.label;
    el.btnTimerToggle.textContent = state.timer.paused ? '继续' : '暂停';
    el.floatingTimer.classList.toggle('paused', state.timer.paused);
  }

  function startTimer(minutes, label) {
    stopTimer(true);
    state.timer.remainingSec = Math.max(1, Math.round(minutes * 60));
    state.timer.paused = false;
    state.timer.label = label;
    el.floatingTimer.hidden = false;
    updateTimerDisplay();

    state.timer.intervalId = setInterval(() => {
      if (state.timer.paused) return;
      state.timer.remainingSec -= 1;
      if (state.timer.remainingSec <= 0) {
        stopTimer(true);
        playTimerChime();
        showToast(`⏰ 计时结束：${label}`);
        return;
      }
      updateTimerDisplay();
    }, 1000);
    showToast(`已启动 ${minutes} 分钟倒计时`);
  }

  function stopTimer(silent = false) {
    if (state.timer.intervalId) {
      clearInterval(state.timer.intervalId);
      state.timer.intervalId = null;
    }
    el.floatingTimer.hidden = true;
    if (!silent) showToast('已关闭计时器');
  }

  // Shopping List
  function renderShoppingList() {
    const uncheckedCount = state.shoppingList.filter((item) => !item.checked).length;
    el.shoppingCount.textContent = String(uncheckedCount);
    el.shoppingCount.hidden = uncheckedCount === 0;

    if (state.shoppingList.length === 0) {
      el.shoppingList.innerHTML = '';
      el.shoppingEmpty.hidden = false;
      return;
    }

    el.shoppingEmpty.hidden = true;
    el.shoppingList.innerHTML = state.shoppingList
      .map(
        (item) => `
      <li class="shopping-item ${item.checked ? 'checked' : ''}" data-shop-id="${item.id}">
        <label>
          <input type="checkbox" ${item.checked ? 'checked' : ''} />
          <div>
            <span>${escapeHtml(item.text)}</span>
            ${item.source ? `<small class="shopping-item-source">来自：${escapeHtml(item.source)}</small>` : ''}
          </div>
        </label>
        <button type="button" class="shopping-remove" data-remove-shop="${item.id}" aria-label="移除该项">×</button>
      </li>
    `
      )
      .join('');
  }

  function addMissingIngredientsToShopping() {
    const recipe = findRecipe(state.activeRecipeId);
    if (!recipe) return;

    const ratio = state.activeServings / recipe.servings;
    const toAdd = recipe.ingredients.filter((_, idx) => !state.checkedIngredients.has(idx));
    if (toAdd.length === 0) {
      showToast('所有食材都已勾选，无需采购');
      return;
    }

    toAdd.forEach((item) => {
      const qty = item.amount ? `${formatAmount(item.amount * ratio)}${item.unit}` : item.unit;
      const text = `${item.name} ${qty}`.trim();
      state.shoppingList.unshift({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        text,
        source: recipe.title,
        checked: false,
      });
    });

    saveJSON(STORAGE_KEYS.SHOPPING, state.shoppingList);
    renderShoppingList();
    showToast(`已将 ${toAdd.length} 项食材加入买菜清单`);
  }

  // Load recipes from server
  async function loadRecipesFromServer() {
    try {
      const res = await fetch('/api/recipes', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      state.recipes = Array.isArray(data) ? data : [];
      renderSpotlight();
      renderGrid();
    } catch {
      el.resultCount.textContent = '加载失败';
      showToast('菜谱加载失败，请刷新重试');
    }
  }

  // Events
  el.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    el.btnClearSearch.hidden = !state.searchQuery;
    renderGrid();
  });

  el.btnClearSearch.addEventListener('click', () => {
    state.searchQuery = '';
    el.searchInput.value = '';
    el.btnClearSearch.hidden = true;
    renderGrid();
    el.searchInput.focus();
  });

  document.querySelectorAll('.quick-tag').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = btn.dataset.query || '';
      state.searchQuery = q;
      el.searchInput.value = q;
      el.btnClearSearch.hidden = false;
      renderGrid();
      document.querySelector('.catalog-section').scrollIntoView({ behavior: 'smooth' });
    });
  });

  el.categoryPills.addEventListener('click', (e) => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    state.category = pill.dataset.category;
    el.categoryPills.querySelectorAll('.pill').forEach((p) => {
      const active = p === pill;
      p.classList.toggle('active', active);
      p.setAttribute('aria-selected', String(active));
    });
    renderGrid();
  });

  el.timeFilter.addEventListener('change', (e) => {
    state.timeFilter = e.target.value;
    renderGrid();
  });

  el.btnResetFilters.addEventListener('click', () => {
    state.searchQuery = '';
    state.category = '全部';
    state.timeFilter = 'all';
    el.searchInput.value = '';
    el.btnClearSearch.hidden = true;
    el.timeFilter.value = 'all';
    el.categoryPills.querySelectorAll('.pill').forEach((p) => {
      const active = p.dataset.category === '全部';
      p.classList.toggle('active', active);
      p.setAttribute('aria-selected', String(active));
    });
    renderGrid();
  });

  el.recipeGrid.addEventListener('click', (e) => {
    const favBtn = e.target.closest('[data-fav-id]');
    if (favBtn) {
      e.stopPropagation();
      toggleFavorite(favBtn.dataset.favId);
      return;
    }
    const card = e.target.closest('.recipe-card');
    if (card) {
      openRecipeDetail(card.dataset.id);
    }
  });

  el.recipeGrid.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.recipe-card');
      if (card && !e.target.closest('button')) {
        e.preventDefault();
        openRecipeDetail(card.dataset.id);
      }
    }
  });

  el.heroSpotlight.addEventListener('click', () => {
    if (el.heroSpotlight.dataset.id) openRecipeDetail(el.heroSpotlight.dataset.id);
  });

  el.heroSpotlight.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && el.heroSpotlight.dataset.id) {
      e.preventDefault();
      openRecipeDetail(el.heroSpotlight.dataset.id);
    }
  });

  el.btnRandom.addEventListener('click', () => {
    if (state.recipes.length === 0) return;
    const picked = state.recipes[Math.floor(Math.random() * state.recipes.length)];
    if (picked) {
      openRecipeDetail(picked.id);
      showToast(`今日推荐：${picked.title}`);
    }
  });

  // Detail modal events
  el.btnCloseDetail.addEventListener('click', closeRecipeDetail);
  el.recipeModal.addEventListener('click', (e) => {
    if (e.target === el.recipeModal) closeRecipeDetail();
  });

  el.detailFavBtn.addEventListener('click', () => {
    if (state.activeRecipeId) toggleFavorite(state.activeRecipeId);
  });

  el.btnServingsDec.addEventListener('click', () => {
    const recipe = findRecipe(state.activeRecipeId);
    if (!recipe || state.activeServings <= 1) return;
    state.activeServings -= 1;
    renderDetailBody(recipe);
  });

  el.btnServingsInc.addEventListener('click', () => {
    const recipe = findRecipe(state.activeRecipeId);
    if (!recipe || state.activeServings >= 12) return;
    state.activeServings += 1;
    renderDetailBody(recipe);
  });

  el.btnAddToShopping.addEventListener('click', addMissingIngredientsToShopping);

  el.detailIngredientsList.addEventListener('click', (e) => {
    const item = e.target.closest('.ingredient-item');
    if (!item) return;
    const idx = Number(item.dataset.ingIdx);
    if (state.checkedIngredients.has(idx)) {
      state.checkedIngredients.delete(idx);
    } else {
      state.checkedIngredients.add(idx);
    }
    const recipe = findRecipe(state.activeRecipeId);
    if (recipe) renderDetailBody(recipe);
  });

  el.detailStepsList.addEventListener('click', (e) => {
    const timerBtn = e.target.closest('.step-timer-btn');
    if (timerBtn) {
      e.stopPropagation();
      startTimer(Number(timerBtn.dataset.timerMin), timerBtn.dataset.timerLabel);
      return;
    }
    const stepItem = e.target.closest('.step-item');
    if (!stepItem) return;
    const idx = Number(stepItem.dataset.stepIdx);
    if (state.completedSteps.has(idx)) {
      state.completedSteps.delete(idx);
    } else {
      state.completedSteps.add(idx);
    }
    const recipe = findRecipe(state.activeRecipeId);
    if (recipe) renderDetailBody(recipe);
  });

  // Timer controls
  el.btnTimerToggle.addEventListener('click', () => {
    state.timer.paused = !state.timer.paused;
    updateTimerDisplay();
  });

  el.btnTimerStop.addEventListener('click', () => stopTimer(false));

  // Shopping drawer events
  el.btnOpenShopping.addEventListener('click', () => {
    el.shoppingDrawer.hidden = false;
    document.body.style.overflow = 'hidden';
  });

  function closeShoppingDrawer() {
    el.shoppingDrawer.hidden = true;
    document.body.style.overflow = '';
  }

  el.btnCloseShopping.addEventListener('click', closeShoppingDrawer);
  el.shoppingDrawer.addEventListener('click', (e) => {
    if (e.target === el.shoppingDrawer) closeShoppingDrawer();
  });

  el.shoppingList.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('[data-remove-shop]');
    if (removeBtn) {
      const id = removeBtn.dataset.removeShop;
      state.shoppingList = state.shoppingList.filter((item) => item.id !== id);
      saveJSON(STORAGE_KEYS.SHOPPING, state.shoppingList);
      renderShoppingList();
      return;
    }
    const li = e.target.closest('.shopping-item');
    if (li && e.target.type === 'checkbox') {
      const id = li.dataset.shopId;
      const found = state.shoppingList.find((item) => item.id === id);
      if (found) {
        found.checked = e.target.checked;
        saveJSON(STORAGE_KEYS.SHOPPING, state.shoppingList);
        renderShoppingList();
      }
    }
  });

  el.btnClearChecked.addEventListener('click', () => {
    state.shoppingList = state.shoppingList.filter((item) => !item.checked);
    saveJSON(STORAGE_KEYS.SHOPPING, state.shoppingList);
    renderShoppingList();
    showToast('已清除已购买项目');
  });

  el.btnClearAllShopping.addEventListener('click', () => {
    if (state.shoppingList.length === 0) return;
    state.shoppingList = [];
    saveJSON(STORAGE_KEYS.SHOPPING, state.shoppingList);
    renderShoppingList();
    showToast('已清空买菜清单');
  });

  // Keyboard Escape
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!el.recipeModal.hidden) closeRecipeDetail();
    else if (!el.shoppingDrawer.hidden) closeShoppingDrawer();
  });

  // Init
  renderShoppingList();
  loadRecipesFromServer();
})();
