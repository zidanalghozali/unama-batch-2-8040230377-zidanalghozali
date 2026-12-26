import { memo } from "react";

const TaskItem = memo(function TaskItem({ task, onToggle }) {
    return (
        <article className={`task-item ${task.selesai ? "completed" : ""}`}>
            <div>
                <h3>{task.judul}</h3>
                <span>{task.selesai ? "Selesai" : "Belum selesai"}</span>
            </div>

            <button
                type="button"
                className="status-button"
                onClick={() => onToggle(task.id)}
            >
                {task.selesai ? "Batalkan" : "Selesaikan"}
            </button>
        </article>
    );
});

export default TaskItem;