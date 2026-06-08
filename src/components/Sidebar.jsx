import { NavLink } from "react-router-dom";

import {
  FaTasks,
  FaCheckCircle,
  FaStar,
  FaCalendar,
} from "react-icons/fa";

import "./Sidebar.css";

const Sidebar = () => {
  return (
    <aside className="sidebar glass-card">
      <h2 className="logo">TaskFlow</h2>

      <nav>
       

        <NavLink to="/tasks">
          <FaTasks />
          All Tasks
        </NavLink>

        <NavLink to="/completed">
          <FaCheckCircle />
          Completed
        </NavLink>

        <NavLink to="/important">
          <FaStar />
          Important
        </NavLink>

        <NavLink to="/calendar">
          <FaCalendar />
          Calendar
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;