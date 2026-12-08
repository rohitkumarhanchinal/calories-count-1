const FOODS = [
  {name:'Rolled oats, cooked (1 cup)',kcal:166,p:6,c:28,f:4,icon:'🥣'},
  {name:'Greek yogurt, plain (170 g)',kcal:100,p:18,c:6,f:0,icon:'🥛'},
  {name:'Egg, large',kcal:72,p:6,c:.4,f:5,icon:'🍳'},
  {name:'Avocado toast (1 slice)',kcal:320,p:14,c:28,f:18,icon:'🥑'},
  {name:'Chicken breast, cooked (100 g)',kcal:165,p:31,c:0,f:4,icon:'🍗'},
  {name:'Quinoa, cooked (1 cup)',kcal:222,p:8,c:39,f:4,icon:'🥗'},
  {name:'Salmon, cooked (100 g)',kcal:206,p:22,c:0,f:12,icon:'🐟'},
  {name:'Chickpea curry (1 bowl)',kcal:340,p:13,c:48,f:10,icon:'🍛'},
  {name:'Apple, medium',kcal:95,p:.5,c:25,f:.3,icon:'🍎'},
  {name:'Banana, medium',kcal:105,p:1.3,c:27,f:.4,icon:'🍌'},
  {name:'Blueberries (1 cup)',kcal:84,p:1,c:21,f:.5,icon:'🫐'},
  {name:'Almonds (28 g)',kcal:164,p:6,c:6,f:14,icon:'🌰'},
  {name:'Dark chocolate (30 g)',kcal:170,p:3,c:11,f:14,icon:'🍫'},
  {name:'Cola (330 ml)',kcal:139,p:0,c:35,f:0,icon:'🥤'},
  {name:'Potato crisps (45 g)',kcal:240,p:3,c:23,f:15,icon:'🥔'},
  {name:'Protein shake (330 ml)',kcal:150,p:30,c:4,f:2,icon:'🥤'},
  {name:'White rice, cooked (1 cup)',kcal:205,p:4,c:45,f:.4,icon:'🍚'},
  {name:'Brown rice, cooked (1 cup)',kcal:216,p:5,c:45,f:1.8,icon:'🍚'},
  {name:'Whole-wheat bread (1 slice)',kcal:100,p:4,c:17,f:1.5,icon:'🍞'},
  {name:'White bread (1 slice)',kcal:67,p:3,c:14,f:1,icon:'🍞'},
  {name:'Pasta, cooked (1 cup)',kcal:221,p:8,c:43,f:1.3,icon:'🍝'},
  {name:'Potato, baked (medium)',kcal:161,p:4,c:37,f:.2,icon:'🥔'},
  {name:'Sweet potato, baked (medium)',kcal:103,p:2,c:24,f:.2,icon:'🍠'},
  {name:'Lentil soup (1 bowl)',kcal:230,p:15,c:36,f:2,icon:'🥣'},
  {name:'Dal, cooked (1 cup)',kcal:230,p:18,c:40,f:1,icon:'🍲'},
  {name:'Tofu, firm (100 g)',kcal:144,p:17,c:3,f:9,icon:'◻️'},
  {name:'Paneer (100 g)',kcal:265,p:18,c:2,f:20,icon:'🧀'},
  {name:'Cheddar cheese (28 g)',kcal:113,p:7,c:.4,f:9,icon:'🧀'},
  {name:'Milk, 2% (1 cup)',kcal:122,p:8,c:12,f:5,icon:'🥛'},
  {name:'Whole milk (1 cup)',kcal:149,p:8,c:12,f:8,icon:'🥛'},
  {name:'Cottage cheese (1/2 cup)',kcal:110,p:13,c:5,f:5,icon:'🧀'},
  {name:'Peanut butter (2 tbsp)',kcal:188,p:8,c:7,f:16,icon:'🥜'},
  {name:'Walnuts (28 g)',kcal:185,p:4,c:4,f:18,icon:'🌰'},
  {name:'Orange, medium',kcal:62,p:1,c:15,f:.2,icon:'🍊'},
  {name:'Mango (1 cup)',kcal:99,p:1.4,c:25,f:.6,icon:'🥭'},
  {name:'Grapes (1 cup)',kcal:104,p:1,c:27,f:.2,icon:'🍇'},
  {name:'Strawberries (1 cup)',kcal:49,p:1,c:12,f:.5,icon:'🍓'},
  {name:'Carrots (1 cup)',kcal:52,p:1.2,c:12,f:.3,icon:'🥕'},
  {name:'Broccoli, cooked (1 cup)',kcal:55,p:3.7,c:11,f:.6,icon:'🥦'},
  {name:'Spinach, cooked (1 cup)',kcal:41,p:5,c:7,f:.5,icon:'🥬'},
  {name:'Tomato, medium',kcal:22,p:1,c:5,f:.2,icon:'🍅'},
  {name:'Mixed salad vegetables (2 cups)',kcal:40,p:2,c:8,f:.5,icon:'🥗'},
  {name:'Tuna, canned in water (100 g)',kcal:116,p:26,c:0,f:1,icon:'🐟'},
  {name:'Turkey breast (100 g)',kcal:135,p:30,c:0,f:1,icon:'🍗'},
  {name:'Lean beef, cooked (100 g)',kcal:217,p:26,c:0,f:12,icon:'🥩'},
  {name:'Pork loin, cooked (100 g)',kcal:196,p:27,c:0,f:9,icon:'🥩'},
  {name:'Shrimp, cooked (100 g)',kcal:99,p:24,c:.2,f:.3,icon:'🍤'},
  {name:'Black beans (1 cup)',kcal:227,p:15,c:41,f:.9,icon:'🫘'},
  {name:'Hummus (2 tbsp)',kcal:70,p:2,c:5,f:5,icon:'🧆'},
  {name:'Whole-wheat tortilla',kcal:140,p:5,c:24,f:3.5,icon:'🌯'},
  {name:'Cheese pizza (1 slice)',kcal:285,p:12,c:36,f:10,icon:'🍕'},
  {name:'Burger (1 sandwich)',kcal:354,p:20,c:32,f:17,icon:'🍔'},
  {name:'French fries (medium)',kcal:365,p:4,c:48,f:17,icon:'🍟'},
  {name:'Chicken biryani (1 cup)',kcal:290,p:15,c:38,f:8,icon:'🍛'},
  {name:'Idli (2 pieces)',kcal:130,p:4,c:28,f:.5,icon:'🍘'},
  {name:'Dosa, plain (1 medium)',kcal:168,p:4,c:29,f:4,icon:'🥞'},
  {name:'Chapati / roti (1 medium)',kcal:120,p:3,c:20,f:3,icon:'🫓'},
  {name:'Samosa (1 piece)',kcal:262,p:5,c:31,f:13,icon:'🥟'},
  {name:'Poha (1 cup)',kcal:250,p:5,c:45,f:6,icon:'🍲'},
  {name:'Upma (1 cup)',kcal:220,p:6,c:36,f:6,icon:'🍲'},
  {name:'Coffee with milk (1 cup)',kcal:40,p:2,c:8,f:2,icon:'☕'},
  {name:'Orange juice (1 cup)',kcal:112,p:2,c:26,f:.5,icon:'🧃'},
  {name:'Tea with milk and sugar (1 cup)',kcal:60,p:1,c:10,f:2,icon:'☕'},
  {name:'Ice cream (1/2 cup)',kcal:137,p:2,c:16,f:7,icon:'🍨'},
  {name:'Organic Rolled Oats',brand:'Nature Harvest',portion:'1 cup cooked (234g)',kcal:166,p:6,c:28,f:3.6,icon:'🥣'},
  {name:'Plain Greek Yogurt (0%)',brand:'Alpine Dairy',portion:'1 container (170g)',kcal:100,p:18,c:6,f:0,icon:'🥛'},
  {name:'Avocado & Poached Egg Toast',brand:'Fresh Kitchen',portion:'1 slice (185g)',kcal:320,p:14,c:28,f:18,icon:'🥑'},
  {name:'Grilled Chicken Quinoa Bowl',brand:'NutriPrep',portion:'1 bowl (350g)',kcal:440,p:38,c:42,f:12,icon:'🥗'}
];

const MICROS = {
  'Organic Rolled Oats':{B1:'0.2 mg',B2:'0.04 mg',B3:'0.9 mg',B6:'0.04 mg',Folate:'14 µg',Iron:'2.1 mg',Magnesium:'61 mg',Phosphorus:'180 mg',Zinc:'1.5 mg',Fiber:'4 g'},
  'Plain Greek Yogurt (0%)':{B2:'0.3 mg',B12:'0.8 µg',Calcium:'187 mg',Phosphorus:'230 mg',Potassium:'240 mg',Protein:'18 g'},
  'Avocado & Poached Egg Toast':{A:'120 µg',B2:'0.3 mg',B12:'0.6 µg',C:'8 mg',E:'2.5 mg',K:'28 µg',Folate:'95 µg',Iron:'2.2 mg',Potassium:'390 mg',Fiber:'7 g'},
  'Grilled Chicken Quinoa Bowl':{A:'90 µg',B3:'12 mg',B6:'0.8 mg',B12:'0.5 µg',C:'18 mg',Folate:'75 µg',Iron:'2.6 mg',Magnesium:'95 mg',Potassium:'620 mg',Zinc:'2.4 mg'},
  'Egg, large':{A:'80 µg',D:'1.1 µg',E:'0.5 mg',B2:'0.2 mg',B12:'0.5 µg',Folate:'24 µg',Iron:'0.9 mg',Selenium:'15 µg'},
  'Banana, medium':{B6:'0.4 mg',C:'10 mg',Potassium:'422 mg',Magnesium:'32 mg',Fiber:'3.1 g'},
  'Salmon, cooked (100 g)':{D:'13 µg',B3:'8 mg',B6:'0.6 mg',B12:'3.2 µg',Selenium:'36 µg',Potassium:'490 mg'},
  'Broccoli, cooked (1 cup)':{A:'120 µg',C:'102 mg',K:'220 µg',Folate:'168 µg',Calcium:'62 mg',Potassium:'457 mg',Fiber:'5 g'},
  'Orange, medium':{A:'14 µg',C:'70 mg',Folate:'40 µg',Potassium:'237 mg',Fiber:'3.1 g'},
  'Spinach, cooked (1 cup)':{A:'943 µg',C:'18 mg',E:'3.7 mg',K:'889 µg',Folate:'263 µg',Iron:'6.4 mg',Magnesium:'157 mg',Potassium:'839 mg'},
  'Chicken breast, cooked (100 g)':{B3:'13.7 mg',B6:'0.6 mg',B12:'0.3 µg',Phosphorus:'228 mg',Selenium:'27 µg',Potassium:'256 mg'},
  'Mango (1 cup)':{A:'89 µg',C:'60 mg',E:'1.5 mg',Folate:'71 µg',Potassium:'277 mg',Fiber:'2.6 g'}
};

const VITAMIN_NAMES=['A','C','D','E','K','B1','B2','B3','B6','Folate','B12'];

const ACTIVITIES = {
  walking:{label:'Brisk walking',met:4.3,icon:'🚶'},
  running:{label:'Running',met:8.3,icon:'🏃'},
  cycling:{label:'Cycling',met:6.8,icon:'🚴'},
  hiking:{label:'Hiking',met:6,icon:'🥾'},
  swimming:{label:'Swimming',met:6,icon:'🏊'},
  dance:{label:'Dancing',met:5,icon:'💃'},
  golf:{label:'Golf (walking)',met:4.8,icon:'⛳'},
  tennis:{label:'Tennis',met:7.3,icon:'🎾'},
  football:{label:'Football / soccer',met:7,icon:'⚽'},
  basketball:{label:'Basketball',met:6.5,icon:'🏀'},
  badminton:{label:'Badminton',met:5.5,icon:'🏸'},
  rowing:{label:'Rowing',met:7,icon:'🚣'},
  kayaking:{label:'Kayaking',met:5,icon:'🛶'},
  skating:{label:'Skating',met:7,icon:'⛸️'},
  'jump-rope':{label:'Jump rope',met:10,icon:'🪢'},
  stairs:{label:'Stair climbing',met:8,icon:'🪜'},
  'yard-work':{label:'Gardening / yard work',met:4,icon:'🌱'}
};

const STORE_KEY = 'nutriscan-demo-v1';
let state = loadState();
let selectedFood = String(FOODS.findIndex(food => food.name === 'Organic Rolled Oats'));
let selectedActivity = 'walking';
let activeFoodCategory = 'All Foods';
let activeActivityCategory = 'All Activities';
let barcodeStream = null;
const $ = id => document.getElementById(id);

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORE_KEY));
    if (!stored || typeof stored !== 'object') return {profile:null,days:{}};
    const profile = stored.profile && typeof stored.profile === 'object'
      ? stored.profile
      : null;
    const validProfile = profile &&
      typeof profile.name === 'string' && profile.name.trim() &&
      Number.isFinite(+profile.age) && +profile.age >= 16 && +profile.age <= 100 &&
      (profile.sex === 'male' || profile.sex === 'female') &&
      Number.isFinite(+profile.weight) && +profile.weight >= 30 && +profile.weight <= 300 &&
      Number.isFinite(+profile.height) && +profile.height >= 120 && +profile.height <= 230
      ? profile
      : null;
    return {
      profile:validProfile,
      days:stored.days && typeof stored.days === 'object' ? stored.days : {}
    };
  }
  catch { return {profile:null,days:{}}; }
}

function save() {
  try {
    localStorage.setItem(STORE_KEY,JSON.stringify(state));
  } catch {
    // The app can continue for the current session if browser storage is unavailable.
  }
}

function dayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function today() {
  const key = dayKey();
  if (!state.days || typeof state.days !== 'object') state.days = {};
  state.days[key] ??= {foods:[],activities:[]};
  if (!Array.isArray(state.days[key].foods)) state.days[key].foods = [];
  if (!Array.isArray(state.days[key].activities)) state.days[key].activities = [];
  return state.days[key];
}

function estimateTarget(profile) {
  if (!profile) return 0;
  const bmr =
    10 * Number(profile.weight) +
    6.25 * Number(profile.height) -
    5 * Number(profile.age) +
    (profile.sex === 'male' ? 5 : -161);
  const target = Math.round(bmr * 1.2 / 10) * 10;
  return Number.isFinite(target) ? target : 0;
}

function safe(text) {
  const element = document.createElement('span');
  element.textContent = text;
  return element.innerHTML;
}

function showDashboard() {
  $('signup-view').hidden = true;
  $('dashboard-view').hidden = false;
  $('profile-button').hidden = false;
  render();
}

function showSignup() {
  $('dashboard-view').hidden = true;
  $('signup-view').hidden = false;
  $('profile-button').hidden = true;

  const form = $('profile-form');
  if (state.profile) {
    for (const [key,value] of Object.entries(state.profile)) {
      if (form.elements[key]) form.elements[key].value = value;
    }
  }
}

function foodCategory(food) {
  const name = food.name.toLowerCase();
  if (/oat|yogurt|egg|toast|bread|idli|dosa|poha|upma|coffee|tea/.test(name)) return 'Breakfast';
  if (/apple|banana|blueberr|orange|mango|grape|strawberr|carrot|broccoli|spinach|tomato|salad|avocado/.test(name)) return 'Produce';
  if (/almond|walnut|chocolate|cola|crisps|protein shake|juice|ice cream|hummus/.test(name)) return 'Snacks & Drinks';
  return 'Meals & Bowls';
}

function renderFoodCards() {
  const featured = ['Organic Rolled Oats','Plain Greek Yogurt (0%)','Avocado & Poached Egg Toast','Grilled Chicken Quinoa Bowl'];
  const term = $('food-search').value.trim().toLowerCase();
  const ordered = [...FOODS].sort((a,b) => {
    const ai = featured.indexOf(a.name);
    const bi = featured.indexOf(b.name);
    return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi);
  });

  const matches = ordered.filter(food => {
    const inCategory = activeFoodCategory === 'All Foods' || foodCategory(food) === activeFoodCategory;
    const inSearch = !term || `${food.name} ${food.brand || ''} ${food.portion || ''}`.toLowerCase().includes(term);
    return inCategory && inSearch;
  });

  const items = matches.map(food => ({food,id:String(FOODS.indexOf(food))}));
  items.push({
    food:{name:'Add your own food',brand:'Enter its nutrition details',portion:'Custom entry',kcal:null,p:null,c:null,f:null,icon:'＋'},
    id:'custom'
  });

  $('food-result-count').textContent = `${matches.length} foods`;
  $('food-cards').innerHTML = items.map(({food,id}) => `
    <button type="button" class="choice-card ${id === selectedFood ? 'selected' : ''}" data-food="${id}" aria-pressed="${id === selectedFood}">
      <span class="food-thumb">${food.icon}</span>
      <span class="choice-main">
        <strong class="choice-title">${safe(food.name)}</strong>
        <span class="choice-sub">${safe(food.brand || 'Nutrition sample')} • ${safe(food.portion || 'per serving')}</span>
        ${id === 'custom' ? '' : `<span class="choice-macros">${food.p ?? '—'}g P • <span class="carb">${food.c ?? '—'}g C</span> • <span class="fat">${food.f ?? '—'}g F</span></span>`}
      </span>
      <span>
        ${id === 'custom' ? '<span class="food-grade">CUSTOM</span>' : ''}
        <strong class="food-kcal">${food.kcal ?? 'Add'} <small>${food.kcal == null ? 'food' : 'kcal'}</small></strong>
      </span>
    </button>
  `).join('') || '<div class="empty-search">No matching foods. Try another search or add a custom food.</div>';
}

function setFoodCategory(category) {
  activeFoodCategory = category;
  document.querySelectorAll('[data-food-category]').forEach(button =>
    button.classList.toggle('active',button.dataset.foodCategory === category)
  );
  renderFoodCards();
}

function setActivityCategory(category) {
  activeActivityCategory = category;
  document.querySelectorAll('[data-activity-category]').forEach(button =>
    button.classList.toggle('active',button.dataset.activityCategory === category)
  );
  renderActivityCards();
}

function renderNutrition() {
  const box = $('nutrition-detail');

  if (selectedFood === 'custom') {
    box.hidden = true;
    return;
  }

  const food = FOODS[Number(selectedFood)];
  if (!food) {
    box.hidden = true;
    return;
  }

  box.hidden = false;
  const data = MICROS[food.name] || {};
  const minerals = ['Fiber','Calcium','Iron','Magnesium','Phosphorus','Potassium','Zinc','Selenium'];
  const nutrients = [
    ['Calories',`${food.kcal} kcal`],
    ...(food.p != null ? [['Protein',`${food.p} g`]] : []),
    ...(food.c != null ? [['Carbohydrates',`${food.c} g`]] : []),
    ...(food.f != null ? [['Fat',`${food.f} g`]] : []),
    ...VITAMIN_NAMES.filter(name => data[name]).map(name => [`Vitamin ${name}`,data[name]]),
    ...minerals.filter(name => data[name]).map(name => [name,data[name]])
  ];

  box.innerHTML = `
    <h3>${safe(food.name)} · Nutrition per serving</h3>
    <div class="nutrition-grid">
      ${nutrients.map(([name,value]) => `
        <div class="nutrient-chip">${safe(name)} <b>${safe(value)}</b></div>
      `).join('')}
    </div>
    <p class="micro-note">Values are per serving as shown and may vary by product or preparation.</p>
  `;
}

function estimateActivity(activity,minutes) {
  return Math.round(activity.met * 3.5 * Number(state.profile?.weight || 65) / 200 * minutes);
}

function activityCategory(id) {
  if (['walking','running','cycling','swimming','dance','jump-rope','stairs'].includes(id)) return 'Cardio';
  if (['tennis','football','basketball','badminton','golf'].includes(id)) return 'Sports';
  return 'Outdoor';
}

function renderActivityCards() {
  const minutes = Number($('activity-minutes').value) || 30;
  const term = $('activity-search').value.trim().toLowerCase();
  const choices = Object.entries(ACTIVITIES).map(([id,activity]) => ({id,...activity}));
  choices.push({id:'custom',label:'Other activity',icon:'＋',custom:true});

  const matches = choices.filter(activity => {
    const inCategory = activeActivityCategory === 'All Activities' ||
      activity.id === 'custom' ||
      activityCategory(activity.id) === activeActivityCategory;
    return inCategory && (!term || activity.label.toLowerCase().includes(term));
  });

  $('activity-cards').innerHTML = matches.map(activity => `
    <button type="button" class="choice-card activity-choice ${activity.id === selectedActivity ? 'selected' : ''}"
      data-activity="${activity.id}" aria-pressed="${activity.id === selectedActivity}">
      <span class="activity-thumb">${activity.icon}</span>
      <span class="choice-main">
        <strong class="choice-title">${safe(activity.label)}</strong>
        <span class="choice-sub">${activity.custom ? 'Enter your calorie estimate' : `Estimated calories · ${minutes} min`}</span>
      </span>
      <strong class="activity-kcal">${activity.custom ? 'Custom' : estimateActivity(activity,minutes)}
        <small>${activity.custom ? 'entry' : 'kcal approx.'}</small>
      </strong>
    </button>
  `).join('') || '<div class="empty-search">No matching activities found.</div>';
}

function render() {
  if (!state.profile) return;

  const profile = state.profile;
  const log = today();
  const target = estimateTarget(profile);
  const eaten = log.foods.reduce((sum,item) => sum + item.kcal,0);
  const burned = log.activities.reduce((sum,item) => sum + item.kcal,0);
  const macros = log.foods.reduce((sum,item) => ({
    p:sum.p + (item.p || 0),
    c:sum.c + (item.c || 0),
    f:sum.f + (item.f || 0)
  }),{p:0,c:0,f:0});

  $('user-name').textContent = profile.name.split(' ')[0];
  $('today-label').textContent = new Intl.DateTimeFormat(undefined,{
    weekday:'long',month:'long',day:'numeric'
  }).format(new Date()).toUpperCase();

  $('target-calories').textContent = `${target.toLocaleString()} kcal`;
  $('eaten-calories').textContent = `${Math.round(eaten).toLocaleString()} kcal`;
  $('burned-calories').textContent = `${Math.round(burned).toLocaleString()} kcal`;
  $('remaining-calories').textContent = Math.max(0,Math.round(target+burned-eaten)).toLocaleString();

  $('protein-total').textContent = `${Math.round(macros.p)} g`;
  $('carb-total').textContent = `${Math.round(macros.c)} g`;
  $('fat-total').textContent = `${Math.round(macros.f)} g`;

  const percent = target > 0
    ? Math.min(100,Math.round(eaten/target*100))
    : 0;
  $('progress-percent').textContent = `${percent}%`;
  $('meter-fill').style.width = `${percent}%`;
  $('calorie-ring').style.background =
    `conic-gradient(#b5edda ${percent*3.6}deg,#ffffff48 ${percent*3.6}deg)`;

  $('food-count').textContent = `${log.foods.length} ${log.foods.length===1?'item':'items'}`;
  $('food-log').innerHTML = log.foods.map((item,index) => `
    <div class="log-row">
      <span class="log-emoji">${item.icon}</span>
      <span class="log-copy">
        <strong>${safe(item.name)}</strong>
        <small>${item.servings} ${item.servings===1?'serving':'servings'} · ${item.time}</small>
      </span>
      <span class="log-calories">${Math.round(item.kcal)} kcal</span>
      <button class="remove-entry" data-type="food" data-index="${index}" aria-label="Remove ${safe(item.name)}">×</button>
    </div>
  `).join('');
  $('food-empty').hidden = log.foods.length > 0;

  $('activity-log').innerHTML = log.activities.map((item,index) => `
    <div class="log-row">
      <span class="log-emoji">${item.icon}</span>
      <span class="log-copy">
        <strong>${safe(item.name)}</strong>
        <small>${item.minutes} minutes · ${item.time}</small>
      </span>
      <span class="log-calories">−${Math.round(item.kcal)} kcal</span>
      <button class="remove-entry" data-type="activity" data-index="${index}" aria-label="Remove ${safe(item.name)}">×</button>
    </div>
  `).join('');
  $('activity-empty').hidden = log.activities.length > 0;

  renderFoodCards();
  renderNutrition();
  renderActivityCards();
}

$('food-select').innerHTML =
  '<option value="" disabled>Select a food</option>' +
  FOODS.map((food,index) => `<option value="${index}">${food.name}</option>`).join('') +
  '<option value="custom">Custom food</option>';
$('food-select').value = selectedFood;

$('profile-form').addEventListener('submit',event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const profile = {
    name:String(form.get('name') || '').trim(),
    age:+form.get('age'),
    sex:form.get('sex'),
    weight:+form.get('weight'),
    height:+form.get('height')
  };
  if (!profile.name ||
      !Number.isFinite(profile.age) || profile.age < 16 || profile.age > 100 ||
      (profile.sex !== 'male' && profile.sex !== 'female') ||
      !Number.isFinite(profile.weight) || profile.weight < 30 || profile.weight > 300 ||
      !Number.isFinite(profile.height) || profile.height < 120 || profile.height > 230) {
    return;
  }
  state.profile = profile;
  save();
  showDashboard();
});

$('food-search').addEventListener('input',renderFoodCards);
$('activity-search').addEventListener('input',renderActivityCards);

$('food-categories').addEventListener('click',event => {
  const button = event.target.closest('[data-food-category]');
  if (button) setFoodCategory(button.dataset.foodCategory);
});

$('activity-categories').addEventListener('click',event => {
  const button = event.target.closest('[data-activity-category]');
  if (button) setActivityCategory(button.dataset.activityCategory);
});

$('food-cards').addEventListener('click',event => {
  const card = event.target.closest('[data-food]');
  if (!card) return;
  selectedFood = card.dataset.food;
  $('food-select').value = selectedFood;
  $('custom-food-fields').hidden = selectedFood !== 'custom';
  renderFoodCards();
  renderNutrition();
});

$('food-select').addEventListener('change',event => {
  selectedFood = event.target.value;
  $('custom-food-fields').hidden = selectedFood !== 'custom';
  renderFoodCards();
  renderNutrition();
});

$('food-form').addEventListener('submit',event => {
  event.preventDefault();

  const value = selectedFood;
  const servings = +$('food-servings').value;
  const food = value === 'custom'
    ? {
        name:$('custom-food-name').value.trim(),
        kcal:+$('custom-food-kcal').value,
        p:+$('custom-food-protein').value || 0,
        c:+$('custom-food-carbs').value || 0,
        f:+$('custom-food-fat').value || 0,
        icon:'🍽️'
      }
    : FOODS[+value];

  if (!food || !food.name ||
      !Number.isFinite(food.kcal) || food.kcal < 0 ||
      !Number.isFinite(servings) || servings < 0.25 || servings > 20) return;
  if (value === 'custom') {
    const customMacros = [food.p,food.c,food.f];
    if (!$('custom-food-kcal').value ||
        !$('custom-food-name').value.trim() ||
        customMacros.some(item => !Number.isFinite(item) || item < 0)) return;
  }

  today().foods.unshift({
    name:food.name,
    icon:food.icon,
    servings,
    kcal:food.kcal*servings,
    p:(food.p || 0)*servings,
    c:(food.c || 0)*servings,
    f:(food.f || 0)*servings,
    time:new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})
  });

  save();
  render();
});

$('activity-cards').addEventListener('click',event => {
  const card = event.target.closest('[data-activity]');
  if (!card) return;
  selectedActivity = card.dataset.activity;
  $('activity-select').value = selectedActivity;
  $('custom-activity-fields').hidden = selectedActivity !== 'custom';
  renderActivityCards();
});

$('activity-select').addEventListener('change',event => {
  selectedActivity = event.target.value;
  $('custom-activity-fields').hidden = selectedActivity !== 'custom';
  renderActivityCards();
});

$('activity-minutes').addEventListener('input',renderActivityCards);

$('activity-form').addEventListener('submit',event => {
  event.preventDefault();

  const key = selectedActivity;
  const minutes = +$('activity-minutes').value;
  if (!Number.isFinite(minutes) || minutes < 1 || minutes > 600) return;

  let activity = ACTIVITIES[key];
  let kcal;

  if (key === 'custom') {
    const name = $('custom-activity-name').value.trim();
    kcal = +$('custom-activity-kcal').value;
    if (!name || !Number.isFinite(kcal) || kcal <= 0 || kcal > 5000) return;
    activity = {label:name,icon:'🏅'};
  } else if (activity) {
    kcal = estimateActivity(activity,minutes);
  } else {
    return;
  }

  today().activities.unshift({
    name:activity.label,
    icon:activity.icon,
    minutes,
    kcal,
    time:new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})
  });

  save();
  render();
});

document.addEventListener('click',event => {
  const button = event.target.closest('.remove-entry');
  if (!button) return;
  const entries = button.dataset.type === 'food' ? today().foods : today().activities;
  entries.splice(+button.dataset.index,1);
  save();
  render();
});

$('edit-profile').addEventListener('click',showSignup);
$('profile-button').addEventListener('click',showSignup);

async function lookupBarcode() {
  const code = $('barcode-input').value.replace(/\D/g,'');
  if (!code) {
    $('barcode-status').textContent = 'Enter a barcode number first.';
    return;
  }

  $('barcode-status').textContent = 'Looking up the product…';

  try {
    const url = `https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json?fields=product_name,brands,quantity,nutriments`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Lookup unavailable');

    const result = await response.json();
    if (result.status !== 1 || !result.product) {
      $('barcode-status').textContent = 'No product was found for that barcode. Search by food name instead.';
      return;
    }

    const product = result.product;
    const nutrients = product.nutriments || {};
    const rawKcal = nutrients['energy-kcal_100g'] ??
      nutrients['energy-kcal_value'] ??
      Number(nutrients['energy-kj_100g']) / 4.184;
    const numeric = value =>
      value == null || !Number.isFinite(Number(value)) ? null : Number(value);

    const item = {
      name:product.product_name || `Product ${code}`,
      brand:product.brands || 'Open Food Facts',
      portion:'per 100 g',
      kcal:numeric(rawKcal) ?? 0,
      p:numeric(nutrients.proteins_100g),
      c:numeric(nutrients.carbohydrates_100g),
      f:numeric(nutrients.fat_100g),
      icon:'📦',
      barcode:code
    };

    const micro = {};
    const fields = {
      A:['vitamin-a_100g','µg'], C:['vitamin-c_100g','mg'],
      D:['vitamin-d_100g','µg'], E:['vitamin-e_100g','mg'],
      K:['vitamin-k_100g','µg'], B1:['vitamin-b1_100g','mg'],
      B2:['vitamin-b2_100g','mg'], B3:['vitamin-b3_100g','mg'],
      B6:['vitamin-b6_100g','mg'], B12:['vitamin-b12_100g','µg'],
      Folate:['folates_100g','µg'], Fiber:['fiber_100g','g'],
      Calcium:['calcium_100g','mg'], Iron:['iron_100g','mg'],
      Magnesium:['magnesium_100g','mg'], Potassium:['potassium_100g','mg'],
      Zinc:['zinc_100g','mg'], Selenium:['selenium_100g','µg']
    };

    for (const [label,[field,unit]] of Object.entries(fields)) {
      const value = numeric(nutrients[field]);
      if (value !== null) {
        const unitField = `${field.replace('_100g','')}_unit`;
        micro[label] = `${value} ${nutrients[unitField] || unit}`;
      }
    }

    const oldIndex = FOODS.findIndex(food => food.barcode === code);
    if (oldIndex >= 0) FOODS.splice(oldIndex,1);
    FOODS.unshift(item);
    MICROS[item.name] = micro;

    selectedFood = '0';
    $('food-select').innerHTML =
      '<option value="0">Scanned product</option>' +
      FOODS.map((food,index) => `<option value="${index}">${food.name}</option>`).join('') +
      '<option value="custom">Custom food</option>';
    $('food-select').value = '0';
    $('barcode-status').textContent = `Found ${item.name}. It is selected in the food list.`;

    renderFoodCards();
    renderNutrition();
    stopBarcodeCamera();
  } catch {
    $('barcode-status').textContent = 'Barcode lookup needs an internet connection. Search the offline food list instead.';
  }
}

function stopBarcodeCamera() {
  if (barcodeStream) barcodeStream.getTracks().forEach(track => track.stop());
  barcodeStream = null;
  $('barcode-video').srcObject = null;
  $('barcode-video').hidden = true;
}

async function startBarcodeCamera() {
  if (!('BarcodeDetector' in window) || !navigator.mediaDevices?.getUserMedia) {
    $('barcode-status').textContent = 'Camera scanning is not supported here. Enter the barcode number above instead.';
    return;
  }

  try {
    const detector = new BarcodeDetector({
      formats:['ean_13','ean_8','upc_a','upc_e','code_128']
    });
    barcodeStream = await navigator.mediaDevices.getUserMedia({
      video:{facingMode:{ideal:'environment'}}
    });

    const video = $('barcode-video');
    video.srcObject = barcodeStream;
    video.hidden = false;
    await video.play();
    $('barcode-status').textContent = 'Hold the barcode inside the camera view.';

    const scan = async () => {
      if (!barcodeStream) return;
      try {
        const codes = await detector.detect(video);
        if (codes.length) {
          $('barcode-input').value = codes[0].rawValue;
          $('barcode-status').textContent = 'Barcode scanned. Looking it up…';
          stopBarcodeCamera();
          lookupBarcode();
          return;
        }
      } catch {}
      requestAnimationFrame(scan);
    };

    scan();
  } catch {
    $('barcode-status').textContent = 'Camera access is unavailable. Enter the barcode number above instead.';
    stopBarcodeCamera();
  }
}

$('barcode-button').addEventListener('click',() => {
  $('barcode-status').textContent = 'Point your camera at a food package barcode, or enter its number.';
  $('barcode-dialog').showModal();
});
$('close-barcode').addEventListener('click',() => {
  $('barcode-dialog').close();
  stopBarcodeCamera();
});
$('barcode-dialog').addEventListener('close',stopBarcodeCamera);
$('barcode-dialog').addEventListener('click',event => {
  if (event.target === $('barcode-dialog')) {
    $('barcode-dialog').close();
    stopBarcodeCamera();
  }
});
$('barcode-lookup').addEventListener('click',lookupBarcode);
$('barcode-input').addEventListener('keydown',event => {
  if (event.key === 'Enter') {
    event.preventDefault();
    lookupBarcode();
  }
});
$('start-camera').addEventListener('click',startBarcodeCamera);

$('snap-button').addEventListener('click',() => $('snap-input').click());
$('snap-input').addEventListener('change',() => {
  const file = $('snap-input').files[0];
  if (!file) return;
  if ($('snap-result').dataset.objectUrl) {
    URL.revokeObjectURL($('snap-result').dataset.objectUrl);
  }
  const url = URL.createObjectURL(file);
  $('snap-result').dataset.objectUrl = url;
  $('snap-result').hidden = false;
  $('snap-result').innerHTML = `
    <img src="${url}" alt="Selected meal">
    <span><strong>Photo selected.</strong><br>
    AI recognition is not connected in this demo yet. Search for the food below and add it to your diary.</span>
  `;
});

window.addEventListener('beforeunload',() => {
  stopBarcodeCamera();
  if ($('snap-result').dataset.objectUrl) {
    URL.revokeObjectURL($('snap-result').dataset.objectUrl);
  }
});

if (state.profile) showDashboard();
else showSignup();