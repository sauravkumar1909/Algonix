
<div align="center">

# 🚀 ALGONIX

### Code. Solve. Learn. Improve.

A full-stack coding platform designed to help developers practice Data Structures and Algorithms, evaluate their solutions, and improve their problem-solving skills.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![Redux](https://img.shields.io/badge/Redux-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_ALGONIX-22C55E?style=for-the-badge&logo=render&logoColor=white)](https://algonix-frontend-z5bc.onrender.com)
[![GitHub](https://img.shields.io/badge/Source_Code-GitHub-181717?style=for-the-badge&logo=github)](https://github.com/sauravkumar1909/Algonix)

</div>

---

## 📌 Project Overview

ALGONIX is a LeetCode-inspired full-stack coding platform that provides an interactive environment for practicing programming problems and preparing for technical interviews.

The platform brings together problem discovery, code writing, test-case evaluation, user authentication, and administrative problem management into a single application.

---

## 💡 Engineering Decisions

- **Problem:** Students and aspiring software developers need a centralized environment to practice coding problems, validate their solutions, and develop problem-solving skills.

- **Decision:** I chose MongoDB over a relational database because coding problems contain flexible, nested data such as test cases, tags, code templates, and language-specific reference solutions.

- **Trade-off:** MongoDB provides schema flexibility but makes complex relational queries and analytics less straightforward. In a future iteration, I would evaluate PostgreSQL for structured submission history and leaderboard analytics.

---

## 🌐 Live Demo

**Live Application:** [Launch ALGONIX](https://algonix-frontend-z5bc.onrender.com)

**Source Code:** [GitHub Repository](https://github.com/sauravkumar1909/Algonix)

> **Note:** The application is hosted on Render. The initial request may take some time if the server is inactive.

---

## 📸 Application Screenshots

<div align="center">

<img src="https://github.com/user-attachments/assets/12754361-e019-4000-a981-e79777dd5416" width="100%" alt="ALGONIX Application Preview"/>

<br/><br/>

<img src="https://github.com/user-attachments/assets/2827c61a-e41c-40b3-a710-a109c008dd31" width="49%" alt="ALGONIX Screenshot 2"/>
<img src="https://github.com/user-attachments/assets/77b98247-1a8e-40e0-8ef6-a95adcc0a0d8" width="49%" alt="ALGONIX Screenshot 3"/>

<br/><br/>

<img src="https://github.com/user-attachments/assets/52a4b6ea-dcfa-44d5-9931-d328e4d163c7" width="49%" alt="ALGONIX Screenshot 4"/>
<img src="https://github.com/user-attachments/assets/8f4c7c27-3346-4f04-841b-87bd968cfd43" width="49%" alt="ALGONIX Screenshot 5"/>

</div>

---

## ✨ Key Features

### 👨‍💻 User Features

- User registration and authentication.
- Browse coding problems by difficulty and topic.
- Interactive code-writing environment.
- Multi-language support for C++, Java, and JavaScript.
- Execute code against visible test cases.
- Submit solutions for evaluation using hidden test cases.
- Receive feedback on submitted solutions.

### 🛡️ Admin Features

- Create and manage coding problems.
- Define problem descriptions and difficulty levels.
- Add problem-specific tags.
- Configure visible and hidden test cases.
- Provide language-specific starter code.
- Manage reference solutions.
- Role-based access control.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| State Management | Redux Toolkit |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Token Management | Redis |
| API Architecture | REST APIs |
| Deployment | Render |
| Version Control | Git, GitHub |
| Supported Languages | C++, Java, JavaScript |

---

## 🏗️ System Architecture

```mermaid
graph TD
    A["User / Admin"] --> B["React Frontend"]
    B -->|REST API| C["Node.js + Express.js"]
    C --> D["Authentication Middleware"]
    D --> E["Application Controllers"]
    D --> G[("Redis")]
    E --> F[("MongoDB")]
    E --> H["Code Execution Service"]
    H --> I["Test Case Evaluation"]
    I --> E
    E -->|API Response| B
```

The application follows a client-server architecture with independent frontend and backend components.

| Component | Responsibility |
|---|---|
| React Frontend | User interactions, problem exploration, code writing, and result visualization |
| Express Backend | REST APIs, business logic, authentication, and submission processing |
| MongoDB | Persistent storage for users, coding problems, and application data |
| Redis | Authentication token management and invalidation |
| Code Execution Service | Executes submitted code and evaluates it against predefined test cases |

---

## ⚙️ Code Evaluation Workflow

```mermaid
graph TD
    A["Select Coding Problem"] --> B["Choose Programming Language"]
    B --> C["Write Solution"]
    C --> D{"Run or Submit?"}
    D -->|Run| E["Visible Test Cases"]
    D -->|Submit| F["Submission Test Cases"]
    E --> G["Code Execution Service"]
    F --> G
    G --> H["Evaluate Results"]
    H --> I["Display Feedback"]
```

1. The user selects a coding problem.
2. The user chooses a supported programming language.
3. The user writes and runs their solution.
4. The frontend sends the code to the backend.
5. The backend forwards it to the code execution service.
6. The solution is evaluated against predefined test cases.
7. Evaluation results are returned to the user.

---

## 🔐 Authentication and Authorization

The application implements authentication and authorization mechanisms to protect user accounts and administrative operations.

- Password hashing using bcrypt.
- JWT-based user authentication.
- Cookie-based token handling.
- Role-based authorization for administrative operations.
- Redis-assisted token invalidation.
- Authentication middleware for protected routes.

---

## 📂 Project Structure

```text
ALGONIX/
├── backend/        # Backend application and REST APIs
├── frontend/       # React frontend application
├── .gitignore
└── README.md
```

The frontend and backend are maintained independently to support modular development, easier debugging, and maintainability.

---

## 🚀 Getting Started

Follow the steps below to run the project locally.

### Prerequisites

- Node.js
- npm
- MongoDB
- Redis
- Git
- Code execution API credentials

### 1. Clone the repository

```bash
git clone https://github.com/sauravkumar1909/Algonix.git
cd Algonix
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the backend directory.

Configure the required environment variables according to the backend configuration:

- MongoDB connection URI
- JWT secret
- Redis connection credentials
- Code execution API credentials
- Server port

> Never commit your `.env` file, database credentials, JWT secrets, or API keys to GitHub.

### 4. Start the backend server

```bash
npm run dev
```

### 5. Install frontend dependencies

Open a new terminal from the project root.

```bash
cd frontend
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL displayed in your terminal.

Ensure that the frontend API configuration points to your running backend server.

---

## 🧠 What I Learned

Building ALGONIX helped me strengthen my understanding of:

- Designing RESTful APIs and backend architecture.
- Implementing authentication and role-based authorization.
- Managing authentication tokens using Redis.
- Modeling flexible data structures using MongoDB.
- Integrating external code execution services.
- Managing global application state using Redux Toolkit.
- Handling asynchronous operations and errors.
- Connecting frontend and backend applications.
- Deploying and maintaining a full-stack application.
- Debugging production and deployment-related issues.

---

## 🔮 Future Improvements

- [ ] Coding contests with real-time leaderboards.
- [ ] Personalized performance analytics.
- [ ] Detailed execution time and memory usage insights.
- [ ] Asynchronous submission processing using job queues.
- [ ] API rate limiting to prevent execution abuse.
- [ ] Automated unit and integration testing.
- [ ] CI/CD pipelines for automated deployment.

---

## 👨‍💻 Author

<div align="center">

### Saurav Kumar

**Full-Stack Developer | Problem Solver**

Passionate about building full-stack applications, exploring backend technologies, and solving real-world problems through software development.

[![GitHub](https://img.shields.io/badge/GitHub-sauravkumar1909-181717?style=for-the-badge&logo=github)](https://github.com/sauravkumar1909)

</div>

---

<div align="center">

### ⭐ Support the Project

If you find this project useful or interesting, consider giving it a star on GitHub.

**Built with passion for coding and software development.**

</div>
