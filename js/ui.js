class UI {
    constructor(taskManager) {
        this.taskManager = taskManager;

        this.taskContainer = document.getElementById("taskContainer");
        this.form = document.getElementById("taskForm");

        this.bindEvents();
        this.render();
    }

    bindEvents() {
        this.form.addEventListener("submit", (e) => {
            e.preventDefault();
            this.handleAddTask();
        });

        document.getElementById("searchInput").addEventListener("input", () => {
            this.render();
        });

        document.getElementById("filterTasks").addEventListener("change", () => {
            this.render();
        });

        document.getElementById("sortTasks").addEventListener("change", () => {
            this.render();
        });
    }

    handleAddTask() {
        const title = document.getElementById("title").value.trim();
        const description = document.getElementById("description").value.trim();
        const dueDate = document.getElementById("dueDate").value;
        const priority = document.getElementById("priority").value;

        if (!title) return;

        const task = {
            id: Utils.generateId(),
            title,
            description,
            dueDate,
            priority,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.taskManager.addTask(task);
        this.form.reset();
        this.render();
    }

    getFilteredTasks(tasks) {
        const search = document.getElementById("searchInput").value.toLowerCase();
        const filter = document.getElementById("filterTasks").value;
        const sort = document.getElementById("sortTasks").value;

        let filtered = [...tasks];

        // search
        if (search) {
            filtered = filtered.filter(t =>
                t.title.toLowerCase().includes(search)
            );
        }

        // filter
        switch (filter) {
            case "completed":
                filtered = filtered.filter(t => t.completed);
                break;
            case "pending":
                filtered = filtered.filter(t => !t.completed);
                break;
            case "high":
                filtered = filtered.filter(t => t.priority === "High");
                break;
            case "medium":
                filtered = filtered.filter(t => t.priority === "Medium");
                break;
            case "low":
                filtered = filtered.filter(t => t.priority === "Low");
                break;
        }

        // sort
        if (sort === "alphabetical") {
            filtered.sort((a, b) => a.title.localeCompare(b.title));
        } else if (sort === "date") {
            filtered.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
        } else if (sort === "priority") {
            const order = { High: 1, Medium: 2, Low: 3 };
            filtered.sort((a, b) => order[a.priority] - order[b.priority]);
        }

        return filtered;
    }

    renderStats() {
        const stats = this.taskManager.getStats();

        document.getElementById("totalTasks").textContent = stats.total;
        document.getElementById("completedTasks").textContent = stats.completed;
        document.getElementById("pendingTasks").textContent = stats.pending;
        document.getElementById("highPriorityTasks").textContent = stats.high;

        const percent = stats.total === 0
            ? 0
            : Math.round((stats.completed / stats.total) * 100);

        document.getElementById("progressText").textContent = `${percent}% Completed`;
        document.getElementById("progressFill").style.width = `${percent}%`;
    }

    createTaskCard(task) {
        const card = document.createElement("div");
        card.className = `task-card 
            ${task.completed ? "completed" : "pending"} 
            ${task.priority.toLowerCase()}-priority`;

        card.innerHTML = `
            <div class="task-top">
                <div>
                    <div class="task-title">${task.title}</div>
                    <div class="task-description">${task.description || ""}</div>

                    <div class="task-meta">
                        <span class="priority-${task.priority.toLowerCase()}">
                            ${task.priority} Priority
                        </span>

                        <span class="${task.completed ? "completed-badge" : "pending-badge"}">
                            ${task.completed ? "Completed" : "Pending"}
                        </span>

                        <span>
                            Due: ${Utils.formatDate(task.dueDate)}
                        </span>
                    </div>
                </div>
            </div>

            <div class="task-actions">
                <button class="complete-btn">
                    ${task.completed ? "Undo" : "Complete"}
                </button>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;

        // actions
        const [completeBtn, editBtn, deleteBtn] =
            card.querySelectorAll("button");

        completeBtn.addEventListener("click", () => {
            this.taskManager.toggleComplete(task.id);
            this.render();
        });

        deleteBtn.addEventListener("click", () => {
            this.taskManager.deleteTask(task.id);
            this.render();
        });

        editBtn.addEventListener("click", () => {
            this.editTask(task);
        });

        return card;
    }

    editTask(task) {
        document.getElementById("title").value = task.title;
        document.getElementById("description").value = task.description;
        document.getElementById("dueDate").value = task.dueDate;
        document.getElementById("priority").value = task.priority;

        this.taskManager.deleteTask(task.id);
        this.render();
    }

    render() {
        const tasks = this.taskManager.getAllTasks();
        const filtered = this.getFilteredTasks(tasks);

        this.taskContainer.innerHTML = "";

        if (filtered.length === 0) {
            this.taskContainer.innerHTML = `
                <div class="empty-state">
                    <h3>No Tasks Found</h3>
                    <p>Try changing filters or add a new task.</p>
                </div>
            `;
            this.renderStats();
            return;
        }

        filtered.forEach(task => {
            this.taskContainer.appendChild(this.createTaskCard(task));
        });

        this.renderStats();
    }
}