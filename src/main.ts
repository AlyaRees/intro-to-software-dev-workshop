interface Item {
  id: number;
  label: string;
}

async function init(): Promise<void> {
  const grid = document.querySelector<HTMLElement>('.grid');
  if (!grid) return;

  try {
    const response = await fetch('items.json');
    if (!response.ok) throw new Error(`Status ${response.status}`);
    const items: Item[] = await response.json();

    for (const item of items) {
      const button = document.createElement('button');
      button.textContent = item.label;
      grid.appendChild(button);
    }
  } catch (error) {
    grid.textContent = 'Could not load the data.';
    console.error(error);
  }
}

init();