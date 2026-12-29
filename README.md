# 🍽️ Swiggy Campus – Student Meal Platform

An interactive student-focused meal planning and campus food management prototype.

## 📌 Project Overview

Swiggy Campus is a student hackathon project that explores affordable and convenient campus food experiences.

The prototype brings together meal customization, subscription plans, nutrition tracking, order management, and kitchen operations in a simple web interface.

It demonstrates how students can explore meal options, manage food budgets, schedule meals, and track sample orders.

## ✨ Key Features

- **Student Dashboard:** Overview of meal plans, credits, and activities.
- **Meal Builder:** Customize meals and calculate prices.
- **Meal Subscriptions:** Explore different subscription plans.
- **Health & Nutrition:** View illustrative nutritional information.
- **Order Management:** Track sample meal orders and their status.
- **Kitchen Management:** Demonstrate kitchen order preparation workflows.
- **MCP Lab:** Explore simulated restaurant search, menu, and cart interactions.
- **Local Storage:** Store prototype data in the browser.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Styling and user interface |
| JavaScript | Application logic and interactions |
| Browser LocalStorage | Local data persistence |
| Node.js | Running the test script |
| Node.js `fs`, `vm`, `assert` | Testing with built-in modules |

### Architecture

The current project is a client-side web prototype.

- No production backend is included.
- No external database is connected.
- No live AI integration has been identified in the available code.
- MCP interactions are simulated rather than connected to a live MCP server.

## 📂 Project Structure

```text
Swiggy-Campus/
│
├── dist/
│   ├── index.html
│   ├── app.js
│   ├── style.css
│   └── assets/
│       └── campus-meal.png
│
├── test-prototype.cjs
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/praveen-3208/Swiggy-Campus.git
```

### 2. Navigate to the project directory

```bash
cd Swiggy-Campus
```

### 3. Run the application

Open `dist/index.html` directly in a web browser.

Alternatively, use the Live Server extension in Visual Studio Code.

### 4. Run the tests

Install Node.js and execute:

```bash
node test-prototype.cjs
```

The test script checks application screen rendering, meal pricing, scheduling, kitchen preparation, consumed meal status, mock MCP interactions, and vegetarian budget planning.

## 🧪 Testing

The prototype includes automated checks for:

- Rendering of all seven application screens.
- Meal quantity and pricing calculations.
- Meal scheduling.
- Kitchen preparation status progression.
- Consumed meal status.
- Mock restaurant search, menu, and cart interactions.
- Vegetarian meal planning within a budget.

## 🔮 Future Enhancements

- Backend API integration.
- Student authentication.
- External database integration.
- Real-time restaurant and menu integration.
- Online payment integration.
- Live order tracking.
- Real MCP server integration.
- AI-powered personalized meal recommendations.

## ⚠️ Current Limitations

- The available repository contains the built frontend files and test script.
- No production backend or external database is connected.
- Restaurant and MCP interactions are simulated.
- Real payments and deliveries are not supported.
- Prices and nutrition values are illustrative.
- Prototype data is stored locally in the browser.

## 👥 Team and Contributions

This project was developed as a team project.

- **PRITHIV S.:** Original project contributor and GitHub project owner.
- **Praveen:** GitHub repository setup, publishing, README documentation, and project presentation.

## 🙏 Credits

This repository is published by Praveen with permission from the original project creator.

## 📄 Disclaimer

Swiggy Campus is an independent student hackathon concept developed for educational and demonstration purposes. It is not an official Swiggy product and is not affiliated with or endorsed by Swiggy.

All restaurant examples, prices, nutrition estimates, and subscription activities are illustrative.

---

**Building smarter, affordable, and convenient campus food experiences.**