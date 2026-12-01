/* ==========================================
   FITTRACK - PROFESSIONAL DIET PLANNER
========================================== */

const professionalMeals = [
  // BREAKFAST
  {id:1,meal:"breakfast",name:"Boiled Eggs & Whole Wheat Toast",type:"nonveg",icon:"🍳",description:"Eggs, whole wheat toast and fresh fruit.",cal:350,protein:22,carbs:35,fat:13},
  {id:2,meal:"breakfast",name:"Overnight Oats with Nuts",type:"veg",icon:"🥣",description:"Oats, milk, almonds and seasonal fruit.",cal:380,protein:15,carbs:52,fat:12},
  {id:3,meal:"breakfast",name:"Paneer Sandwich",type:"veg",icon:"🥪",description:"Whole wheat bread with paneer and vegetables.",cal:390,protein:21,carbs:42,fat:15},
  {id:4,meal:"breakfast",name:"Greek Yogurt Fruit Bowl",type:"veg",icon:"🍓",description:"Greek yogurt, fruit and mixed seeds.",cal:280,protein:18,carbs:35,fat:8},
  {id:5,meal:"breakfast",name:"Vegetable Omelette",type:"nonveg",icon:"🍳",description:"Egg omelette with vegetables and toast.",cal:320,protein:22,carbs:24,fat:14},

  // MID-MORNING
  {id:6,meal:"midmorning",name:"Mixed Nuts & Seasonal Fruit",type:"veg",icon:"🥜",description:"Almonds, walnuts and fresh fruit.",cal:220,protein:6,carbs:25,fat:12},
  {id:7,meal:"midmorning",name:"Greek Yogurt",type:"veg",icon:"🥛",description:"Plain yogurt with a fruit topping.",cal:150,protein:15,carbs:16,fat:3},
  {id:8,meal:"midmorning",name:"Boiled Eggs",type:"nonveg",icon:"🥚",description:"Boiled eggs with fresh fruit.",cal:180,protein:13,carbs:15,fat:7},

  // LUNCH
  {id:9,meal:"lunch",name:"Grilled Chicken & Brown Rice",type:"nonveg",icon:"🍗",description:"Grilled chicken, brown rice and vegetables.",cal:520,protein:42,carbs:55,fat:12},
  {id:10,meal:"lunch",name:"Paneer Curry & Whole Wheat Roti",type:"veg",icon:"🍛",description:"Paneer curry with roti and salad.",cal:490,protein:23,carbs:48,fat:20},
  {id:11,meal:"lunch",name:"Dal, Rice & Curd",type:"veg",icon:"🥗",description:"Lentils, rice, curd and vegetable salad.",cal:450,protein:19,carbs:65,fat:10},
  {id:12,meal:"lunch",name:"Fish Curry & Rice",type:"nonveg",icon:"🐟",description:"Fish curry, rice and steamed vegetables.",cal:480,protein:35,carbs:50,fat:13},
  {id:13,meal:"lunch",name:"Chickpea & Quinoa Bowl",type:"veg",icon:"🥙",description:"Chickpeas, quinoa and fresh vegetables.",cal:460,protein:19,carbs:62,fat:13},

  // PRE-WORKOUT
  {id:14,meal:"preworkout",name:"Banana & Peanut Butter",type:"veg",icon:"🍌",description:"Banana with peanut butter.",cal:250,protein:7,carbs:35,fat:11},
  {id:15,meal:"preworkout",name:"Whole Wheat Peanut Sandwich",type:"veg",icon:"🥪",description:"Whole wheat bread with peanut butter.",cal:290,protein:11,carbs:35,fat:13},
  {id:16,meal:"preworkout",name:"Boiled Eggs & Fruit",type:"nonveg",icon:"🥚",description:"Boiled eggs with a seasonal fruit.",cal:200,protein:13,carbs:18,fat:8},

  // DINNER
  {id:17,meal:"dinner",name:"Grilled Fish & Sweet Potato",type:"nonveg",icon:"🐟",description:"Grilled fish, sweet potato and vegetables.",cal:430,protein:35,carbs:40,fat:12},
  {id:18,meal:"dinner",name:"Tofu Vegetable Bowl",type:"veg",icon:"🥗",description:"Tofu, mixed vegetables and quinoa.",cal:400,protein:23,carbs:42,fat:14},
  {id:19,meal:"dinner",name:"Chicken & Vegetable Plate",type:"nonveg",icon:"🍗",description:"Chicken, steamed vegetables and roti.",cal:450,protein:38,carbs:40,fat:13},
  {id:20,meal:"dinner",name:"Paneer Bhurji & Roti",type:"veg",icon:"🍲",description:"Paneer bhurji, whole wheat roti and salad.",cal:440,protein:24,carbs:42,fat:17},
  {id:21,meal:"dinner",name:"Lentil & Vegetable Khichdi",type:"veg",icon:"🥣",description:"Rice, lentils and vegetables.",cal:390,protein:16,carbs:60,fat:9}
];

const mealNames = {
  breakfast:"Breakfast",
  midmorning:"Mid-morning",
  lunch:"Lunch",
  preworkout:"Pre-workout",
  dinner:"Dinner"
};

let chosenDietMeals = [];

const mealGridElement = document.getElementById("professionalMealGrid");
const preferenceElement = document.getElementById("foodPreference");
const categoryElement = document.getElementById("mealCategory");
const scheduleElement = document.getElementById("dailyMealSchedule");

// RESTORE SAVED MEALS
function restoreDiet() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("fittrackDiet") || "[]"
    );

    if (Array.isArray(saved)) {
      const validIds = new Set(professionalMeals.map(m => m.id));

      chosenDietMeals = saved
        .filter(item => validIds.has(item.id))
        .map(item => professionalMeals.find(m => m.id === item.id));
    }
  } catch (error) {
    chosenDietMeals = [];
  }
}

// DISPLAY MEALS
function renderProfessionalMeals() {
  const preference = preferenceElement.value;
  const category = categoryElement.value;

  const filtered = professionalMeals.filter(meal => {
    const foodMatch =
      preference === "all" || meal.type === preference;

    const categoryMatch =
      category === "all" || meal.meal === category;

    return foodMatch && categoryMatch;
  });

  document.getElementById("dishCount").textContent = filtered.length;

  mealGridElement.innerHTML = filtered.map(meal => {
    const selected = chosenDietMeals.some(m => m.id === meal.id);

    return `
      <article class="professional-meal-card">

        <div class="meal-card-top">
          <span class="meal-card-icon">${meal.icon}</span>
          <span class="meal-type-label">
            ${meal.type === "veg" ? "VEGETARIAN" : "NON-VEG"}
          </span>
        </div>

        <h3>${meal.name}</h3>
        <p>${meal.description}</p>

        <div class="meal-nutrition">
          <span>Calories<strong>${meal.cal} kcal</strong></span>
          <span>Protein<strong>${meal.protein} g</strong></span>
          <span>Carbs<strong>${meal.carbs} g</strong></span>
          <span>Fat<strong>${meal.fat} g</strong></span>
        </div>

        <button class="meal-select-btn ${selected ? "selected" : ""}"
          data-meal-id="${meal.id}">
          ${selected ? "✓ Selected" : "+ Add to meal plan"}
        </button>

      </article>
    `;
  }).join("") || '<p class="diet-empty">No dishes found.</p>';

  updateDietSummary();
}

// ADD OR REMOVE MEALS
function toggleDietMeal(id) {
  const meal = professionalMeals.find(m => m.id === id);
  if (!meal) return;

  const index = chosenDietMeals.findIndex(m => m.id === id);

  if (index >= 0) {
    chosenDietMeals.splice(index, 1);
  } else {
    chosenDietMeals.push(meal);
  }

  renderProfessionalMeals();
  renderDietSchedule();
}

// NUTRITION SUMMARY
function updateDietSummary() {
  const totalCalories = chosenDietMeals.reduce(
    (sum, meal) => sum + meal.cal, 0
  );

  const totalProtein = chosenDietMeals.reduce(
    (sum, meal) => sum + meal.protein, 0
  );

  document.getElementById("selectedCount").textContent =
    chosenDietMeals.length;

  document.getElementById("selectedMealLabel").textContent =
    `${chosenDietMeals.length} dishes`;

  document.getElementById("totalDietCalories").textContent =
    `${totalCalories} kcal`;

  document.getElementById("totalDietProtein").textContent =
    `${totalProtein} g`;
}

// DAILY MEAL SCHEDULE
function renderDietSchedule() {
  if (!chosenDietMeals.length) {
    scheduleElement.innerHTML = `
      <p class="diet-empty">
        Select dishes to create your daily meal schedule.
      </p>
    `;

    updateDietSummary();
    return;
  }

  scheduleElement.innerHTML = Object.entries(mealNames).map(
    ([key, label]) => {

      const items = chosenDietMeals.filter(
        meal => meal.meal === key
      );

      if (!items.length) return "";

      return `
        <div class="meal-schedule-group">
          <h4>${label}</h4>

          ${items.map(item => `
            <div class="meal-schedule-item">
              <span>${item.icon} ${item.name}</span>
              <button data-remove-id="${item.id}">Remove</button>
            </div>
          `).join("")}

        </div>
      `;
    }
  ).join("");

  updateDietSummary();
}

// MEAL CARD EVENTS
mealGridElement.addEventListener("click", event => {
  const button = event.target.closest("[data-meal-id]");
  if (!button) return;

  toggleDietMeal(Number(button.dataset.mealId));
});

// REMOVE MEAL EVENTS
scheduleElement.addEventListener("click", event => {
  const button = event.target.closest("[data-remove-id]");
  if (!button) return;

  toggleDietMeal(Number(button.dataset.removeId));
});

// FILTER EVENTS
preferenceElement.addEventListener(
  "change", renderProfessionalMeals
);

categoryElement.addEventListener(
  "change", renderProfessionalMeals
);

// SAVE MEAL PLAN
document.getElementById("saveDiet").addEventListener("click", () => {
  try {
    localStorage.setItem(
      "fittrackDiet",
      JSON.stringify(chosenDietMeals)
    );

    toast("Your meal plan has been saved successfully.");
  } catch (error) {
    toast("Unable to save your meal plan.");
  }
});

// CLEAR MEAL PLAN
document.getElementById("clearDiet").addEventListener("click", () => {
  if (!confirm("Clear all selected dishes?")) return;

  chosenDietMeals = [];

  localStorage.removeItem("fittrackDiet");

  renderProfessionalMeals();
  renderDietSchedule();

  toast("Meal plan cleared.");
});

// INITIALIZE DIET PLANNER
function initializeDietPlanner() {
  restoreDiet();
  renderProfessionalMeals();
  renderDietSchedule();
}

initializeDietPlanner();
    // Redirect to main page once logged in
    

/* ==========================================
   FITTRACK - MOBILE MENU
========================================== */

function initializeMobileMenu() {

  const menuBtn = document.getElementById("menuBtn");
  const sidebar = document.getElementById("sidebar");

  if (!menuBtn || !sidebar) return;

  // Toggle menu
  menuBtn.addEventListener("click", function () {

    const isOpen = sidebar.classList.toggle("open");

    menuBtn.textContent = isOpen ? "✕" : "☰";

    menuBtn.setAttribute("aria-expanded", String(isOpen));

  });

  // Close menu after selecting a page
  sidebar.querySelectorAll(".nav-link").forEach(button => {

    button.addEventListener("click", function () {

      sidebar.classList.remove("open");

      menuBtn.textContent = "☰";

      menuBtn.setAttribute("aria-expanded", "false");

    });

  });

}

// Initialize menu
if (document.readyState === "loading") {

  document.addEventListener("DOMContentLoaded", initializeMobileMenu);

} else {

  initializeMobileMenu();

}
/* ==========================================
   FITTRACK - PAGE NAVIGATION FIX
========================================== */

document.addEventListener("click", function (event) {

  // Sidebar menu navigation
  const navButton = event.target.closest("[data-page]");

  // Dashboard quick action navigation
  const goButton = event.target.closest("[data-go]");

  let pageName = null;

  if (navButton) {
    pageName = navButton.dataset.page;
  }

  if (goButton) {
    pageName = goButton.dataset.go;
  }

  // Avatar opens profile
  if (event.target.closest("#avatarBtn")) {
    pageName = "profile";
  }

  if (!pageName) return;

  const targetPage = document.getElementById("page-" + pageName);

  if (!targetPage) {
    console.error("Page not found:", pageName);
    return;
  }

  // Hide all pages
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  // Show selected page
  targetPage.classList.add("active");

  // Update active menu button
  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.remove("active");
  });

  const activeButton = document.querySelector(
    '.nav-link[data-page="' + pageName + '"]'
  );

  if (activeButton) {
    activeButton.classList.add("active");
  }

  // Update page title
  const titles = {
    dashboard: "Dashboard",
    workout: "Workout tracker",
    karate: "Karate training",
    diet: "Diet planner",
    water: "Water intake",
    bmi: "BMI calculator",
    plans: "Training plans",
    videos: "Exercise library",
    reminders: "Reminders",
    profile: "Profile"
  };

  document.getElementById("pageTitle").textContent =
    titles[pageName] || "FitTrack";

  // Close mobile menu
  const sidebar = document.getElementById("sidebar");
  const menuBtn = document.getElementById("menuBtn");

  if (sidebar) sidebar.classList.remove("open");

  if (menuBtn) {
    menuBtn.textContent = "☰";
    menuBtn.setAttribute("aria-expanded", "false");
  }

  // Scroll to top
  window.scrollTo(0, 0);

});

// ======================================
// FITTRACK - KARATE TRAINING FIX
// ======================================

const ftKarateKey = "fittrack_karateSessions";

let ftKarateSessions = JSON.parse(
  localStorage.getItem(ftKarateKey) || "[]"
);

function ftRenderKarate() {
  const list = document.getElementById("karateList");
  const count = document.getElementById("karateCount");

  if (!list || !count) return;

  count.textContent = ftKarateSessions.length;

  list.innerHTML = "";

  if (ftKarateSessions.length === 0) {
    list.textContent = "No karate sessions logged yet.";
    return;
  }

  ftKarateSessions.slice().reverse().forEach(session => {
    const item = document.createElement("div");

    const title = document.createElement("strong");
    title.textContent = session.type;

    const date = document.createElement("p");
    date.textContent = session.date;

    item.appendChild(title);
    item.appendChild(date);

    list.appendChild(item);
  });

  const dashboardKarate = document.getElementById("statKarate");

  if (dashboardKarate) {
    dashboardKarate.textContent = ftKarateSessions.length;
  }
}

document.addEventListener("click", function(event) {
  const button = event.target.closest("[data-karate]");

  if (!button) return;

  const type = button.getAttribute("data-karate");

  ftKarateSessions.push({
    type: type,
    date: new Date().toLocaleDateString()
  });

  localStorage.setItem(
    ftKarateKey,
    JSON.stringify(ftKarateSessions)
  );

  ftRenderKarate();
});

ftRenderKarate();

/* =================================
   FITTRACK - WATER INTAKE FIX
================================= */

const ftWaterKey = "fittrack_waterIntake";

let ftWaterAmount = Number(
  localStorage.getItem(ftWaterKey) || 0
);

const ftWaterGoal = 2500;
const ftWaterStep = 250;

function ftUpdateWater() {
  const fill = document.getElementById("waterFill");
  const big = document.getElementById("waterBig");
  const number = document.getElementById("waterNumber");
  const message = document.getElementById("waterMessage");

  if (!fill || !big || !number || !message) return;

  const percentage = Math.min(
    (ftWaterAmount / ftWaterGoal) * 100,
    100
  );

  fill.style.height = percentage + "%";
  big.textContent = ftWaterAmount + " ml";
  number.textContent = Math.round(percentage) + "%";

  message.textContent =
    ftWaterAmount >= ftWaterGoal
      ? "Daily water target reached!"
      : "Keep your hydration steady.";

  localStorage.setItem(ftWaterKey, ftWaterAmount);
}

/* =================================
   FITTRACK - BMI CALCULATOR FIX
================================= */

const ftBmiForm = document.getElementById("bmiForm");

if (ftBmiForm) {
  ftBmiForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const height = Number(
      ftBmiForm.querySelector('[name="height"]').value
    );

    const weight = Number(
      ftBmiForm.querySelector('[name="weight"]').value
    );

    if (height <= 0 || weight <= 0 || !height || !weight) {
      alert("Please enter valid height and weight.");
      return;
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);

    document.getElementById("bmiValue").textContent =
      bmi.toFixed(1);

    document.getElementById("bmiHeading").textContent =
      "BMI calculated";

    document.getElementById("bmiText").textContent =
      "BMI is a screening measure. For teenagers, interpretation depends on age and sex-specific growth charts.";
  });
}
// =====================================
// FITTRACK - WATER INTAKE TRACKER
// =====================================

let waterCount = Number(localStorage.getItem("fittrackWater")) || 0;

let waterDate = localStorage.getItem("fittrackWaterDate");
let today = new Date().toLocaleDateString("en-CA");

if (waterDate !== today) {
    waterCount = 0;
    localStorage.setItem("fittrackWater", "0");
    localStorage.setItem("fittrackWaterDate", today);
}

function updateWater() {
    const waterFill = document.getElementById("waterFill");
    const waterBig = document.getElementById("waterBig");
    const waterNumber = document.getElementById("waterNumber");
    const waterMessage = document.getElementById("waterMessage");
    const statWater = document.getElementById("statWater");

    if (!waterFill) return;

    const percentage = Math.min((waterCount / 8) * 100, 100);

    waterFill.style.height = percentage + "%";
    waterBig.textContent = waterCount;
    waterNumber.textContent = waterCount;

    if (statWater) {
        statWater.innerHTML = `${waterCount} <em>glasses</em>`;
    }

    if (waterMessage) {
        waterMessage.textContent =
            waterCount === 0
                ? "Start logging your water intake."
                : `${waterCount} glasses recorded today.`;
    }

    localStorage.setItem("fittrackWater", waterCount);
    localStorage.setItem("fittrackWaterDate", today);
}

// Add water
document.getElementById("addWater")?.addEventListener("click", () => {
    waterCount++;
    updateWater();
});

// Remove water
document.getElementById("removeWater")?.addEventListener("click", () => {
    if (waterCount > 0) {
        waterCount--;
        updateWater();
    }
});

// Reset water
document.getElementById("resetWater")?.addEventListener("click", () => {
    waterCount = 0;
    updateWater();
});

// Initial update
updateWater();



