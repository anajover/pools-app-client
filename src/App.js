import "./App.css";
import { Routes, Route } from "react-router";

// pages
import Home from './pages/Home';
import PoolList from './pages/pools/PoolList';
import PoolDetails from './pages/pools/PoolDetails';
import PoolEdit from './pages/pools/PoolEdit';
import WorkerList from "./pages/workers/WorkerList";
import WorkerDetails from "./pages/workers/WorkerDetails";
import WorkerEdit from "./pages/workers/WorkerEdit";
import CustomerList from "./pages/customers/CustomerList";
import CustomerDetails from "./pages/customers/CustomerDetails";
import CustomerEdit from "./pages/customers/CustomerEdit";
import Error from './pages/Error';
import NotFound from './pages/NotFound';

// components
import Navbar from "./components/Navbar"
import Signup from "./pages/auth/Signup";
import Login from "./pages/auth/Login";
import CalendarForm from "./components/CalendarForm";

// auth
import IsPrivate from "./components/IsPrivate";
import TaskList from "./pages/task/TaskList";
import TaskDetails from "./pages/task/TaskDetails";
import TaskEdit from "./pages/task/TaskEdit";
import AddPool from "./components/AddPool";

function App() {
  return (
    <div className="App">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pools" element={<IsPrivate><PoolList /></IsPrivate>} />
        <Route path="/pools/:id/details" element={<IsPrivate><PoolDetails /></IsPrivate>} />
        <Route path="/pools/:id/edit" element={<IsPrivate><PoolEdit /></IsPrivate>} />

        <Route path="/workers" element={<IsPrivate><WorkerList /></IsPrivate>} />
        <Route path="/workers/:id/details" element={<IsPrivate><WorkerDetails /></IsPrivate>} />
        <Route path="/workers/:id/edit" element={<IsPrivate><WorkerEdit /></IsPrivate>} />

        <Route path="/customers" element={<IsPrivate><CustomerList /></IsPrivate>} />
        <Route path="/customers/:id/details" element={<IsPrivate><CustomerDetails /></IsPrivate>} />
        <Route path="/customers/:id/edit" element={<IsPrivate><CustomerEdit /></IsPrivate>} />

        <Route path="/tasks" element={<IsPrivate><TaskList /></IsPrivate>} />
        <Route path="/tasks/:id/details" element={<IsPrivate><TaskDetails /></IsPrivate>} />
        <Route path="/tasks/:id/edit" element={<IsPrivate><TaskEdit /></IsPrivate>} />

        <Route path="/calendar" element={<IsPrivate><CalendarForm /></IsPrivate>} />

        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* error FE routes */}
        <Route path="/error" element={<Error />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
