import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./layout";
import TaskPage from "./task";
import { RegisterForm } from "./register";
import { LoginForm } from "./login";
import ApplyTaskPage from "./dashboards/apply";
import { TaskApplications } from "./dashboards/task-application";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<TaskPage />} />
          <Route path="task/:id" element={<ApplyTaskPage />} />
          <Route path="task/:id/applications" element={<TaskApplications />} />
        </Route>
        <Route path="register" element={<RegisterForm />} />
        <Route path="login" element={<LoginForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
