import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import AllTasks from "./pages/AllTasks";
import CompletedTasks from "./pages/CompletedTasks";
import ImportantTasks from "./pages/ImportantTasks";
import CalendarPage from "./pages/CalendarPage";

import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<MainLayout />}
        >
          <Route
            index
            element={<AllTasks />}
          />

          <Route
            path="/tasks"
            element={<AllTasks />}
          />

          <Route
            path="/completed"
            element={<CompletedTasks />}
          />

          <Route
            path="/important"
            element={<ImportantTasks />}
          />

          <Route
            path="/calendar"
            element={<CalendarPage />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;