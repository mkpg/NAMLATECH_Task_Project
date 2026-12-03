# Hotel Management System

A full-stack Hotel Management System built using **React.js, Redux Toolkit, Node.js, Express.js, and PostgreSQL**.

The application allows users to create, view, update, and delete hotel listings, upload hotel images, search by title, filter by price range, and navigate through paginated results.

## Tech Stack

### Frontend
- React.js
- Redux Toolkit
- React Router
- React Helmet Async
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- PostgreSQL
- Multer (image uploads)
- pg (PostgreSQL client)
- Native SQL queries

## Features

### Hotel Management
- Create new hotel listings.
- Edit existing hotel details.
- Delete hotel listings with a success notification.
- Upload hotel images with preview functionality.
- Store uploaded images on the Node.js server.
- Validate hotel form inputs.

### Hotel Listing
- Display hotels using reusable card components.
- Search hotels by title.
- Filter hotels by minimum and maximum price.
- Server-side pagination.
- Select the number of hotels displayed per page.
- Display short description snippets on hotel cards.

### Hotel Details
- View complete hotel information.
- Display hotel images and full descriptions.
- Show hotel location on a map using supplied latitude and longitude.

### Application Features
- Single Page Application (SPA).
- Reusable Add/Edit form component.
- Reusable hotel card and pagination components.
- Responsive interface for mobile and desktop.
- Dynamic SEO metadata using React Helmet Async.
- Image alt attributes for accessibility and SEO.

### Additional Pages
- Home
- About
- Contact

## Project Structure

```text
NAMLATECH_Task_Project/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
|   └── package-lock.json

│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── uploads/
│   ├── index.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
|   └── package-lock.json
│
├── README.md
└── TESTING.md
```

## Backend API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/hotels` | Retrieve hotels with filters and pagination |
| GET | `/api/hotels/:id` | Retrieve an individual hotel |
| POST | `/api/hotels` | Create a hotel |
| PUT | `/api/hotels/:id` | Update a hotel |
| DELETE | `/api/hotels/:id` | Delete a hotel |

### GET Query Parameters

| Parameter | Description |
|---|---|
| `title` | Search hotels by title |
| `minPrice` | Minimum price filter |
| `maxPrice` | Maximum price filter |
| `page` | Page number |
| `limit` | Number of records per page |

Example:

```http
GET /api/hotels?title=Grand&minPrice=500&maxPrice=5000&page=1&limit=8
```

Example response:

```json
{
  "hotels": [],
  "count": 25
}
```

`count` represents the total number of matching records before pagination.

The backend calculates the SQL offset internally using the requested page and limit.

## Database

The application uses PostgreSQL to store hotel information.

Hotel records contain:

- ID
- Image path
- Title
- Description
- Latitude
- Longitude
- Price

Database operations use native SQL queries through the PostgreSQL `pg` package without an ORM.

Uploaded images are stored locally on the Node.js server, and their paths are saved in the database.

The backend automatically creates the `hotels` table when the server starts if it does not already exist. No separate SQL file is required.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/mkpg/NAMLATECH_Task_Project.git
cd NAMLATECH_Task_Project
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` and configure your PostgreSQL credentials.

Example:

```env
DB_USER=your_database_user
DB_HOST=localhost
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
DB_PORT=5432
```

Make sure PostgreSQL is running and the configured database exists.

Start the backend:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

The `hotels` table is created automatically if it does not exist.

### 3. Set Up the Frontend

Open another terminal from the project root:

```bash
cd frontend
npm install
```

Create a `.env` file using `.env.example`.

Configure the backend API URL:

```env
VITE_API_URL=http://localhost:5000/api/hotels
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

## Environment Variables

The repository includes `.env.example` files for frontend and backend configuration.

Create your own `.env` files using these examples and provide the appropriate local configuration.

Do not commit `.env` files containing database credentials or other sensitive information.

## Testing

Refer to `TESTING.md` for the frontend and backend testing checklist.

The checklist covers:

- Hotel CRUD operations.
- Image uploads and validation.
- Search and price filters.
- Pagination.
- API functionality.
- PostgreSQL integration.
- Responsive interface.
- SEO metadata.

---

**Built with React.js, Redux Toolkit, Node.js, Express.js, and PostgreSQL.**
