const Storage = {
    key: "taskflow_tasks",

    getTasks() {
        const data = localStorage.getItem(this.key);
        return data ? JSON.parse(data) : [];
    },

    saveTasks(tasks) {
        localStorage.setItem(this.key, JSON.stringify(tasks));
    },

    clearTasks() {
        localStorage.removeItem(this.key);
    }
};