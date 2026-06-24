# Course Management Dashboard

A modern Angular web application for managing courses in an educational platform. Built with Angular 19 standalone components architecture, featuring full CRUD operations, search, filtering, sorting, and pagination.

## Technologies Used

- **Angular 19** - Latest Angular version with standalone components
- **Angular Router** - Lazy-loaded routes for feature modules
- **Angular Reactive Forms** - With full validation
- **Angular Signals** - For state management and reactivity
- **TypeScript** - Strict mode with interfaces and types
- **CSS** - Clean, responsive design with custom styles (no external UI library)
- **Local Storage** - For data persistence (CRUD operations)

## Features Implemented

### Core Features
- ✅ **Courses List Page** - Table layout with search, filter, sort, and pagination
- ✅ **Add Course Page** - Reactive form with validation
- ✅ **Edit Course Page** - Pre-populated reactive form
- ✅ **Course Details Page** - Read-only view with all course info
- ✅ **Delete Course** - Confirmation modal before deletion
- ✅ **Search** - By course name with debounced input
- ✅ **Filter** - By status (Active, Draft, Archived)
- ✅ **Sorting** - Clickable column headers for any field
- ✅ **Pagination** - 5 items per page with page navigation

### Bonus Features
- ✅ **Pagination**
- ✅ **Sorting** (multi-column)
- ✅ **Confirmation Modal** (reusable)
- ✅ **Toast Notifications** (success, error, info, warning)
- ✅ **Lazy-loaded feature modules** (all course pages are lazy-loaded)
- ✅ **Reusable Table Component** (app-course-table)
- ✅ **Loading Skeleton** (shimmer effect for table/form/card)
- ✅ **Responsive Design** (desktop + mobile)
- ✅ **Clean Folder Structure** (scalable architecture)
- ✅ **Error & Empty States** (handled gracefully)

## Folder Structure

```
src/
├── app/
│   ├── core/
│   │   └── services/
│   │       └── toast.service.ts          # Toast notification service
│   ├── shared/
│   │   └── components/
│   │       ├── confirmation-modal/       # Reusable confirmation dialog
│   │       ├── loading-skeleton/         # Shimmer loading animation
│   │       └── toast/                    # Toast notification component
│   ├── features/
│   │   └── courses/
│   │       ├── models/
│   │       │   └── course.model.ts       # Course interface & types
│   │       ├── services/
│   │       │   └── course.service.ts     # CRUD service (localStorage)
│   │       ├── components/
│   │       │   └── course-table/         # Reusable table component
│   │       └── pages/
│   │           ├── course-list/          # List page with search/filter/sort
│   │           ├── course-form/          # Add/Edit form with validation
│   │           └── course-details/       # View course details
│   ├── app.component.ts                  # Root component with navigation
│   ├── app.routes.ts                     # Lazy-loaded route definitions
│   └── app.config.ts                     # App configuration
├── styles.css                            # Global styles
└── index.html                            # Entry point
```

## How to Run the Project

### Prerequisites
- Node.js 18+ installed
- Angular CLI installed globally (optional)

### Installation

```bash
# Install dependencies
npm install

# Start the development server
ng serve
```

The application will be available at `http://localhost:4200`.

### Build

```bash
ng build
```

The build artifacts will be stored in the `dist/` directory.

### Running Tests

```bash
ng test
```

## Data Storage

This application uses **Local Storage** for data persistence. All course records are stored in the browser's localStorage under the key `courses`.

### Initial Data
On first load, the application automatically seeds 5 sample courses:
1. Angular Fundamentals - Ahmed Ali (Frontend, Active)
2. React Masterclass - Sara Benali (Frontend, Active)
3. Node.js Backend Development - Youssef El Fassi (Backend, Active)
4. UI/UX Design Principles - Fatima Zahra (Design, Draft)
5. DevOps with Docker & Kubernetes - Hassan El Omari (DevOps, Archived)

### CRUD Operations
- **Create** - Add a new course via the form (auto-generates ID & createdDate)
- **Read** - View all courses in the list, or individual course details
- **Update** - Edit existing courses via the pre-populated form
- **Delete** - Remove courses after confirmation dialog

### Data Persistence
All data persists in localStorage across browser sessions. To reset to sample data, clear localStorage in your browser's developer tools.

## Validation Rules

| Field | Validation |
|-------|-----------|
| Course Name | Required, minimum 3 characters |
| Instructor Name | Required |
| Category | Required (choose from list) |
| Duration | Required, number only, greater than 0 |
| Price | Required, number only, minimum 0 |
| Status | Required (Active, Draft, Archived) |
| Description | Optional, maximum 500 characters |

## Assumptions

- USD is used as the default currency for course pricing
- Course categories and statuses are limited to predefined lists
- The application is designed for a single user (no authentication)
- Data is stored locally and not synced across devices
- New courses are created with the current date as createdDate




