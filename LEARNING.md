# Learning React with Vite

Welcome to your first React application! This project was created using **Vite**, a super-fast frontend build tool.

## 🚀 Why Vite?
Vite (French for "quick") is much faster than older tools like "Create React App". It starts the development server instantly and updates your changes in milliseconds using Hot Module Replacement (HMR).

## 📂 Project Structure

Here are the key files you should know:

### 1. `index.html` (in the root)
This is the entry point of your specific web page.
- Look for `<div id="root"></div>`. This is where your React app will "mount" or attach itself.
- It links to `/src/main.jsx`, which kickstarts the React logic.

### 2. `src/main.jsx`
The JavaScript entry point.
- It triggers `ReactDOM.createRoot...`
- It basically says: "Find the element with ID 'root' and render our main app inside it."

### 3. `src/App.jsx`
This is your main **Component**.
- A Component is just a JavaScript function that returns UI (HTML-like syntax called **JSX**).
- You can build other components (like `Header`, `Footer`, `Button`) and import them here.

### 4. `package.json`
- Lists your dependencies (like `react`, `react-dom`).
- Contains scripts:
    - `npm run dev`: Starts the local dev server (use this to code!).
    - `npm run build`: Bundles the app for production deployment.

## ⚛️ React Basics Explained

### JSX (JavaScript XML)
It looks like HTML, but it's JavaScript!
```jsx
// formatted as HTML, but works in JS
return <h1>Hello World</h1>;
```
You can use JavaScript variables inside `{ curly braces }`:
```jsx
const name = "Amit";
return <h1>Hello, {name}!</h1>;
```

### Components
Building blocks of React. Always start with a **Capital Letter**.
```jsx
function Welcome() {
  return <h1>Welcome to React</h1>;
}
```

### State (`useState`)
How React remembers things. If standard variables change, the UI doesn't update. If **State** changes, React re-renders the component to show the new data.
```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0); // 0 is initial value

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
```

## 🛠 Next Steps
1. Open a terminal in this folder.
2. Run `npm run dev`.
3. Open the link to see your app!
4. Edit `src/App.jsx` and see changes instantly.
