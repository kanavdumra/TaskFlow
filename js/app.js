document.addEventListener("DOMContentLoaded", () => {
    const taskManager = new TaskManager();
    const ui = new UI(taskManager);

    ui.render();
});