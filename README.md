# Task Manager (Trello Lite)

A lightweight task management application built with React.js, featuring drag-and-drop functionality, dark mode, and persistent storage.

##  Features

### Core Features
- ✅ **Add, Edit, Delete Tasks** - Full CRUD operations for task management
- ✅ **Drag & Drop** - Move tasks between columns (To Do → In Progress → Done)
- ✅ **Persistent Storage** - All data saved to localStorage
- ✅ **Task Count Display** - Real-time count of tasks per column

### Bonus Features
- ✅ **Priority Levels** - Categorize tasks as High, Medium, or Low priority
- ✅ **Dark/Light Mode** - Toggle between themes with preference saved
- ✅ **Responsive Design** - Works seamlessly on desktop and mobile devices
- ✅ **Color-Coded Priority** - Visual indicators for task importance

##  Packages Used

- **react** (^18.2.0) - Core React library
- **react-dom** (^18.2.0) - React DOM rendering
- **react-scripts** (5.0.1) - Create React App build tools
- **lucide-react** (^0.263.1) - Modern icon library for UI elements
- **tailwindcss** (^3.3.0) - Utility-first CSS framework for styling
- **autoprefixer** (^10.4.14) - PostCSS plugin for vendor prefixes
- **postcss** (^8.4.24) - CSS transformation tool

##  Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Extract the project** (if received as ZIP) or **clone the repository**:
```bash
cd task-manager-trello-lite
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm start
```

4. **Open your browser** and navigate to:
```
http://localhost:3000
```

The application will automatically reload when you make changes.

### Build for Production
```bash
npm run build
```

This creates an optimized production build in the `build` folder.

##  Component Structure
```
src/
├── App.js          (Main TaskManager component)
├── index.js        (Entry point)
├── index.css       (Tailwind imports & global styles)
public/
└── index.html      (HTML template)
```

### Architecture Overview

**TaskManager Component** (Main Component)

The application uses a single-component architecture for simplicity and ease of evaluation.

**State Management**:
- `tasks`: Object containing three arrays (todo, inProgress, done)
  - Each task has: id, title, description, priority, createdAt
- `darkMode`: Boolean for theme toggle
- `formData`: Object for add/edit form inputs (title, description, priority)
- `draggedTask` & `draggedFrom`: Track drag-and-drop operations
- `showAddModal`: Controls modal visibility
- `editingTask`: Stores task being edited
- `currentColumn`: Tracks which column to add task to

**Key Functions**:
- `handleAddTask()` - Creates new task with unique ID and adds to selected column
- `handleEditTask()` - Updates existing task properties in place
- `handleDeleteTask()` - Removes task from specified column
- `handleDragStart()`, `handleDragOver()`, `handleDrop()` - Manage HTML5 drag-and-drop
- `openAddModal()`, `openEditModal()` - Control modal state for add/edit operations
- `resetForm()` - Clears form data and closes modal

**Sub-Components** (Defined within TaskManager):
- **Column**: Renders each status column with header, count, and add button
  - Props: title, columnKey, tasks
  - Handles drop events for drag-and-drop
- **TaskCard**: Individual task card with drag functionality
  - Props: task, column
  - Includes edit/delete buttons and priority badge

### Data Persistence Strategy

**localStorage Implementation**:
- **Key**: `tasks` - Stores entire tasks object as JSON
- **Key**: `darkMode` - Stores theme preference as boolean
- **Auto-save**: useEffect hooks automatically save on state changes
- **Auto-load**: Data restored on component mount

**Benefits**:
- No backend required
- Instant save/load
- Persists across browser sessions
- Works offline

### Design Decisions

1. **Native HTML5 Drag & Drop**:
   - Simpler implementation than external libraries
   - No additional bundle size
   - Full control over drag behavior
   - Browser-native performance

2. **Single Component Architecture**:
   - All logic in one file for easier evaluation
   - Reduced complexity for a small application
   - Can be easily refactored into separate components if needed

3. **Tailwind CSS**:
   - Rapid UI development with utility classes
   - Responsive by default
   - Built-in dark mode support
   - No custom CSS files needed

4. **Priority Color Coding**:
   - High = Red (urgent attention)
   - Medium = Yellow (moderate priority)
   - Low = Green (can wait)
   - Provides instant visual feedback

5. **Modal for Add/Edit**:
   - Same form for both operations (DRY principle)
   - Centered overlay for focus
   - Click outside or Cancel to dismiss

##  Usage Guide

### Adding a Task
1. Click the `+` button in any column header
2. Fill in the task title (required)
3. Optionally add description and select priority
4. Click "Add Task"

### Editing a Task
1. Click the pencil icon on any task card
2. Modify the task details
3. Click "Update Task"

### Deleting a Task
1. Click the trash icon on any task card
2. Task is immediately removed (no confirmation)

### Moving Tasks
1. Click and drag any task card
2. Drop it into another column
3. Task automatically moves between statuses

### Dark Mode
1. Click the moon/sun icon in the top-right corner
2. Theme preference is saved automatically

##  Data Flow
```
User Action 
    ↓
State Update (React useState)
    ↓
localStorage Save (useEffect)
    ↓
UI Re-render
    
On Page Load:
    ↓
localStorage Load
    ↓
State Initialization
    ↓
UI Render
```

##  Browser Compatibility

Tested and working on:
- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

##  Testing

The application has been manually tested for:
- ✅ Add task to all three columns
- ✅ Edit task details and priority
- ✅ Delete tasks
- ✅ Drag and drop between columns
- ✅ localStorage persistence (refresh page)
- ✅ Dark mode toggle and persistence
- ✅ Empty state handling
- ✅ Form validation (title required)
- ✅ Responsive design on mobile

## 👨 Developer Notes

**Development Details**:
- **Time Taken**: Approximately 2.5 hours
- **Approach**: Component-first design with emphasis on user experience
- **Code Style**: Clean, well-commented, and maintainable
- **Best Practices**: 
  - Descriptive variable names
  - Reusable components
  - Consistent formatting
  - Proper state management

**Potential Improvements** (if more time):
- Add task filtering by priority
- Implement task search functionality
- Add due dates to tasks
- Create separate component files
- Add unit tests with Jest
- Implement undo/redo functionality
- Add task sorting within columns
- Export/import tasks as JSON

##  Skills Demonstrated

✅ **React Fundamentals**: Hooks (useState, useEffect), component composition
✅ **State Management**: Complex state updates, derived state
✅ **Event Handling**: onClick, onChange, drag events
✅ **Data Persistence**: localStorage API usage
✅ **Drag & Drop**: HTML5 Drag and Drop API
✅ **Responsive Design**: Mobile-first approach with Tailwind
✅ **Dark Mode**: Theme implementation with preference storage
✅ **Form Handling**: Controlled components, validation
✅ **Clean Code**: Readable, maintainable, well-structured

##  Known Limitations

- No backend/database (localStorage only)
- localStorage is limited to ~5-10MB
- No multi-user support
- No authentication
- Tasks are browser-specific (not synced across devices)

##  Submission Information

**Developed by**: Ravindra Jadhav
**Date**: December 26, 2024
**Task**: Task Manager (Trello Lite) - Option 1
**Duration**: 2.5 hours
**Company**: Sublime Technocorp

## 📧 Contact

For any questions or clarifications about this project, please contact:
- Email: rjadha757@gmail.com
- 

---

**Thank you for reviewing my submission!** # task-manager-trello-lite
