# 🌌 Productivity Galaxy

This is a premium, space-themed productivity suite designed to help you organize your life with a futuristic aesthetic. Built with React and TypeScript, it combines powerful task management, focus tools, and performance analytics into a seamless "Glassmorphism" interface.

![Hub](https://img.shields.io/badge/Status-Complete-success?style=for-the-badge&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

---

## ✨ Key Features

- **🚀 Mission Dashboard**: A high-level overview of your completed tasks, total focus hours, and Pomodoro streaks.
- **📋 Task Command Center**: Advanced task management to organize your daily "missions."
- **⏲️ Pomodoro Focus Timer**: Deep work sessions with built-in rest periods to maximize orbit efficiency.
- **🎯 Strategic Goals**: Track long-term objectives and milestones within your galaxy.
- **📝 Quantum Notes**: Quick thought capture and detailed documentation.
- **📊 Performance Analytics**: Visualize your productivity data with dynamic charts and metrics.
- **☁️ Focus Mode**: Instantly collapse the sidebar and distraction elements for pure deep work.
- **🎨 Ethereal UI**: A stunning "Deep Space" theme featuring neon glows, glassmorphism panels, and smooth animations.

---

## 🛠️ Tech Stack

- **Frontend Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: Vanilla CSS with modern variables & Glassmorphism
- **Iconography**: FontAwesome / Custom SVG
- **State Management**: React Context API (Global State)

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18 or higher) installed on your system.

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Raj-shukla-05/Productivity-Hub.git
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`.

---

## 📂 Project Structure

```bash
src/
├── assets/         # Images, background-videos, and static files
├── components/     # Reusable UI components (Sidebar, Timer, etc.)
├── context/        # Global state management (Context API)
├── styles/         # Global styles, variables, and typography
├── views/          # Principal page views (Dashboard, Tasks, Notes, etc.)
├── App.tsx         # Main application entry and routing
└── main.tsx        # React DOM rendering
```

---

## 🌌 Theme Customization

The project uses a centralized CSS variable system in `src/styles/variables.css`. You can easily adjust the neon glows and primary colors:

```css
:root {
  --primary: #a855f7; /* Change this for a new glow color */
  --bg-color: #050816; /* Change this for a different space depth */
}
```

---

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<p align="center">
  Built with 💜 for the Productivity Galaxy.
</p>
