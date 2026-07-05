// Global Helper Utilities for LocalStorage State Management
const BusSys = {
    save: (key, data) => localStorage.setItem(`bts_${key}`, JSON.stringify(data)),
    get: (key) => JSON.parse(localStorage.getItem(`bts_${key}`)),
    clear: (key) => localStorage.removeItem(`bts_${key}`)
};