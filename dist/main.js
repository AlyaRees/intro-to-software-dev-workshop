"use strict";
async function init() {
    console.log('main.js is running');
    const grid = document.querySelector('.grid');
    if (!grid) {
        console.error('No element with class "grid" found');
        return;
    }
    const response = await fetch('employees-data.json');
    console.log('fetch status:', response.status);
    const items = await response.json();
    console.log('items loaded:', items);
    for (const item of items) {
        const button = document.createElement('button');
        button.textContent = item.specialisation;
        grid.appendChild(button);
    }
}
init().catch(error => console.error('init failed:', error));
