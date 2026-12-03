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
    profile: "Profile",
     steps: "footsteps Tracker",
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

/* ==========================================
   FITTRACK - COMPLETE TRAINING PLANS SYSTEM
========================================== */

(function initializeTrainingPlans() {

  const STORAGE_KEY = "fittrack_trainingPlans_v1";

  const planInfo = {
    7: {
      eyebrow: "7-DAY STARTER",
      title: "Build a steady routine"
    },
    15: {
      eyebrow: "15-DAY PROGRESS",
      title: "Build consistency and coordination"
    },
    30: {
      eyebrow: "30-DAY DEVELOPMENT",
      title: "Develop balanced fitness habits"
    }
  };


const weeklyActivities = [
  {
    type: "MOVEMENT",
    name: "Comfortable full-body movement",
    description: "Begin with gentle movements and comfortable mobility.",
    tasks: [
      "5 minutes of easy warm-up",
      "Gentle arm and shoulder mobility",
      "Comfortable walking",
      "Gentle cool-down"
    ],
    tip: "Focus on comfortable movement rather than speed."
  },
  {
    type: "STRENGTH",
    name: "Basic strength and coordination",
    description: "Practice controlled, beginner-friendly movements.",
    tasks: [
      "Gentle warm-up",
      "Wall push-ups at a comfortable level",
      "Controlled chair squats if comfortable",
      "Easy balance practice",
      "Cool-down"
    ],
    tip: "Maintain good technique and take breaks when needed."
  },
  {
    type: "RECOVERY",
    name: "Mobility and recovery",
    description: "Give your body time to recover.",
    tasks: [
      "Gentle walking",
      "Easy shoulder mobility",
      "Comfortable hip mobility",
      "Relaxed breathing"
    ],
    tip: "Recovery is an important part of training."
  },
  {
    type: "KARATE",
    name: "Karate fundamentals",
    description: "Focus on technical quality under instructor guidance.",
    tasks: [
      "Practice basic stances",
      "Review kihon fundamentals",
      "Practice controlled footwork",
      "Review one familiar kata with your instructor"
    ],
    tip: "Follow your instructor's guidance and avoid unnecessary extra intensity."
  },
  {
    type: "KARATE",
    name: "Karate skill review",
    description: "Review familiar skills in a controlled training environment.",
    tasks: [
      "Warm-up",
      "Review familiar kihon",
      "Practice kata with attention to form",
      "Review technique with your instructor"
    ],
    tip: "Avoid adding extra intensity when you already have karate classes."
  },
  {
    type: "REST",
    name: "Rest and recovery day",
    description: "Take a break from structured training.",
    tasks: [
      "Allow time for recovery",
      "Enjoy normal daily activities",
      "Stay comfortably hydrated",
      "Get adequate sleep"
    ],
    tip: "Rest days are successful training days too."
  }
];


  const elements = {
    selector: document.getElementById("planSelector"),
    eyebrow: document.getElementById("planEyebrow"),
    title: document.getElementById("planTitle"),
    progressText: document.getElementById("planProgressText"),
    progress: document.getElementById("planProgress"),
    previous: document.getElementById("prevDay"),
    next: document.getElementById("nextDay"),
    dayLabel: document.getElementById("dayLabel"),
    dayNumber: document.getElementById("dayNumber"),
    dayType: document.getElementById("dayType"),
    dayName: document.getElementById("dayName"),
    description: document.getElementById("dayDescription"),
    tasks: document.getElementById("dayTasks"),
    tip: document.getElementById("dayTip"),
    complete: document.getElementById("completeDay"),
    dots: document.getElementById("dayDots"),
    statPlan: document.getElementById("statPlan"),
    statLabel: document.getElementById("statPlanLabel")
  };

  // Stop safely if the Training Plans HTML is incomplete
  if (Object.values(elements).some(element => !element)) {
    console.warn("FitTrack: Training Plans HTML elements are missing.");
    return;
  }

  let savedData = {};

  try {
    savedData = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "{}"
    );
  } catch (error) {
    savedData = {};
  }

  let selectedDays = [7, 15, 30].includes(Number(savedData.selectedDays))
    ? Number(savedData.selectedDays)
    : 7;

  let currentDay = 0;

  function getCompleted(days) {
    const completed = savedData[days]?.completed;

    return Array.isArray(completed)
      ? completed.filter(day =>
          Number.isInteger(day) && day >= 0 && day < days
        )
      : [];
  }

  function saveData() {
    savedData.selectedDays = selectedDays;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(savedData)
      );
    } catch (error) {
      console.error("Unable to save training progress:", error);
    }
  }

  function getActivity(day) {
    return weeklyActivities[day % weeklyActivities.length];
  }

  function updateDashboard() {
    const completed = getCompleted(selectedDays);
    const percentage = Math.round(
      (completed.length / selectedDays) * 100
    );

    elements.statPlan.textContent = percentage + "%";

    elements.statLabel.textContent =
      completed.length + " / " + selectedDays + " days completed";
  }

  function renderDots() {
    const completed = getCompleted(selectedDays);

    elements.dots.innerHTML = "";

    for (let i = 0; i < selectedDays; i++) {
      const dot = document.createElement("button");

      dot.type = "button";
      dot.className = "day-dot";

      if (completed.includes(i)) {
        dot.classList.add("completed");
      }

      if (i === currentDay) {
        dot.classList.add("active");
      }

      dot.textContent = i + 1;
      dot.setAttribute("aria-label", "Go to day " + (i + 1));
      dot.dataset.dayIndex = i;

      elements.dots.appendChild(dot);
    }
  }

  function renderPlan() {
    const info = planInfo[selectedDays];
    const completed = getCompleted(selectedDays);
    const activity = getActivity(currentDay);

    const percentage = Math.round(
      (completed.length / selectedDays) * 100
    );

    // Plan heading
    elements.eyebrow.textContent = info.eyebrow;
    elements.title.textContent = info.title;

    // Progress
    elements.progressText.textContent =
      completed.length + " / " + selectedDays + " completed";

    elements.progress.style.width = percentage + "%";

    elements.progress.setAttribute(
      "aria-valuenow",
      percentage
    );

    // Day information
    elements.dayLabel.textContent =
      "Day " + (currentDay + 1) + " of " + selectedDays;

    elements.dayNumber.textContent =
      String(currentDay + 1).padStart(2, "0");

    elements.dayType.textContent = activity.type;
    elements.dayName.textContent = activity.name;
    elements.description.textContent = activity.description;
    elements.tip.textContent = activity.tip;

    // Workout tasks
    elements.tasks.innerHTML = "";

    activity.tasks.forEach(task => {
      const li = document.createElement("li");
      li.textContent = task;
      elements.tasks.appendChild(li);
    });

    // Previous and next buttons
    elements.previous.disabled = currentDay === 0;
    elements.next.disabled = currentDay === selectedDays - 1;

    // Completion button
    const isCompleted = completed.includes(currentDay);

    elements.complete.textContent = isCompleted
      ? "✓ Day completed"
      : "Mark day complete";

    elements.complete.classList.toggle(
      "completed",
      isCompleted
    );

    renderDots();
    updateDashboard();
  }

  // Change plan duration
  elements.selector.addEventListener("click", event => {
    const button = event.target.closest("[data-days]");

    if (!button) return;

    const days = Number(button.dataset.days);

    if (!planInfo[days]) return;

    selectedDays = days;
    currentDay = 0;

    elements.selector.querySelectorAll("[data-days]").forEach(item => {
      item.classList.toggle(
        "active",
        Number(item.dataset.days) === days
      );
    });

    saveData();
    renderPlan();
  });

  // Previous day
  elements.previous.addEventListener("click", () => {
    if (currentDay > 0) {
      currentDay--;
      renderPlan();
    }
  });

  // Next day
  elements.next.addEventListener("click", () => {
    if (currentDay < selectedDays - 1) {
      currentDay++;
      renderPlan();
    }
  });

  // Mark current day completed
  elements.complete.addEventListener("click", () => {

    const completed = getCompleted(selectedDays);

    if (completed.includes(currentDay)) return;

    completed.push(currentDay);

    if (!savedData[selectedDays]) {
      savedData[selectedDays] = {};
    }

    savedData[selectedDays].completed = completed;

    saveData();
    renderPlan();

    if (typeof toast === "function") {
      toast("Day " + (currentDay + 1) + " completed!");
    }
  });

  // Select a day using the progress dots
  elements.dots.addEventListener("click", event => {
    const dot = event.target.closest("[data-day-index]");

    if (!dot) return;

    const index = Number(dot.dataset.dayIndex);

    if (index < 0 || index >= selectedDays) return;

    currentDay = index;
    renderPlan();
  });

  // Restore previously selected plan
  elements.selector.querySelectorAll("[data-days]").forEach(button => {
    button.classList.toggle(
      "active",
      Number(button.dataset.days) === selectedDays
    );
  });

  renderPlan();

  console.log("FitTrack Training Plans initialized successfully.");

})();

/* ==========================================
   FITTRACK - ANIMATED EXERCISE LIBRARY
========================================== */

(function initializeExerciseLibrary() {

  const grid = document.getElementById("exerciseGrid");
  const search = document.getElementById("exerciseSearch");
  const filters = document.getElementById("exerciseFilters");
  const pauseButton = document.getElementById("pauseAnimations");

  // Stop safely if Exercise Library HTML is missing
  if (!grid || !search || !filters || !pauseButton) {
    console.warn("FitTrack: Exercise Library HTML elements are missing.");
    return;
  }

  // Prevent duplicate initialization
  if (grid.dataset.initialized === "true") return;
  grid.dataset.initialized = "true";

  const exercises = [
    {
      name: "Marching in Place",
      category: "Warm-up",
      description: "A gentle movement to prepare your body for exercise.",
      duration: "2 minutes",
      icon: "🚶",
      animation: "march",
      label: "Marching movement",
      tip: "Keep your movement comfortable."
    },
    {
      name: "Arm Circles",
      category: "Warm-up",
      description: "Move your arms gently in controlled circles.",
      duration: "1 minute",
      icon: "🙆",
      animation: "arms",
      label: "Arm movement",
      tip: "Use a comfortable range of motion."
    },
    {
      name: "Controlled Chair Squats",
      category: "Strength",
      description: "Practice controlled sitting and standing movements.",
      duration: "1 minute",
      icon: "🧍",
      animation: "squat",
      label: "Squat movement",
      tip: "Use a stable chair and move comfortably."
    },
    {
      name: "Wall Push-ups",
      category: "Strength",
      description: "A beginner-friendly upper-body movement.",
      duration: "1 minute",
      icon: "💪",
      animation: "pushup",
      label: "Push-up movement",
      tip: "Keep your movements controlled."
    },
    {
      name: "Shoulder Mobility",
      category: "Mobility",
      description: "Practice gentle shoulder movements.",
      duration: "1 minute",
      icon: "🙋",
      animation: "stretch",
      label: "Shoulder movement",
      tip: "Avoid forcing your shoulders."
    },
    {
      name: "Side Stretch",
      category: "Mobility",
      description: "Gently stretch each side of your body.",
      duration: "1 minute",
      icon: "🧘",
      animation: "side",
      label: "Side stretch",
      tip: "Stretch only as far as feels comfortable."
    },
    {
      name: "Karate Guard Stance",
      category: "Karate",
      description: "Review your familiar guard position.",
      duration: "1 minute",
      icon: "🥋",
      animation: "guard",
      label: "Guard position",
      tip: "Follow your karate instructor's guidance."
    },
    {
      name: "Karate Movement",
      category: "Karate",
      description: "Review familiar karate movements with control.",
      duration: "2 minutes",
      icon: "🥋",
      animation: "karate",
      label: "Karate movement",
      tip: "Focus on technique rather than speed."
    },
    {
      name: "Gentle Walking",
      category: "Recovery",
      description: "Enjoy relaxed movement during recovery.",
      duration: "3 minutes",
      icon: "🚶",
      animation: "walk",
      label: "Walking movement",
      tip: "Keep a comfortable pace."
    },
    {
      name: "Relaxed Breathing",
      category: "Recovery",
      description: "Take a quiet moment to relax and recover.",
      duration: "1 minute",
      icon: "🌿",
      animation: "breathing",
      label: "Breathing movement",
      tip: "Breathe naturally without forcing it."
    }
  ];

  let activeFilter = "All";
  let paused = false;

  function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;

    return element;
  }

  function renderExercises() {
    const query = search.value.trim().toLowerCase();

    const filtered = exercises.filter(exercise => {
      const matchesCategory =
        activeFilter === "All" ||
        exercise.category === activeFilter;

      const matchesSearch = (
        exercise.name + " " +
        exercise.category + " " +
        exercise.description
      ).toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });

    grid.innerHTML = "";

    if (filtered.length === 0) {
      const empty = createElement(
        "p",
        "diet-empty",
        "No exercises found. Try another search."
      );

      grid.appendChild(empty);
      return;
    }

/* ==========================================
   FITTRACK - 2D ANIMATED EXERCISE LIBRARY
========================================== */

(function initializeExerciseLibrary() {
  "use strict";

  const grid = document.getElementById("exerciseGrid");
  const search = document.getElementById("exerciseSearch");
  const filters = document.getElementById("exerciseFilters");
  const pauseButton = document.getElementById("pauseAnimations");

  if (!grid || !search || !filters || !pauseButton) {
    console.warn("FitTrack: Exercise Library HTML elements are missing.");
    return;
  }

  if (grid.dataset.initialized === "true") return;
  grid.dataset.initialized = "true";

  const exercises = [
    {
      name: "Marching in Place",
      category: "Warm-up",
      animation: "march",
      duration: "2 minutes",
      description: "A gentle way to prepare for movement.",
      instructions: [
        "Stand comfortably with your feet apart.",
        "Lift one knee gently.",
        "Lower it and lift the other knee.",
        "Continue at a comfortable pace."
      ],
      tip: "Keep your back comfortable and move naturally."
    },
    {
      name: "Arm Circles",
      category: "Warm-up",
      animation: "arms",
      duration: "1 minute",
      description: "Gently move your arms in controlled circles.",
      instructions: [
        "Stand with your arms out to the sides.",
        "Make small forward circles.",
        "Gradually make comfortable circles.",
        "Reverse the direction."
      ],
      tip: "Avoid forcing your shoulders."
    },
    {
      name: "Chair Squats",
      category: "Strength",
      animation: "squat",
      duration: "1 minute",
      description: "Practice controlled sitting and standing.",
      instructions: [
        "Stand in front of a stable chair.",
        "Move your hips back slowly.",
        "Lower yourself towards the chair.",
        "Stand up smoothly."
      ],
      tip: "Use a stable chair and a comfortable range."
    },
    {
      name: "Wall Push-ups",
      category: "Strength",
      animation: "pushup",
      duration: "1 minute",
      description: "A beginner-friendly upper-body movement.",
      instructions: [
        "Stand facing a wall.",
        "Place both palms against the wall.",
        "Bend your elbows and lean gently forward.",
        "Push back to your starting position."
      ],
      tip: "Keep your movements controlled."
    },
    {
      name: "Shoulder Mobility",
      category: "Mobility",
      animation: "stretch",
      duration: "1 minute",
      description: "Practice comfortable shoulder movement.",
      instructions: [
        "Stand or sit comfortably.",
        "Raise your arms gently.",
        "Move your shoulders through a comfortable range.",
        "Relax your arms."
      ],
      tip: "Stop if a movement feels uncomfortable."
    },
    {
      name: "Side Stretch",
      category: "Mobility",
      animation: "side",
      duration: "1 minute",
      description: "Gently stretch each side of your body.",
      instructions: [
        "Stand with your feet comfortably apart.",
        "Raise one arm overhead.",
        "Lean gently to the opposite side.",
        "Return to the centre and switch sides."
      ],
      tip: "Avoid bouncing or forcing the stretch."
    },
    {
      name: "Karate Guard Stance",
      category: "Karate",
      animation: "guard",
      duration: "1 minute",
      description: "Review your familiar karate guard position.",
      instructions: [
        "Stand in your instructor-approved stance.",
        "Keep your hands in your familiar guard.",
        "Relax your shoulders.",
        "Maintain balance and comfortable posture."
      ],
      tip: "Follow your karate instructor's guidance."
    },
    {
      name: "Karate Movement",
      category: "Karate",
      animation: "karate",
      duration: "2 minutes",
      description: "Review familiar karate movements with control.",
      instructions: [
        "Begin from a comfortable stance.",
        "Practice a familiar movement slowly.",
        "Return to your starting position.",
        "Review your technique with your instructor."
      ],
      tip: "Focus on control and technique, not speed."
    },
    {
      name: "Gentle Walking",
      category: "Recovery",
      animation: "walk",
      duration: "3 minutes",
      description: "Enjoy relaxed movement during recovery.",
      instructions: [
        "Begin walking at a comfortable pace.",
        "Let your arms move naturally.",
        "Keep your steps relaxed.",
        "Slow down when you are ready."
      ],
      tip: "Recovery movement should feel comfortable."
    },
    {
      name: "Relaxed Breathing",
      category: "Recovery",
      animation: "breathing",
      duration: "1 minute",
      description: "Take a quiet moment to relax.",
      instructions: [
        "Sit or stand comfortably.",
        "Relax your shoulders.",
        "Breathe naturally and gently.",
        "Continue for a comfortable moment."
      ],
      tip: "Do not force or hold your breath."
    }
  ];

  let activeFilter = "All";
  let paused = false;

  function makeFigure(type) {
    return `
      <svg class="figure-svg ${type}" viewBox="0 0 240 170"
           role="img" aria-label="${type} exercise animation">
        <ellipse cx="120" cy="151" rx="48" ry="6" class="figure-shadow"/>
        <g class="figure-person">
          <circle cx="120" cy="28" r="14" class="figure-head"/>
          <path d="M114 44 L108 50 L132 50 L126 44"
                class="figure-neck"/>
          <g class="figure-body">
            <path d="M120 49 L120 96" class="figure-line figure-torso"/>
          </g>
          <g class="figure-arms">
            <path d="M120 57 L91 76 L78 91"
                  class="figure-line arm-left"/>
            <path d="M120 57 L149 76 L162 91"
                  class="figure-line arm-right"/>
          </g>
          <g class="figure-legs">
            <path d="M120 96 L99 119 L91 145"
                  class="figure-line leg-left"/>
            <path d="M120 96 L141 119 L149 145"
                  class="figure-line leg-right"/>
          </g>
        </g>
      </svg>
    `;
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function renderExercises() {
    const query = search.value.trim().toLowerCase();

    const filtered = exercises.filter(exercise => {
      const matchesCategory =
        activeFilter === "All" ||
        exercise.category === activeFilter;

      const searchable = [
        exercise.name,
        exercise.category,
        exercise.description,
        ...exercise.instructions
      ].join(" ").toLowerCase();

      return matchesCategory && searchable.includes(query);
    });

    grid.innerHTML = "";

    if (!filtered.length) {
      grid.appendChild(
        createElement("p", "diet-empty",
          "No exercises found. Try another search.")
      );
      return;
    }

    filtered.forEach(exercise => {
      const card = createElement("article", "exercise-card");

      const animationBox = createElement(
        "div", "exercise-animation"
      );

      animationBox.innerHTML = makeFigure(exercise.animation);

      if (paused) {
        animationBox.classList.add("motion-paused");
      }

      const animationLabel = createElement(
        "span", "animation-label", "2D MOVEMENT"
      );

      animationBox.appendChild(animationLabel);

      const content = createElement(
        "div", "exercise-card-content"
      );

      const category = createElement(
        "span", "exercise-category", exercise.category
      );

      const heading = createElement("h3", "", exercise.name);
      const description = createElement("p", "", exercise.description);

      const duration = createElement(
        "p", "exercise-duration", "Duration: " + exercise.duration
      );

      const instructionHeading = createElement(
        "h4", "exercise-instruction-heading", "How to do it"
      );

      const instructionList = createElement(
        "ol", "exercise-instructions"
      );

      exercise.instructions.forEach(instruction => {
        instructionList.appendChild(
          createElement("li", "", instruction)
        );
      });

      const tip = createElement(
        "p", "exercise-tip", "Tip: " + exercise.tip
      );

      const toggle = createElement(
        "button", "secondary exercise-motion-toggle",
        paused ? "Resume this animation" : "Pause this animation"
      );

      toggle.type = "button";
      toggle.dataset.motionToggle = "true";

      content.append(
        category,
        heading,
        description,
        duration,
        instructionHeading,
        instructionList,
        tip,
        toggle
      );

      card.append(animationBox, content);
      grid.appendChild(card);
    });
  }

  search.addEventListener("input", renderExercises);

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    activeFilter = button.dataset.filter;

    filters.querySelectorAll("[data-filter]").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    renderExercises();
  });

  grid.addEventListener("click", event => {
    const button = event.target.closest("[data-motion-toggle]");
    if (!button) return;

    const card = button.closest(".exercise-card");
    const animationBox = card?.querySelector(".exercise-animation");

    if (!animationBox) return;

    const isPaused = animationBox.classList.toggle("motion-paused");

    button.textContent = isPaused
      ? "Resume this animation"
      : "Pause this animation";
  });

  pauseButton.addEventListener("click", () => {
    paused = !paused;

    grid.querySelectorAll(".exercise-animation").forEach(box => {
      box.classList.toggle("motion-paused", paused);
    });

    grid.querySelectorAll("[data-motion-toggle]").forEach(button => {
      button.textContent = paused
        ? "Resume this animation"
        : "Pause this animation";
    });

    pauseButton.textContent = paused
      ? "Resume animations"
      : "Pause animations";

    pauseButton.setAttribute("aria-pressed", String(paused));
  });

  renderExercises();

  console.log("FitTrack 2D Exercise Library initialized successfully.");
})();




/* ==========================================
   FITTRACK - AUTOMATIC FOOTSTEPS TRACKER
========================================== */

(() => {
  "use strict";

  const GOAL = 10000;
  const STRIDE_LENGTH = 0.70; // Estimated metres per step
  const STORAGE_KEY = "fittrack_step_history_v1";

  const $ = id => document.getElementById(id);

  const elements = {
    count: $("stepsCount"),
    progress: $("stepsProgress"),
    circle: $("stepsCircle"),
    progressText: $("stepsProgressText"),
    remaining: $("stepsRemaining"),
    distance: $("stepsDistance"),
    activeTime: $("stepsActiveTime"),
    history: $("stepsWeeklyHistory"),
    status: $("stepsStatus"),
    start: $("stepsStartBtn"),
    pause: $("stepsPauseBtn"),
    reset: $("stepsResetBtn")
  };

  // Stop if the tracker HTML is not present.
  if (Object.values(elements).some(el => !el)) {
    console.warn("FitTrack Steps Tracker: HTML elements not found.");
    return;
  }

  let tracking = false;
  let todaySteps = 0;
  let lastStepTime = 0;
  let baseline = null;
  let aboveThreshold = false;
  let currentDate = getDateKey();

  function getDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  function getHistory() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (error) {
      return {};
    }
  }

  function saveHistory() {
    const history = getHistory();
    history[currentDate] = todaySteps;

    // Keep the most recent 90 days.
    const keys = Object.keys(history).sort();
    keys.slice(0, Math.max(0, keys.length - 90))
      .forEach(key => delete history[key]);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (error) {
      console.warn("Could not save step history.", error);
    }
  }

  function checkNewDay() {
    const newDate = getDateKey();

    if (newDate !== currentDate) {
      saveHistory();
      currentDate = newDate;
      todaySteps = getHistory()[currentDate] || 0;
      updateDisplay();
    }
  }

  function updateDisplay() {
    const percentage = Math.min((todaySteps / GOAL) * 100, 100);
    const remaining = Math.max(GOAL - todaySteps, 0);
    const distance = (todaySteps * STRIDE_LENGTH) / 1000;

    elements.count.textContent = todaySteps.toLocaleString("en-IN");

    elements.progress.style.width = percentage + "%";

    elements.circle.style.background =
      `conic-gradient(#22c55e ${percentage * 3.6}deg, #253147 0deg)`;

    elements.remaining.textContent =
      remaining.toLocaleString("en-IN") + " steps remaining";

    elements.progressText.textContent =
      percentage >= 100 ? "Daily goal completed! 🎉" :
      percentage >= 50 ? "Great progress! Keep going!" :
      "Let's get moving!";

    elements.distance.textContent = distance.toFixed(2) + " km";

    // Approximation based on an assumed 100 steps per minute.
    elements.activeTime.textContent =
      Math.round(todaySteps / 100) + " min";

    renderWeeklyHistory();
  }

  function renderWeeklyHistory() {
    const history = getHistory();
    let html = "";

    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      const key = getDateKey(date);
      const value = key === currentDate
        ? todaySteps
        : (history[key] || 0);

      const percentage = Math.min((value / GOAL) * 100, 100);

      const day = date.toLocaleDateString("en-IN", {
        weekday: "short"
      });
       // Update dashboard footsteps widget
const homeCount = document.getElementById("homeStepsCount");
const homeProgress = document.getElementById("homeStepsProgress");
const homeDistance = document.getElementById("homeStepsDistance");

if (homeCount) {
  homeCount.textContent = todaySteps.toLocaleString("en-IN");
}

if (homeProgress) {
  homeProgress.style.width = percentage + "%";
}

if (homeDistance) {
  homeDistance.textContent = distance.toFixed(2) + " km";
}

      html += `
        <div class="steps-day-row">
          <span class="steps-day-name">${day}</span>
          <div class="steps-day-bar">
            <div class="steps-day-bar-fill"
                 style="width:${percentage}%"></div>
          </div>
          <span class="steps-day-value">
            ${value.toLocaleString("en-IN")}
          </span>
        </div>
      `;
    }

    elements.history.innerHTML = html;
  }

  function countStep(event) {
    if (!tracking) return;

    checkNewDay();

    let acceleration = event.acceleration;

    let magnitude;

    if (
      acceleration &&
      acceleration.x !== null &&
      acceleration.y !== null &&
      acceleration.z !== null
    ) {
      magnitude = Math.sqrt(
        acceleration.x ** 2 +
        acceleration.y ** 2 +
        acceleration.z ** 2
      );
    } else {
      acceleration = event.accelerationIncludingGravity;

      if (!acceleration) return;

      const x = acceleration.x || 0;
      const y = acceleration.y || 0;
      const z = acceleration.z || 0;

      magnitude = Math.sqrt(x * x + y * y + z * z);
    }

    if (!Number.isFinite(magnitude)) return;

    // Learn the normal acceleration level.
    if (baseline === null) {
      baseline = magnitude;
      return;
    }

    const difference = Math.abs(magnitude - baseline);

    baseline = baseline * 0.92 + magnitude * 0.08;

    // Detect a movement peak.
    if (difference > 1.8 && !aboveThreshold) {
      aboveThreshold = true;

      const now = Date.now();

      // Prevent multiple counts for the same movement.
      if (now - lastStepTime >= 300) {
        lastStepTime = now;
        todaySteps++;

        saveHistory();
        updateDisplay();
      }
    }

    if (difference < 0.8) {
      aboveThreshold = false;
    }
  }

  async function startTracking() {
    if (tracking) return;

    checkNewDay();

    if (!window.isSecureContext) {
      elements.status.textContent =
        "Please open FitTrack using HTTPS to access motion sensors.";
      return;
    }

    if (!("DeviceMotionEvent" in window)) {
      elements.status.textContent =
        "This browser does not support motion sensors. Try another browser.";
      return;
    }

    // Some browsers, especially iOS Safari, require permission.
    if (typeof DeviceMotionEvent.requestPermission === "function") {
      try {
        const permission =
          await DeviceMotionEvent.requestPermission();

        if (permission !== "granted") {
          elements.status.textContent =
            "Motion permission was not granted. Check browser settings.";
          return;
        }
      } catch (error) {
        elements.status.textContent =
          "Could not access motion sensors: " + error.message;
        return;
      }
    }

    tracking = true;
    baseline = null;
    aboveThreshold = false;

    window.addEventListener("devicemotion", countStep);

    elements.start.disabled = true;
    elements.pause.disabled = false;

    elements.status.textContent =
      "🟢 Tracking active. Walk with your phone to count steps.";
  }

  function pauseTracking() {
    tracking = false;

    window.removeEventListener("devicemotion", countStep);

    elements.start.disabled = false;
    elements.pause.disabled = true;

    elements.status.textContent =
      "⏸ Tracking paused. Your progress is saved.";
  }

  function resetToday() {
    if (!confirm("Reset today's step count?")) return;

    checkNewDay();

    todaySteps = 0;
    lastStepTime = 0;

    saveHistory();
    updateDisplay();

    elements.status.textContent =
      "Today's step count has been reset.";
  }

  elements.start.addEventListener("click", startTracking);
  elements.pause.addEventListener("click", pauseTracking);
  elements.reset.addEventListener("click", resetToday);

  // Restore today's saved progress.
  todaySteps = getHistory()[currentDate] || 0;

  updateDisplay();

  // Recheck date when the user returns to the page.
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) checkNewDay();
  });

  console.log("FitTrack Footsteps Tracker initialized!");
})();

/* =====================================
   FITTRACK - NAVIGATION FIX
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const nav = document.getElementById("nav");
  const navButtons = document.querySelectorAll(".nav-link");
  const pages = document.querySelectorAll(".page");
  const pageTitle = document.getElementById("pageTitle");

  function showPage(pageName) {

    const targetPage = document.getElementById("page-" + pageName);

    if (!targetPage) {
      console.error("FitTrack page not found:", "page-" + pageName);
      return;
    }

    // Hide all pages
    pages.forEach(page => {
      page.classList.remove("active");
      page.style.display = "none";
    });

    // Show selected page
    targetPage.classList.add("active");
    targetPage.style.display = "block";

    // Update sidebar buttons
    navButtons.forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.page === pageName
      );
    });

    // Update page heading
    if (pageTitle) {
      pageTitle.textContent =
        pageName.charAt(0).toUpperCase() + pageName.slice(1);
    }

    // Close mobile sidebar if applicable
    const sidebar = document.getElementById("sidebar");
    if (sidebar) {
      sidebar.classList.remove("open");
    }

    window.scrollTo(0, 0);
  }

  // Sidebar navigation
  if (nav) {
    nav.addEventListener("click", event => {
      const button = event.target.closest(".nav-link");

      if (!button) return;

      event.preventDefault();
      showPage(button.dataset.page);
    });
  }

});
    
/* ==========================================
   FITTRACK - COMPLETE NAVIGATION FIX
========================================== */

(function () {

  function initializeFitTrackNavigation() {

    const allPages = document.querySelectorAll(".page");
    const allNavButtons = document.querySelectorAll(".nav-link");
    const pageTitle = document.getElementById("pageTitle");

    function openPage(pageName) {

      const selectedPage = document.getElementById(
        "page-" + pageName
      );

      if (!selectedPage) {
        console.error("Page not found: page-" + pageName);
        return;
      }

      // Hide every page
      allPages.forEach(page => {
        page.classList.remove("active");
        page.style.display = "none";
      });

      // Display selected page
      selectedPage.classList.add("active");
      selectedPage.style.display = "block";

      // Update navigation highlight
      allNavButtons.forEach(button => {
        button.classList.toggle(
          "active",
          button.dataset.page === pageName
        );
      });

      // Update heading
      if (pageTitle) {
        pageTitle.textContent =
          pageName.charAt(0).toUpperCase() +
          pageName.slice(1);
      }

      // Close mobile sidebar
      const sidebar = document.getElementById("sidebar");

      if (sidebar) {
        sidebar.classList.remove("open");
      }

      window.scrollTo(0, 0);
    }

    // Handle sidebar and dashboard buttons
    document.addEventListener("click", function (event) {

      const button = event.target.closest(
        ".nav-link, [data-go]"
      );

      if (!button) return;

      const pageName =
        button.dataset.page || button.dataset.go;

      if (!pageName) return;

      event.preventDefault();
      openPage(pageName);

    });

    // Ensure dashboard is initially visible
    const dashboard = document.getElementById("page-dashboard");

    if (dashboard) {
      dashboard.classList.add("active");
      dashboard.style.display = "block";
    }

    console.log("FitTrack navigation initialized!");

  }

  initializeFitTrackNavigation();

})();
     

