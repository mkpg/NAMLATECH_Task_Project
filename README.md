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
- Dynamic SEO metadata using React Helmet.
- Image alt attributes for accessibility and SEO.

### Additional Pages
- Home
- About
- Contact

## Project Structure

```text
hotel-management/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   └── pages/
│   ├── package.json
│   └── .gitignore
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── middleware/
│   ├── uploads/
│   ├── package.json
│   └── .gitignore
│
├── README.md
├── TESTING.md
└── .gitignore
```

## Backend API Endpoints

Base URL: `http://localhost:5000/api/hotels`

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
| `offset` | Number of records to skip |
| `limit` | Number of records to retrieve |

Example:

```http
GET /api/hotels?title=Grand&minPrice=500&maxPrice=5000&offset=0&limit=8
```

Example response:

```json
{
  "hotels": [],
  "count": 25
}
```

`count` represents the total number of matching hotels before pagination.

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

## Installation and Setup

### 1. Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd hotel-management
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file and configure your PostgreSQL connection details according to your backend configuration.

Start the backend:

```bash
npm run dev
```

### 3. Set up the frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a frontend `.env` file:

```env
VITE_API_URL=http://localhost:5000/api/hotels
```

Start the frontend:

```bash
npm run dev
```

### Application URLs

- Frontend: `http://localhost:5173/`
- Backend: `http://localhost:5000/`

## Environment Variables

Do not commit `.env` files containing database credentials or other secrets.

Use `.env.example` files to document the required configuration without exposing sensitive information.

## Testing

The project includes a separate `TESTING.md` file containing the frontend and backend testing checklist.

It covers:

- Hotel CRUD operations.
- Image uploads and validation.
- Search, filters, and pagination.
- API functionality.
- Database integration.
- Responsive UI.
- SEO metadata.

---

**Built with React.js, Redux Toolkit, Node.js, Express.js, and PostgreSQL.**
