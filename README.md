# Kanban Board Using JavaScript

A simple Kanban board built with HTML, CSS, and JavaScript. It lets users add tasks and move task cards between columns using drag and drop.

## Features

- Add new tasks to the **TO DO** column
- Drag task cards between columns
- Visual feedback while dragging cards
- Three default workflow columns:
  - **TO DO**
  - **In Progress**
  - **DONE**
- Built with plain JavaScript, no external libraries

## Tech Stack

- HTML
- CSS
- JavaScript

## Project Structure

```text
Kanban Board/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run

1. Clone the repository:

```bash
git clone <your-repository-url>
```

2. Open the project folder:

```bash
cd <project-folder>
```

3. Open `index.html` in your browser.

No build step or package installation is required.

## How It Works

Each task card is made draggable using the HTML `draggable` attribute.

When dragging starts, JavaScript stores the card id using the browser's `dataTransfer` API:

```js
e.dataTransfer.setData('text/plain', card.id);
```

When the card is dropped into another column, JavaScript reads that id and moves the matching card into the new container:

```js
const cardId = e.dataTransfer.getData('text/plain');
const draggedCard = document.getElementById(cardId);
container.appendChild(draggedCard);
```

## Future Improvements

- Save tasks in `localStorage`
- Allow deleting tasks
- Allow editing task names
- Prevent adding empty tasks
- Reorder cards within the same column
- Add responsive styling for smaller screens

## License

This project is open source and available under the MIT License.
