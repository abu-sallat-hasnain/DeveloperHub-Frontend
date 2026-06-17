import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import CreateBook from "./pages/CreateBook";
import ShowBook from "./pages/ShowBook";
import UpdateBook from "./pages/UpdateBook";

function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/create"
        element={<CreateBook />}
      />

      <Route
        path="/books/:id"
        element={<ShowBook />}
      />

      <Route
        path="/edit/:id"
        element={<UpdateBook />}
      />

    </Routes>
  );
}

export default App;