class TaskManager {
    constructor() {
        this.tasks = Storage.getTasks();
    }

    getAllTasks() {
        return this.tasks;
    }

    addTask(task) {
        this.tasks.push(task);
        this.sync();
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.sync();
    }

    toggleComplete(id) {
        this.tasks = this.tasks.map(task => {
            if (task.id === id) {
                task.completed = !task.completed;
            }
            return task;
        });
        this.sync();
    }

    updateTask(id, updatedData) {
        this.tasks = this.tasks.map(task => {
            if (task.id === id) {
                return { ...task, ...updatedData };
            }
            return task;
        });
        this.sync();
    }

    getStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const pending = total - completed;
        const high = this.tasks.filter(t => t.priority === "High").length;

        return { total, completed, pending, high };
    }

    sync() {
        Storage.saveTasks(this.tasks);
    }
}