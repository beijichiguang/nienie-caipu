(() => {
  'use strict';

  const STORAGE_KEYS = {
    CUSTOM_RECIPES: 'shiwei_custom_recipes_v1',
    FAVORITES: 'shiwei_favorites_v1',
    SHOPPING: 'shiwei_shopping_v1',
  };

  const COVER_PRESETS = [
    { label: '红枣银耳莲子粥', src: '/images/tremella-lotus-soup.jpg' },
    { label: '番茄滑蛋', src: '/images/tomato-egg.jpg' },
    { label: '琥珀红烧肉', src: '/images/braised-pork.jpg' },
    { label: '清蒸鲈鱼', src: '/images/steamed-bass.jpg' },
    { label: '葱油拌面', src: '/images/scallion-noodles.jpg' },
    { label: '菌菇鸡汤', src: '/images/chicken-soup.jpg' },
    { label: '桂花圆子', src: '/images/osmanthus-dessert.jpg' },
  ];

  const DEFAULT_RECIPES = [
    {
      id: 'tremella-lotus-porridge',
      title: '红枣银耳莲子粥',
      category: '甜品轻食',
      time: 90,
      difficulty: '新手友好',
      servings: 3,
      calories: '180 kcal',
      image: '/images/tremella-lotus-soup.jpg',
      desc: '温润清甜的家常私房银耳莲子粥，红枣香甜、银耳出胶软糯，慢火熬出满满一锅暖心好味。',
      ingredients: [
        { name: '红枣', amount: 8, unit: '个' },
        { name: '莲子', amount: 15, unit: '颗' },
        { name: '干银耳', amount: 1, unit: '小撮' },
        { name: '枸杞', amount: 1, unit: '小把' },
        { name: '冰糖（或白糖）', amount: 25, unit: '克' },
      ],
      steps: [
        { text: '将红枣、莲子和一小撮银耳洗净备用。注意材料不要放太多，银耳煮出来分量会特别多。', timerMinutes: 0 },
        { text: '锅中加入足量清水，放入红枣、莲子和银耳，大火烧开后转小火慢煮 60 分钟。', timerMinutes: 60 },
        { text: '距离出锅提前半小时放入枸杞，继续小火慢炖 20 分钟。', timerMinutes: 20 },
        { text: '提前 10 分钟放入冰糖煮至融化出胶即可关火；如果没有冰糖，可在出锅后放白糖拌匀享用。', timerMinutes: 10 },
      ],
      tip: '红枣七八个、莲子十几个、银耳一小撮就够煮出满满一锅，切忌材料放太多；没有冰糖的话出锅再放白糖味道一样清甜。',
    },
    {
      id: 'tomato-egg',
      title: '沙瓤番茄滑炒蛋',
      category: '家常快手',
      time: 12,
      difficulty: '新手友好',
      servings: 2,
      calories: '260 kcal',
      image: '/images/tomato-egg.jpg',
      desc: '酸甜多汁的沙瓤番茄裹满蓬松嫩滑的金黄蛋花，拌米饭能多吃两碗的国民家常菜。',
      ingredients: [
        { name: '熟透沙瓤番茄', amount: 2, unit: '个' },
        { name: '土鸡蛋', amount: 4, unit: '个' },
        { name: '小葱', amount: 2, unit: '根' },
        { name: '番茄酱（增浓可选）', amount: 1, unit: '勺' },
        { name: '细砂糖', amount: 0.5, unit: '勺' },
        { name: '盐', amount: 3, unit: '克' },
        { name: '食用油', amount: 2, unit: '勺' },
      ],
      steps: [
        { text: '番茄顶部划十字，用开水烫 30 秒去皮后切滚刀块；鸡蛋加少许盐和 1 勺清水打散。', timerMinutes: 0 },
        { text: '热锅倒油，油温六成热倒入蛋液，用铲子从边缘往中间轻推，刚凝固呈蓬松大块立刻盛出。', timerMinutes: 2 },
        { text: '锅留底油，下番茄块中火翻炒出汁，加入番茄酱和少许糖翻炒 2 分钟至汤汁红亮浓稠。', timerMinutes: 2 },
        { text: '倒回嫩蛋块，加盐调味，快速翻拌让蛋块吸饱番茄汁，撒上葱花即可出锅。', timerMinutes: 1 },
      ],
      tip: '蛋液里加 1 勺温水，炒出来的鸡蛋会格外蓬松嫩滑；番茄去皮后口感更细腻、更容易出沙。',
    },
    {
      id: 'braised-pork',
      title: '秘制琥珀红烧肉',
      category: '暖心汤煲',
      time: 55,
      difficulty: '家常进阶',
      servings: 4,
      calories: '520 kcal',
      image: '/images/braised-pork.jpg',
      desc: '冰糖小火慢炒琥珀糖色，肥瘦相间的五花肉在砂锅里咕嘟慢炖，肥而不腻、入口即化。',
      ingredients: [
        { name: '带皮三层五花肉', amount: 600, unit: '克' },
        { name: '老冰糖', amount: 30, unit: '克' },
        { name: '生姜', amount: 5, unit: '片' },
        { name: '八角', amount: 2, unit: '颗' },
        { name: '桂皮', amount: 1, unit: '小段' },
        { name: '花雕酒', amount: 3, unit: '勺' },
        { name: '生抽', amount: 2, unit: '勺' },
        { name: '老抽', amount: 0.5, unit: '勺' },
      ],
      steps: [
        { text: '五花肉切 3 厘米见方大块，冷水下锅加姜片和 1 勺料酒焯水，水开撇去浮沫后捞出用温水洗净。', timerMinutes: 5 },
        { text: '干锅不放油，小火慢煸五花肉至四面微黄、逼出多余油脂，盛出备用。', timerMinutes: 6 },
        { text: '锅底留少许油，小火将冰糖炒至融化起细密琥珀色焦糖泡，倒入五花肉快速翻炒均匀上色。', timerMinutes: 3 },
        { text: '加入花雕酒、生抽、老抽、八角与桂皮炒香，倒入没过肉块的开水，转入砂锅盖盖小火慢炖 40 分钟。', timerMinutes: 40 },
        { text: '开盖转中大火收汁至汤汁浓稠挂壁，撒上葱丝点缀即可上桌。', timerMinutes: 5 },
      ],
      tip: '炖肉一定要加滚烫的开水，加冷水会让肉质骤然收紧变柴；最后收汁时不停轻晃锅身防粘底。',
    },
    {
      id: 'steamed-bass',
      title: '广式葱油清蒸鲈鱼',
      category: '家常快手',
      time: 18,
      difficulty: '新手友好',
      servings: 3,
      calories: '210 kcal',
      image: '/images/steamed-bass.jpg',
      desc: '保留海鲈鱼最本真的鲜甜，肉质雪白如蒜瓣，淋上一勺滚油激出姜葱清香。',
      ingredients: [
        { name: '新鲜海鲈鱼', amount: 1, unit: '条' },
        { name: '大葱与小葱', amount: 3, unit: '根' },
        { name: '生姜', amount: 1, unit: '块' },
        { name: '红椒丝（装饰）', amount: 1, unit: '小撮' },
        { name: '蒸鱼豉油', amount: 3, unit: '勺' },
        { name: '花雕酒', amount: 1, unit: '勺' },
        { name: '花生油', amount: 2, unit: '勺' },
      ],
      steps: [
        { text: '鲈鱼清理干净，鱼腹黑膜彻底刮净，在鱼背两面斜划两刀，抹少许料酒静置 5 分钟去腥。', timerMinutes: 5 },
        { text: '盘底垫两根葱段和姜片架空鱼身（方便蒸汽循环），将葱姜切细丝泡清水备用。', timerMinutes: 0 },
        { text: '蒸锅水完全烧开后放入鲈鱼，大火足汽蒸 8 分钟，关火后不开盖虚蒸 2 分钟。', timerMinutes: 8 },
        { text: '倒掉盘中腥味蒸鱼水、夹去垫底葱姜，鱼身码上沥干的葱姜红椒丝，淋入热花生油激香，最后沿盘边淋蒸鱼豉油。', timerMinutes: 1 },
      ],
      tip: '蒸鱼水偏腥一定要倒掉；蒸鱼豉油沿盘边淋入而不是直接浇在鱼皮上，能让鱼肉颜色保持雪白透亮。',
    },
    {
      id: 'scallion-noodles',
      title: '本帮焦香葱油拌面',
      category: '面食主食',
      time: 15,
      difficulty: '新手友好',
      servings: 2,
      calories: '430 kcal',
      image: '/images/scallion-noodles.jpg',
      desc: '小火把小葱熬至焦褐酥脆，浓郁葱油与双酱包裹弹牙细面，再配半颗溏心蛋，治愈深夜胃口。',
      ingredients: [
        { name: '新鲜细碱水面', amount: 240, unit: '克' },
        { name: '小葱（洗净擦干）', amount: 100, unit: '克' },
        { name: '生抽', amount: 3, unit: '勺' },
        { name: '老抽', amount: 1.5, unit: '勺' },
        { name: '白砂糖', amount: 1.5, unit: '勺' },
        { name: '食用油', amount: 60, unit: '毫升' },
        { name: '溏心鸡蛋', amount: 2, unit: '个' },
      ],
      steps: [
        { text: '小葱彻底擦干水分切成长段，葱白与葱绿分开；碗中提前调好生抽、老抽与白糖。', timerMinutes: 0 },
        { text: '冷锅冷油放入葱白，最小火慢熬至微黄后下葱绿，继续小火熬至葱段焦褐酥脆后捞出葱酥。', timerMinutes: 8 },
        { text: '关火待油温略降，倒入调好的酱汁，再开小火咕嘟冒泡 30 秒熬成浓香葱油酱。', timerMinutes: 1 },
        { text: '另起锅宽水煮面至断生带筋道，捞出沥水淋上 2 勺葱油拌匀，码上酥脆葱段与对半切开的溏心蛋。', timerMinutes: 4 },
      ],
      tip: '小葱一定要擦干再下锅，避免溅油；熬好的葱油可密封冷藏保存一周，随时拌面拌菜都极香。',
    },
    {
      id: 'chicken-soup',
      title: '松茸香菇老母鸡汤',
      category: '暖心汤煲',
      time: 75,
      difficulty: '功夫慢做',
      servings: 4,
      calories: '310 kcal',
      image: '/images/chicken-soup.jpg',
      desc: '金黄清澈的鸡汤交织着山珍菌菇的馥郁鲜香，无需味精，一碗下肚浑身暖意融融。',
      ingredients: [
        { name: '散养土鸡（斩块）', amount: 0.5, unit: '只' },
        { name: '干香菇', amount: 6, unit: '朵' },
        { name: '鲜松茸（或姬松茸）', amount: 120, unit: '克' },
        { name: '生姜', amount: 4, unit: '片' },
        { name: '宁夏枸杞', amount: 1, unit: '小把' },
        { name: '细盐', amount: 5, unit: '克' },
      ],
      steps: [
        { text: '干香菇提前用温水泡发，松茸用湿厨房纸轻轻擦净泥土后切片；鸡块冷水下锅焯水去血沫。', timerMinutes: 6 },
        { text: '砂锅加入足量清水，放入焯好的鸡块、姜片与泡发香菇（泡菇水沉淀后取上层清液一并倒入）。', timerMinutes: 0 },
        { text: '大火烧开后转最小火微沸慢炖 50 分钟，让鸡肉油脂与鲜味缓缓析出。', timerMinutes: 50 },
        { text: '放入松茸片继续小火炖 15 分钟，出锅前 3 分钟撒入枸杞并加盐调味即可。', timerMinutes: 15 },
      ],
      tip: '盐一定要在最后出锅前再放，过早放盐会让鸡肉纤维收紧，鲜味不易释放到汤里。',
    },
    {
      id: 'osmanthus-dessert',
      title: '桂花酒酿小圆子',
      category: '甜品轻食',
      time: 10,
      difficulty: '新手友好',
      servings: 2,
      calories: '240 kcal',
      image: '/images/osmanthus-dessert.jpg',
      desc: '软糯弹牙的糯米小圆子浮在清甜微醺的米酒汤中，缀满金黄干桂花，秋冬季最温柔的餐后甜汤。',
      ingredients: [
        { name: '糯米小圆子', amount: 150, unit: '克' },
        { name: '甜酒酿（醪糟）', amount: 4, unit: '勺' },
        { name: '黄冰糖', amount: 20, unit: '克' },
        { name: '藕粉或玉米淀粉', amount: 1, unit: '勺' },
        { name: '干桂花（或糖桂花）', amount: 1, unit: '小撮' },
      ],
      steps: [
        { text: '小奶锅倒入 450 毫升清水烧开，下糯米小圆子轻推防粘，中火煮至全部浮起且微微膨胀。', timerMinutes: 4 },
        { text: '加入黄冰糖煮至融化，淀粉加 2 勺清水搅匀，分次淋入锅中轻搅至汤汁呈微微透亮的薄芡。', timerMinutes: 2 },
        { text: '转最小火倒入甜酒酿轻拌 30 秒即可关火（切忌久煮以免酒酿发酸）。', timerMinutes: 1 },
        { text: '盛入温热的瓷碗中，撒上香气四溢的干桂花趁热享用。', timerMinutes: 0 },
      ],
      tip: '酒酿不耐高温久煮，最后关火前再下锅微热，才能保留清甜甘醇的米酒香。',
    },
  ];

  // State
  const state = {
    customRecipes: loadJSON(STORAGE_KEYS.CUSTOM_RECIPES, []),
    favorites: new Set(loadJSON(STORAGE_KEYS.FAVORITES, [])),
    shoppingList: loadJSON(STORAGE_KEYS.SHOPPING, []),
    searchQuery: '',
    category: '全部',
    timeFilter: 'all',
    activeRecipeId: null,
    activeServings: 2,
    checkedIngredients: new Set(),
    completedSteps: new Set(),
    selectedCover: COVER_PRESETS[0].src,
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
    detailCustomActions: document.getElementById('detail-custom-actions'),
    btnDeleteRecipe: document.getElementById('btn-delete-recipe'),
    // Create modal
    createModal: document.getElementById('create-modal'),
    btnOpenCreate: document.getElementById('btn-open-create'),
    btnCloseCreate: document.getElementById('btn-close-create'),
    btnCancelCreate: document.getElementById('btn-cancel-create'),
    createForm: document.getElementById('create-recipe-form'),
    coverPicker: document.getElementById('cover-picker'),
    // Shopping drawer
    shoppingDrawer: document.getElementById('shopping-drawer'),
    btnOpenShopping: document.getElementById('btn-open-shopping'),
    btnCloseShopping: document.getElementById('btn-close-shopping'),
    shoppingAddForm: document.getElementById('shopping-add-form'),
    shoppingNewItem: document.getElementById('shopping-new-item'),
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

  function getAllRecipes() {
    return [...state.customRecipes, ...DEFAULT_RECIPES];
  }

  function findRecipe(id) {
    return getAllRecipes().find((r) => r.id === id);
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

  // Render Cover Picker
  function renderCoverPicker() {
    el.coverPicker.innerHTML = COVER_PRESETS.map(
      (preset) => `
      <button
        type="button"
        class="cover-option ${preset.src === state.selectedCover ? 'selected' : ''}"
        data-src="${preset.src}"
        title="${preset.label}"
        aria-label="选择${preset.label}作为封面"
      >
        <img src="${preset.src}" alt="${preset.label}" />
      </button>
    `
    ).join('');
  }

  // Render Spotlight
  function renderSpotlight() {
    const spotlight = DEFAULT_RECIPES[1]; // 秘制琥珀红烧肉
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
    return getAllRecipes().filter((recipe) => {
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

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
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

    const isCustom = state.customRecipes.some((r) => r.id === id);
    el.detailCustomActions.hidden = !isCustom;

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

  // Parse user-entered ingredients
  function parseIngredients(rawText) {
    return rawText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const match = line.match(/^(.+?)\s+(\d+(?:\.\d+)?)\s*(.*)$/);
        if (match) {
          return {
            name: match[1].trim(),
            amount: Number(match[2]),
            unit: match[3].trim() || '份',
          };
        }
        return { name: line, amount: 0, unit: '适量' };
      });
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
    openRecipeDetail(el.heroSpotlight.dataset.id);
  });

  el.heroSpotlight.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openRecipeDetail(el.heroSpotlight.dataset.id);
    }
  });

  el.btnRandom.addEventListener('click', () => {
    const all = getAllRecipes();
    const picked = all[Math.floor(Math.random() * all.length)];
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

  el.btnDeleteRecipe.addEventListener('click', () => {
    if (!state.activeRecipeId) return;
    state.customRecipes = state.customRecipes.filter((r) => r.id !== state.activeRecipeId);
    state.favorites.delete(state.activeRecipeId);
    saveJSON(STORAGE_KEYS.CUSTOM_RECIPES, state.customRecipes);
    saveJSON(STORAGE_KEYS.FAVORITES, [...state.favorites]);
    closeRecipeDetail();
    renderGrid();
    showToast('已删除自定义菜谱');
  });

  // Timer controls
  el.btnTimerToggle.addEventListener('click', () => {
    state.timer.paused = !state.timer.paused;
    updateTimerDisplay();
  });

  el.btnTimerStop.addEventListener('click', () => stopTimer(false));

  // Create modal events
  function openCreateModal() {
    el.createModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeCreateModal() {
    el.createModal.hidden = true;
    document.body.style.overflow = '';
  }

  el.btnOpenCreate.addEventListener('click', openCreateModal);
  el.btnCloseCreate.addEventListener('click', closeCreateModal);
  el.btnCancelCreate.addEventListener('click', closeCreateModal);
  el.createModal.addEventListener('click', (e) => {
    if (e.target === el.createModal) closeCreateModal();
  });

  el.coverPicker.addEventListener('click', (e) => {
    const btn = e.target.closest('.cover-option');
    if (!btn) return;
    state.selectedCover = btn.dataset.src;
    renderCoverPicker();
  });

  el.createForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('input-title').value.trim();
    const category = document.getElementById('input-category').value;
    const desc = document.getElementById('input-desc').value.trim();
    const time = Math.max(1, Number(document.getElementById('input-time').value) || 20);
    const servings = Math.max(1, Number(document.getElementById('input-servings').value) || 2);
    const difficulty = document.getElementById('input-difficulty').value;
    const rawIng = document.getElementById('input-ingredients').value;
    const rawSteps = document.getElementById('input-steps').value;
    const tip = document.getElementById('input-tip').value.trim();

    const ingredients = parseIngredients(rawIng);
    const steps = rawSteps
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((text) => {
        const minMatch = text.match(/(\d+)\s*分钟/);
        return { text, timerMinutes: minMatch ? Number(minMatch[1]) : 0 };
      });

    if (!title || ingredients.length === 0 || steps.length === 0) {
      showToast('请完整填写菜谱名称、食材和步骤');
      return;
    }

    const newRecipe = {
      id: `custom-${Date.now()}`,
      title,
      category,
      time,
      difficulty,
      servings,
      calories: '家常自制',
      image: state.selectedCover,
      desc,
      ingredients,
      steps,
      tip,
    };

    state.customRecipes.unshift(newRecipe);
    saveJSON(STORAGE_KEYS.CUSTOM_RECIPES, state.customRecipes);
    el.createForm.reset();
    closeCreateModal();
    renderGrid();
    showToast(`已保存新菜谱「${title}」`);
  });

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

  el.shoppingAddForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = el.shoppingNewItem.value.trim();
    if (!text) return;
    state.shoppingList.unshift({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text,
      source: '',
      checked: false,
    });
    saveJSON(STORAGE_KEYS.SHOPPING, state.shoppingList);
    el.shoppingNewItem.value = '';
    renderShoppingList();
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
    else if (!el.createModal.hidden) closeCreateModal();
    else if (!el.shoppingDrawer.hidden) closeShoppingDrawer();
  });

  // Init
  renderSpotlight();
  renderCoverPicker();
  renderGrid();
  renderShoppingList();
})();
