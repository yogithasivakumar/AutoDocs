# AutoDocs – Intelligent GitHub Documentation Generator

AutoDocs is a smart system that automatically generates, updates, and maintains technical documentation for GitHub repositories.  
It analyzes the project structure, API routes, commit history, and source code, then uses an AI model to produce a complete, well-structured README with architecture diagrams, workflow diagrams, API references, and explanations.

The key feature of AutoDocs is **real-time documentation**: whenever a developer pushes new code to GitHub, the documentation is regenerated automatically using webhooks and committed back to the repository.

---

## 🔍 How It Works

1. A user connects a GitHub repository to AutoDocs using a Personal Access Token.
2. AutoDocs validates access and stores repository details securely.
3. A GitHub Webhook is registered for the repository.
4. On every push event:
   - The webhook notifies AutoDocs.
   - The repository is cloned.
   - API routes, file structure, and commit history are analyzed.
   - An AI model (Gemini) generates a dynamic README.
   - The new README is committed back to GitHub automatically.
5. All actions are recorded in an Activity Log for traceability.

---

## 🏗 System Architecture

Components:
- **Frontend (React)** – Dashboard, repo connection, documentation preview, activity logs.
- **Backend (Node.js + Express)** – API services, webhook listener, analyzer engine.
- **Database (MongoDB)** – Stores users, repositories, tokens, activity logs.
- **AI Engine (Google Gemini)** – Generates architecture diagrams, workflow diagrams, and explanations.
- **GitHub Integration** – REST API for repo access and Webhooks for real-time triggers.

---

## 🔄 Automated Workflow

1. Developer pushes code to GitHub  
2. GitHub Webhook triggers AutoDocs  
3. AutoDocs analyzes repository  
4. AI generates updated documentation  
5. README.md is committed back  
6. Activity is logged in the system  

---

## 🌐 Features

- Automatic README generation
- Architecture & workflow diagrams (Mermaid)
- API documentation extraction
- Commit history summarization
- Real-time updates via GitHub Webhooks
- Activity logging and monitoring
- Secure authentication using JWT
- GitHub PAT based repository access

---

## 🛠 Technologies Used

- **Backend:** Node.js, Express
- **Frontend:** React, ShadCN UI, Tailwind CSS
- **Database:** MongoDB
- **AI:** Google Gemini API
- **Version Control:** GitHub REST API, Webhooks
- **Security:** JWT, HMAC Webhook verification

---

## 📌 Use Cases

- College mini projects
- Open-source projects
- Team documentation automation
- DevOps documentation pipelines
- AI-assisted code understanding tools

---

## 📝 AutoDocs Note

This documentation is generated and maintained automatically by AutoDocs using repository analysis and AI.
