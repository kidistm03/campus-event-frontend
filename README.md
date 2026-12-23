# Campus Events Frontend

## 1. Project Description

Campus Events is a responsive web application developed using Next.js and TypeScript. It allows students to discover upcoming campus events, explore event details, view related sessions, search and filter events, and create new events.

The frontend communicates with an existing NestJS backend API using the native JavaScript Fetch API.

The main goal of this project is to provide students with a simple and user-friendly platform for discovering and managing campus events.

## 2. Technologies Used

The following technologies were used to develop this application:

* **Next.js:** Frontend framework for building the application and managing navigation.
* **React:** Used to build reusable user interface components.
* **TypeScript:** Provides type safety and improves code organization.
* **Native Fetch API:** Used to communicate with the backend API.
* **CSS:** Used for styling and responsive design.
* **NestJS:** Backend API that provides event and session data.

## 3. Main Features

### Home Page
* Displays a welcome section.
* Shows upcoming campus events.
* Provides navigation to other application pages.

### All Events Page
* Displays available campus events.
* Search events by title.
* Filter events by category, location, and publication status.
* Sort events by title or event date.
* Navigate through events using pagination.

### Event Details Page
* Displays complete event information.
* Shows the event title, description, location, date, category, and publication status.
* Displays sessions belonging to the selected event.

### Session Details Page
* Displays session title.
* Shows start time and end time.
* Displays the session room.
* Shows related event information.

### Create Event Page
* Allows users to create new events.
* Includes title, description, location, event date, category, and publication status.
* Validates required form fields.
* Displays success and error messages after submission.

### Application States
* Loading messages while retrieving data.
* Error messages when requests fail.
* Empty states when no events are available.
* Form validation and submission feedback.

### Responsive Design
* User-friendly interface.
* Supports desktop, tablet, and mobile screen sizes.

## 4. Installation Instructions

### Step 1: Clone the Repository

```bash
git clone https://github.com/kidistm03/campus-event-frontend.git
```

### Step 2: Navigate to the Project Directory

```bash
cd campus-event-frontend
```

### Step 3: Install Dependencies

```bash
npm install
```

## 5. Backend URL Configuration

The application communicates with the existing NestJS backend.

Create a `.env.local` file in the root directory of the frontend project and add the following environment variable:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
```

This environment variable specifies the base URL used by the frontend to send requests to the backend API.

Make sure the backend is running and allows requests from the frontend through CORS.

## 6. Running the Application

### Start the Backend

Start the NestJS backend in a separate terminal using its development command:

```bash
npm run start:dev
```

The backend should be available at:

```
http://localhost:3000
```

### Start the Frontend

Open another terminal in the frontend project directory and run:

```bash
npm run dev
```

Open the application in your browser:

```
http://localhost:3001
```

If Next.js selects a different port, use the URL displayed in the terminal.

## 7. Application Routes

| Page | Route |
| :--- | :--- |
| Home | `/` |
| All Events | `/events` |
| Create Event | `/create-event` |
| Event Details | `/events/[id]` |
| Session Details | `/events/[id]/sessions/[sessionId]` |

## 8. Backend API Integration

The frontend communicates with the NestJS backend using the native Fetch API.

The application uses the following endpoints:

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/events` | Retrieve all events |
| `GET` | `/api/events/upcoming` | Retrieve upcoming events |
| `GET` | `/api/events/:id` | Retrieve a specific event |
| `GET` | `/api/events/:id/sessions` | Retrieve sessions for an event |
| `GET` | `/api/events/:id/sessions/:sessionId` | Retrieve a specific session |
| `POST` | `/api/events` | Create a new event |

The events endpoint also supports filtering, sorting, and pagination through query parameters. Title search is implemented on the frontend because the provided API does not define a search endpoint.

## 9. GitHub Repository

Repository: https://github.com/kidistm03/campus-event-frontend

## 10. Application Screenshots

### Home Page
![Home Page](screenshots/home.png)and ![Home Page](screenshots/home2.png)

### All Events
![All Events](screenshots/events.png) and ![All Events](screenshots/events2.png)

### Event Details
![Event Details](screenshots/event-details.png)

### Session Details
![Session Details](screenshots/session-details.png)

### Create Event
![Create Event](screenshots/create-event.png)

### API Integration
![API Integration](screenshots/api-integration.png)