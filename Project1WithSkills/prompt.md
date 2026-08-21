## Context

I need a **Personal Task Tracker** web application.

The application should allow users to:

- Create tasks.
- View existing tasks.
- Change the status of tasks.
- Filter tasks by status.
- Persist task data in a SQLite database.

## Skill Usage

Use the **`frontend-design` skill** while implementing this application.

Before writing the implementation:

1. Load and follow the instructions provided by the skill.
2. Use the skill's recommended patterns, conventions, and workflow where applicable.
3. Use the skill to guide the implementation rather than ignoring its instructions.
4. If the skill conflicts with any explicit requirement in this prompt, the requirements in this prompt take precedence.
5. Do not use any other skills unless they are required by `frontend-design `.

## Application Requirements

When the application is launched, display a main page containing two buttons:

- **Add New Task**
- **View Tasks**

### Add New Task

When the user clicks **Add New Task**, navigate to a task creation form.

The form must contain:

- A label and textbox for **Task Name**.
- A label and textbox/textarea for **Task Description**.
- A **Submit** button.
- A **Back** button that returns to the main page.

Validation requirements:

- Task Name is required.
- Task Description is required.
- The Submit button must remain disabled while either field is empty.

When the user clicks **Submit**:

- Save the task to a SQLite database.
- Set the initial task status to **Not Started**.
- After a successful save, provide appropriate feedback to the user.

### View Tasks

When the user clicks **View Tasks**, navigate to a View Tasks page.

Display all tasks in a table.

The table must contain these columns:

- **Task Name**
- **Status**

For each task, allow the user to change the status to one of:

- Not Started
- In Progress
- Done

Provide a **Submit/Save** button that persists status changes to the SQLite database.

### Status Filtering

On the View Tasks page, users must be able to filter tasks by **Status**.

Provide a dropdown filter similar to an Excel column filter with options such as:

- All
- Not Started
- In Progress
- Done

Changing the filter should update the displayed task list appropriately.

## Technical Requirements

Use:

- **ANGULARJS**
- **HTML**
- **CSS**
- **JavaScript**
- **SQLite**

Keep the frontend code separated into:

- `index.html` — application markup
- `style.css` — application styling
- `app.js` — AngularJS application logic

SQLite cannot be accessed directly from browser-side AngularJS, so create the minimal backend/server-side implementation required to interact with the SQLite database.

Keep backend code separate from the three frontend files.

## Database

Create a SQLite database containing a tasks table.

At minimum, each task should contain:

- `id`
- `task_name`
- `task_description`
- `status`

Use appropriate primary keys and sensible data types.

Valid status values are:

- `Not Started`
- `In Progress`
- `Done`

## Implementation Expectations

Implement the complete working application.

Do not only provide sample snippets or pseudocode.

Create all required files and code so the application can be run locally.

Keep the implementation simple and avoid unnecessary frameworks or dependencies beyond what is needed for AngularJS, the backend, and SQLite.

After implementation:

1. Show the files that were created.
2. Explain how to install any required dependencies.
3. Explain how to initialize the SQLite database.
4. Explain how to launch the application locally.
5. Verify that creating tasks, viewing tasks, changing task status, and filtering by status all work.
