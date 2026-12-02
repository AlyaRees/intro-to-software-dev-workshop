interface Employee {
  name :string,
  specialisation : string,
  experienceLevel: string,
    teamName: string,
    project: string,
    readyForPromotion: string,
    employementStatus: string
}

async function displayData(): Promise<void> {
  console.log('main.js is running');

  const grid = document.querySelector<HTMLElement>('.grid');
  if (!grid) {
    console.error('No element with class "grid" found');
    return;
  }

  const response = await fetch('employees-data.json');
  console.log('fetch status:', response.status);

  const employees: Employee[] = await response.json();
  console.log('items loaded:', employees);

  for (const employee of employees) {
    const button = document.createElement('button');
    button.textContent = employee.specialisation;
    grid.appendChild(button);
  }
}

displayData().catch(error => console.error('Loading the data failed:', error));