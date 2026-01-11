# Campus Connect (ConnectCampus)

Campus Connect is a comprehensive full-stack platform designed to bridge the gap between students and educational institutions. It empowers students to discover colleges, check eligibility based on entrance exam scores, read insightful blogs, and manage their applications and queries through a dedicated ticket system. For administrators, it offers a robust dashboard to manage users, colleges, blogs, and support tickets effectively.

## 🚀 Key Features

### 🎓 For Students
-   **College Discovery**: Browse and filter a vast list of colleges with detailed information including fees, courses, and facilities.
-   **Eligibility Finder**: Input your entrance exam scores (e.g., JEE, NEET) to instantly find colleges where you meet the cutoff criteria.
-   **Bookmarks**: Save your favorite colleges and blogs for quick access later.
-   **Blog Platform**: Read articles and updates related to education, exams, and campus life.
-   **Ticket System**: Raise queries or support tickets directly to the administration and track their status.
-   **User Dashboard**: A personalized space to manage your profile, bookmarks, and tickets.

### 🛡️ For Administrators
-   **Admin Dashboard**: Get a high-level overview of platform activity, including user stats and ticket summaries.
-   **User Management**: View and manage registered users (Students and Admins).
-   **College Management**: Add, update, or remove college details, programs, and cutoffs.
-   **Blog Management**: Create, edit, and publish blog posts to keep the content fresh.
-   **Ticket Management**: Respond to and resolve student support tickets efficiently.

---

## 🛠️ Tech Stack

### Backend
-   **Language**: Java 17
-   **Framework**: Spring Boot 3.5.5
-   **Security**: Spring Security with JWT Authentication
-   **Database**: PostgreSQL
-   **ORM**: Spring Data JPA
-   **API Documentation**: SpringDoc OpenAPI (Swagger UI)
-   **Tools**: Maven, Lombok, Flyway (config available)

### Frontend
-   **Framework**: React 18 (Vite)
-   **Language**: TypeScript
-   **Styling**: TailwindCSS, Shadcn UI (inferred from components), Lucide Icons
-   **State Management**: Zustand, React Query (TanStack Query)
-   **Routing**: React Router DOM
-   **Forms**: React Hook Form + Zod Validation
-   **HTTP Client**: Axios

---

## 📂 Project Structure

```
campus-connect/
├── backend/                # Spring Boot Backend
│   ├── src/main/java       # Java Source Code
│   │   └── com/aura/...    # Feature modules (auth, colleges, blogs, etc.)
│   └── src/main/resources  # Configuration (application.properties)
├── frontend/               # React Frontend
│   ├── src/
│   │   ├── features/       # Feature-based architecture (auth, admin, colleges)
│   │   ├── pages/          # Top-level route pages
│   │   ├── services/       # API integration services
│   │   └── store/          # Global state stores
│   └── package.json        # Frontend Dependencies
└── README.md               # Project Documentation
```

---

## ⚙️ Setup & Installation

### Prerequisites
-   **Java 17** or higher installed.
-   **Node.js** (v18+ recommended) and **npm**.
-   **PostgreSQL** installed and running.

### 1. Database Setup
Create a PostgreSQL database named `connectcampus`.
```sql
CREATE DATABASE connectcampus;
```
*Note: The backend is configured to use `postgres` as the default username and password. If your credentials differ, update them in Step 2.*

### 2. Backend Setup
1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  (Optional) Update database credentials in `src/main/resources/application.properties` if they are not `postgres/postgres`:
    ```properties
    spring.datasource.username=your_username
    spring.datasource.password=your_password
    ```
3.  Build and run the application:
    ```bash
    ./mvnw spring-boot:run
    ```
    The backend server will start on `http://localhost:8080`.

### 3. Frontend Setup
1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  **Important**: Create a `.env` file in the `frontend` root to point to your backend:
    ```env
    VITE_API_URL=http://localhost:8080/api
    ```
4.  Start the development server:
    ```bash
    npm run dev
    ```
    The frontend will normally start on `http://localhost:5174` (or similar).

---

## 📖 Usage

### Running Locally
Once both servers are running:
1.  Open your browser and navigate to the frontend URL (e.g., `http://localhost:5174`).
2.  **Register** a new account.
3.  **Login** to access the dashboard.
4.  **Admin Access**: To access admin features, you may need to manually update your user role to `ADMIN` in the database, as the default registration is for `STUDENT`.
    ```sql
    UPDATE users SET role = 'ADMIN' WHERE email = 'your_email@example.com';
    ```

### API Documentation
The backend provides interactive API documentation via Swagger UI.
-   URL: `http://localhost:8080/swagger-ui/index.html` (when backend is running).

---

## 🐛 Troubleshooting

| Issue | Solution |
| :--- | :--- |
| **Backend fails to start** | Ensure PostgreSQL is running and the credentials in `application.properties` are correct. |
| **Frontend API errors** | Check if the backend is running on port 8080. Verify that you created the `.env` file in the `frontend` directory with the correct `VITE_API_URL`. |
| **CORS Errors** | The backend should handle CORS, but ensure your frontend request origin matches what the backend expects (default allows specific origins or `*` in dev). |
| **Login fails** | Check the browser console for network errors. Ensure the JWT secret in `application.properties` is consistent. |

---

## 🤝 Contributing
1.  Fork the repository.
2.  Create a feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

---

## 📄 License
[MIT](LICENSE) (Assuming MIT based on standard open source projects, please verify or add a LICENSE file).
