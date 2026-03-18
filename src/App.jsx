import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByValue } from "./slices/counterSlice";
import { toggleTheme } from "./slices/themeSlice";
import { Route, Routes } from "react-router";
import About from "./About";

const App = () => {
  const { count } = useSelector((state) => state.counter);
  const { theme } = useSelector((state) => state.theme);
  const dispatch = useDispatch();

  useEffect(() => {
    document.documentElement.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <>
      <div className="dark">
        <h1>App</h1>
        <h2>Counter {count}</h2>
        <div>
          <button
            style={{ marginRight: "10px" }}
            onClick={() => {
              dispatch(increment());
            }}>
            increment +
          </button>
          <button onClick={() => dispatch(decrement())}>decrement -</button>
          <button onClick={() => dispatch(incrementByValue(10))}>
            inc by value
          </button>
          <button onClick={() => dispatch(toggleTheme())}>Toggle Theme</button>
        </div>
      </div>

      <Routes>
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
};

export default App;
