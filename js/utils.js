const Utils = {
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    formatDate(date) {
        if (!date) return "No due date";
        const d = new Date(date);
        return d.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    },

    isOverdue(date) {
        if (!date) return false;
        const today = new Date();
        const due = new Date(date);
        return due < today.setHours(0, 0, 0, 0);
    },

    clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }
};