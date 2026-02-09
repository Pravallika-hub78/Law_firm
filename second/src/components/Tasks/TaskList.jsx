import React from "react";
import { taskStyles } from "../../styles/Tasks/taskStyles";

export default function TaskList({ tasks, onSelectTask, onEditTask }) {
  return (
    <div style={taskStyles.card}>
      <h3 style={taskStyles.cardTitle}>Task List</h3>

      <div style={{ overflowX: "auto" }}>
        <table style={taskStyles.table}>
          <thead>
            <tr style={taskStyles.tableHeaderRow}>
              <th style={taskStyles.th}>Title</th>
              <th style={taskStyles.th}>Case</th>
              <th style={taskStyles.th}>Assigned To</th>
              <th style={taskStyles.th}>Due date</th>
              <th style={taskStyles.th}>Priority</th>
              <th style={taskStyles.th}>Status</th>
              <th style={taskStyles.th}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task, index) => (
              <tr
                key={index}
                style={taskStyles.tr}
                onClick={() => onSelectTask(task)}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#020617")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                <td style={taskStyles.td}>{task.title}</td>
                <td style={taskStyles.td}>{task.case}</td>
                <td style={taskStyles.td}>{task.assignedTo}</td>

                <td style={taskStyles.td}>{task.user}</td>

                <td style={taskStyles.td}>
                  <span
                    style={{
                      ...taskStyles.badge,
                      ...(task.priority === "high"
                        ? taskStyles.badgeHigh
                        : task.priority === "medium"
                        ? taskStyles.badgeMedium
                        : taskStyles.badgeLow),
                    }}
                  >
                    {task.priority}
                  </span>
                </td>

                <td style={taskStyles.td}>
                  <button
                    style={taskStyles.editBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditTask(e, index);
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.background = "#2a3750")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.background = "#1e293b")
                    }
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
