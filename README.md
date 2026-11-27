# 🧱 Dev Stack Builder

A personalized developer technology curator built with React + Vite + Tailwind CSS.

> **Live Site:** _Deploy link here_  
> **GitHub Repo:** _Repo link here_

---

## 📖 Description

**Dev Stack Builder** is an interactive web application where developers can explore, compare, and curate their perfect development stack. Browse 15+ technologies across Frontend, Backend, Database, DevOps, and more — add them to your personal stack and manage them effortlessly.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| **React 19** | UI component library |
| **Vite 8** | Build tool & dev server |
| **Tailwind CSS v4** | Utility-first styling |
| **React Toastify** | Toast notifications |
| **JavaScript (ES6+)** | Application logic |

---

## ✨ 3 Key Features

1. **🃏 Interactive Tech Cards** — Browse 15 technologies with icons, difficulty ratings, badges, and categories displayed in a beautiful responsive grid.

2. **📦 Personal Stack Builder** — Add and remove technologies from your personal Dev Stack sidebar with real-time updates and duplicate-prevention warnings.

3. **🔔 Toast Notifications** — Get instant feedback via react-toastify alerts when you add, remove, or try to duplicate a technology in your stack.

---

## ❓ React Questions & Answers

### 1. What is JSX, and why is it used in React?
JSX (JavaScript XML) is a syntax extension that lets you write HTML-like code inside JavaScript. React uses it because it makes writing UI components more readable and intuitive — instead of calling `React.createElement()` manually, you write `<Button>Click me</Button>` and Babel compiles it behind the scenes.

### 2. What is the difference between props and state?
- **Props** are read-only values passed from a parent component to a child component — the child cannot change them.
- **State** is data managed inside a component itself that can change over time (using `useState`), and when it changes, the component re-renders.

### 3. What does the `useState` hook do, and where did you use it in this project?
`useState` lets a functional component hold and update its own data. When the state value changes, React re-renders the component. In this project I used it for:
- `technologies` — stores the list fetched from JSON
- `stack` — stores the user's selected tech items
- `loading` — tracks whether the data is still being fetched
- `menuOpen` — controls the mobile hamburger menu toggle

### 4. What does the `useEffect` hook do, and why did you need it to load the JSON data?
`useEffect` runs side effects after a component renders. I needed it to fetch the `technologies.json` file because data fetching is a side effect that shouldn't happen during rendering — it fires once after the initial render (with an empty dependency array `[]`), loads the data, and then updates state.

### 5. Why does every item in a `.map()` list need a unique `key` prop?
React uses keys to track which items in a list changed, were added, or removed. Without unique keys, React re-renders the entire list on every update. With keys (like `tech.id`), it surgically updates only the changed items, making re-renders faster and preventing UI bugs.

### 6. What is conditional rendering? Show one place you used it.
Conditional rendering means showing different UI based on a condition. For example, in the **YourStack** sidebar:
```jsx
{stack.length === 0 ? (
  <p>No technologies added yet</p>
) : (
  stack.map((tech) => <StackItem key={tech.id} tech={tech} />)
)}
```
When the stack is empty it shows an empty-state message; otherwise it lists the selected items.

### 7. How do you pass data from a parent to a child, and how does a child send something back?
- **Parent → Child:** via **props** — `<TechCard tech={tech} onAdd={handleAdd} />`
- **Child → Parent:** via a **callback function** passed as a prop — when the user clicks "Add to Stack" inside `TechCard`, it calls `onAdd(tech)`, which is the parent's `handleAddToStack` function. This lets the child notify the parent without touching parent state directly.

---

*Built with ❤️ for Programming Hero Assignment 05*
