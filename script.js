
// Healthy Tips 🌸
const tips = [
    "💧 Drink 1 cup of water every 2 hours!",
    "🥗 Eat colorful veggies every day!",
    "📵 Take a short break from screens every hour!",
    "🚶‍♂️ Take a 10-minute walk after meals!",
    "😴 Sleep at least 7-8 hours tonight!",
    "🍓 Snack on fruits instead of sweets!",
    "📅 Set small daily goals for better habits!",
    "🍵 Try green tea for a healthy boost!",
    "💨 Take deep breaths to refresh your mind!",
    "☀️ Get some sunlight for a vitamin D boost!",
    "🏋️‍♀️ Move your body for at least 30 minutes daily!",
    "💖 Write down 3 things you are grateful for!",
    "🤝 Spend time with people who make you smile!",
    "🍽️ Eat slowly and mindfully to enjoy your food!",
    "🧠 Learn something new every day!",
    "🚴‍♀️ Go for a short bike ride or jog!",
    "🥛 Start your day with a glass of milk!",
    "🧊 Take a cold shower to wake up your body!",
    "📔 Write your goals for the day every morning!",
    "🥬 Add leafy greens to your meals!",
    "🦷 Brush and floss your teeth twice a day!",
    "🌿 Spend a few minutes with indoor plants!",
    "🧄 Add garlic to your dishes for immunity!",
    "🍫 Enjoy dark chocolate in moderation!",
    "👟 Wear comfortable shoes when walking!",
    "📚 Read for at least 15 minutes a day!",
    "🎨 Do something creative to relax your mind!",
    "🧺 Keep your living space tidy for a clear mind!",
    "🛏️ Make your bed every morning to start fresh!",
    "🍠 Include sweet potatoes for a nutritious boost!",
    "🦶 Stand up and stretch every hour!"
];

// Stickers 🎉
const stickers = ["🌟", "🍭", "🎀", "🍓", "🦋"];
let earnedStickers = 0;

// Function to get a random tip
function getTip() {
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    document.getElementById("tip-text").innerText = randomTip;
    addSticker();
}

// Types of people tasks
const tasksData = {
    fat: ["🥗 Eat veggies", "🚶‍♂️ Walk 10 min", "💧 Drink water"],
    highSugar: ["🍓 Eat fruits", "🧘‍♀️ Stretch 5 min", "🚫 Avoid candy"],
    diabetes: ["🥗 Fiber-rich meal", "💧 Drink water", "🚶‍♂️ Walk 15 min"],
    sick: ["😴 Rest well", "🍵 Drink tea", "🧼 Wash hands"],
    muscles: ["🏋️‍♀️ 15 squats", "💪 10 push-ups", "🦵 Leg lifts 20x"]
};

// Stickers for each type
const typeStickers = {
    fat: "🥗",
    highSugar: "🍬",
    diabetes: "🩺",
    sick: "🤒",
    muscles: "💪"
};

// Show tasks when clicking a type
function showTasks(type) {
    const taskSection = document.getElementById("task-section");
    const taskList = document.getElementById("task-list");
    const taskTitle = document.getElementById("task-title");

    taskTitle.innerText = `${type.charAt(0).toUpperCase() + type.slice(1)} Tasks`;
    taskList.innerHTML = "";

    tasksData[type].forEach(task => {
        const li = document.createElement("li");
        li.innerText = task;
        li.onclick = () => completeTask(li, type);
        taskList.appendChild(li);
    });

    taskSection.style.display = "block";
}

// Complete task and give sticker
function completeTask(taskElement, type) {
    if (!taskElement.classList.contains("done")) {
        taskElement.classList.add("done");
        taskElement.style.textDecoration = "line-through";
        addTypeSticker(type);
    }
}

// Add sticker for type
function addTypeSticker(type) {
    const stickerContainer = document.getElementById("sticker-container");
    const existingStickers = Array.from(stickerContainer.children).map(s => s.innerText);
    if (!existingStickers.includes(typeStickers[type])) {
        const sticker = document.createElement("span");
        sticker.className = "sticker";
        sticker.innerText = typeStickers[type];
        stickerContainer.appendChild(sticker);
        earnedStickers++;

        if (earnedStickers === Object.keys(typeStickers).length + 1) { // +1 for tips box
            alert("🌟 Congrats! You completed all tasks! 🌟");
        }
    }
}
