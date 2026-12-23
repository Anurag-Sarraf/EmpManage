

\# EmpManage – Employee Management System



A full-stack Employee Management System built using Java,

Spring Boot, React.js and MySQL, featuring role-based access

control, employee management and interactive dashboards.



\## Key Features



\- Employee CRUD operations

\- Interactive dashboard with employee statistics

\- Department-wise employee distribution

\- Active and inactive employee tracking

\- Employee search, filtering, sorting and pagination

\- User registration and authentication

\- Role-based authorization

\- Session-based authentication

\- BCrypt password hashing

\- CSRF protection

\- User account management

\- Profile and password management

\- Light and dark themes

\- Responsive user interface

\- Global exception handling

\- Server-side input validation

\- Custom 403 and 404 pages



\## Technology Stack



| Layer | Technologies |

|---|---|

| Frontend | React.js, JavaScript, HTML5, CSS3 |

| UI | Bootstrap, Lucide React, Recharts |

| Routing | React Router DOM |

| API Integration | Axios |

| State Management | React Context API |

| Backend | Java 17, Spring Boot |

| Security | Spring Security, BCrypt |

| Persistence | Spring Data JPA, Hibernate |

| Database | MySQL |

| Build Tools | Maven, Vite |

| Version Control | Git, GitHub |

| API Testing | Postman |



\## System Architecture



```mermaid

flowchart TD

&#x20;   A\[React Frontend] --> B\[REST API]

&#x20;   B --> C\[Spring Security]

&#x20;   C --> D\[Controller Layer]

&#x20;   D --> E\[Service Layer]

&#x20;   E --> F\[Repository Layer]

&#x20;   F --> G\[Spring Data JPA / Hibernate]

&#x20;   G --> H\[(MySQL Database)]

```



The backend follows a layered monolithic architecture,

separating presentation, business logic, security and

database operations.



\## Role-Based Access Control



| Feature | Guest | Employee | Admin |

|---|---|---|---|

| View employee dashboard | Yes | Yes | Yes |

| View employee directory | Yes | Yes | Yes |

| Search and filter employees | Yes | Yes | Yes |

| View employee email | No | Yes | Yes |

| View employee phone | No | No | Yes |

| View employee salary | No | No | Yes |

| Add employees | No | No | Yes |

| Update employees | No | No | Yes |

| Delete employees | No | No | Yes |

| Manage user accounts | No | No | Yes |

| Manage own profile | No | Yes | Yes |

| Change own password | No | Yes | Yes |



Guests are anonymous visitors, not registered database users.



\## Project Structure



```text

EmpManage/

├── EmpManage-backend/

│   ├── src/

│   │   ├── main/

│   │   │   ├── java/com/excelr/

│   │   │   │   ├── config/

│   │   │   │   ├── controller/

│   │   │   │   ├── dto/

│   │   │   │   ├── entity/

│   │   │   │   ├── exception/

│   │   │   │   ├── mapper/

│   │   │   │   ├── pagination/

│   │   │   │   ├── repo/

│   │   │   │   └── service/

│   │   │   └── resources/

│   │   └── test/

│   ├── pom.xml

│   └── mvnw.cmd

├── empmanage-frontend/

│   ├── public/

│   ├── src/

│   │   ├── assets/

│   │   ├── components/

│   │   ├── context/

│   │   ├── hooks/

│   │   ├── layouts/

│   │   ├── pages/

│   │   ├── routes/

│   │   ├── services/

│   │   └── styles/

│   ├── .env.example

│   ├── package.json

│   └── vite.config.js

├── .gitignore

└── README.md

```



\## Database Design



\### Employees Table



| Field | Description |

|---|---|

| id | Primary key |

| name | Employee name |

| email | Unique email address |

| phone | Contact number |

| department | Employee department |

| designation | Job designation |

| joiningDate | Date of joining |

| salary | Employee salary |

| status | ACTIVE or INACTIVE |



\### User Table



| Field | Description |

|---|---|

| id | Primary key |

| firstname | First name |

| lastname | Last name |

| username | Unique login username |

| password | BCrypt password hash |

| role | ADMIN or EMPLOYEE |



Employee records and application user accounts are managed

independently.



\## REST API Endpoints



\### Authentication and Profile



| Method | Endpoint | Description |

|---|---|---|

| GET | /csrf | Retrieve CSRF token |

| POST | /register | Register a user |

| POST | /login | Authenticate user |

| POST | /logout | End current session |

| GET | /me | Retrieve current profile |

| PUT | /me | Update current profile |



\### Employee Management



| Method | Endpoint | Description |

|---|---|---|

| POST | /add-employee | Create employee |

| GET | /all-employees | Retrieve employees |

| GET | /single-emp/{id} | Retrieve employee |

| PUT | /update-employee/{id} | Update employee |

| DELETE | /delete-employee/{id} | Delete employee |

| GET | /search-employee | Search by name |

| GET | /employees/department/{department} | Filter by department |

| GET | /employees/status/{status} | Filter by status |

| GET | /employees/designation | Search by designation |

| GET | /employees/paginated | Paginated employee records |



\### Dashboard



| Method | Endpoint | Description |

|---|---|---|

| GET | /dashboard/summary | Dashboard statistics |

| GET | /dashboard/departments | Department statistics |

| GET | /dashboard/status | Employee status statistics |

| GET | /dashboard/recent-employees | Recent employee records |



\### User Management



| Method | Endpoint | Description |

|---|---|---|

| GET | /users | Retrieve users |

| GET | /user/{id} | Retrieve user |

| PUT | /update-user/{id} | Update user |

| DELETE | /delete/{id} | Delete user |

| GET | /users/role/{role} | Filter users by role |

| GET | /users/count | Count users |

| GET | /users/count/{role} | Count users by role |



Employee mutations and administrative user management

require the ADMIN role.



\## Getting Started



\### Prerequisites



\- Java Development Kit 17 or compatible version

\- MySQL Server

\- Node.js compatible with the project's Vite version

\- npm

\- Git



\### 1. Database Setup



Create the database in MySQL:



```sql

CREATE DATABASE IF NOT EXISTS Employee\_Management;

```



Hibernate creates or updates the required tables during

application startup.



\### 2. Backend Setup



Navigate to the backend directory:



```powershell

cd EmpManage-backend

```



Configure database credentials in PowerShell:



```powershell

$env:DB\_USERNAME = Read-Host "MySQL username"

$password = Read-Host "MySQL password" -AsSecureString

$env:DB\_PASSWORD = \[System.Net.NetworkCredential]::new("", $password).Password

Remove-Variable password

```



The default database URL is:



```text

jdbc:mysql://localhost:3306/Employee\_Management

```



An alternative JDBC URL can be supplied through DB\_URL.



Build the application:



```powershell

.\\mvnw.cmd clean package

```



Run the executable JAR:



```powershell

java -jar .\\target\\Employee\_management\_app\_backend-0.0.1-SNAPSHOT.jar

```



Backend URL:



http://localhost:8080



\### 3. Frontend Setup



Open another terminal from the repository root:



```powershell

cd empmanage-frontend

```



Install dependencies:



```powershell

npm ci

```



Create the local environment configuration:



```powershell

Copy-Item .env.example .env

```



Start the frontend:



```powershell

npm run dev

```



Frontend URL:



http://localhost:5173



\### 4. Administrator Setup



Register a user through the application.



Public registration creates an EMPLOYEE account by default.

For local development, an authorized database administrator

can promote a registered account to ADMIN.



Sign out and sign in again after changing the role.



\## Environment Variables



| Variable | Purpose |

|---|---|

| DB\_USERNAME | MySQL username |

| DB\_PASSWORD | MySQL password |

| DB\_URL | Optional JDBC connection URL |

| VITE\_API\_BASE\_URL | Backend API base URL |



Database credentials must not be committed to Git.



PowerShell environment variables configured for a session

must be set again when opening a new terminal.



\## Security Implementation



\- Spring Security authentication and authorization

\- BCrypt password hashing

\- HTTP session-based authentication

\- CSRF token validation

\- Role-based endpoint restrictions

\- Role-based employee response filtering

\- Password exclusion from API responses

\- Environment-based database credentials

\- Server-side request validation

\- Centralized exception handling



\## Testing and Validation



The project has been tested using Postman, browser-based

testing and Maven automated testing.



Validation includes:



\- Employee CRUD operations

\- Authentication and authorization

\- Role-based data visibility

\- CSRF protection

\- Search, filtering and pagination

\- Form validation and error handling

\- Responsive layouts

\- Light and dark themes

\- Frontend and backend integration



Run backend automated tests:



```powershell

.\\mvnw.cmd test

```



Run frontend linting and production build:



```powershell

npm run lint

npm run build

```



\## Application Screenshots



Application screenshots will be added to the repository.



\## Project Status



\- Full-stack application development: Completed

\- Local integration testing: Completed

\- Frontend production build: Completed

\- Executable Spring Boot JAR: Completed

\- Docker containerization: Planned

\- Kubernetes deployment: Planned

\- Cloud deployment: Planned



\## Future Enhancements



\- Docker and Docker Compose integration

\- Kubernetes deployment

\- CI/CD pipeline

\- Cloud hosting

\- Expanded automated test coverage

\- Audit logging

\- Improved session revocation

\- Production database migration management



\## Usage Notice



EmpManage is a portfolio and learning project intended for

local demonstration using fictional employee records.



Additional security hardening, HTTPS, secret management

and privacy controls are required before production use.



\## Author



\*\*Anurag Sarraf Soni\*\*



Java Full Stack Developer



Developed as a full-stack portfolio project demonstrating

Java, Spring Boot, Spring Security, React.js, MySQL,

REST API development and software engineering practices.



