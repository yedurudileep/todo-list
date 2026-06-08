import { useState } from "react";

import Calendar from "react-calendar";

import { useTasks } from "../context/TaskContext";

import "./CalendarPage.css";

const CalendarPage = () => {
  const [date, setDate] = useState(
    new Date()
  );

  const { tasks } = useTasks();

  // Filter tasks with due dates
  const tasksWithDates = tasks.filter(
    (task) => task.dueDate
  );

  return (
    <div>
      <h1 className="page-title">
        Calendar
      </h1>

      <div className="calendar-container glass-card">

        {/* Calendar */}

        <Calendar
          onChange={setDate}
          value={date}
        />

        {/* Tasks */}

        <div className="calendar-tasks">
          <h2>Tasks With Due Dates</h2>

          {tasksWithDates.length === 0 ? (
            <p>No scheduled tasks</p>
          ) : (
            tasksWithDates.map((task) => (
              <div
                key={task.id}
                className="calendar-task"
              >
                <h3>{task.title}</h3>

                <p>{task.description}</p>

                <span>
                  {task.dueDate}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;