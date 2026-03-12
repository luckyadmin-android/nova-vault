# 💎 NOVA Vault - Luxury Inventory Management

**NOVA Vault** is a high-end, independent web application designed for sophisticated inventory management. It features a luxury design aesthetic, robust backend integration with local PostgreSQL, and seamless deployment via Docker.

## 🤝 Human-AI Partnership

This project is a testament to the power of human-machine collaboration. It was co-created through a dynamic partnership:

- **The Human (Visionary)**: Guided the project's strategy, defined the business logic, and performed critical quality assurance on real-world edge cases.
- **Antigravity (AI Architect)**: Designed the system architecture, implemented the luxury UI/UX, and handled complex infrastructure orchestration (PostgreSQL & Docker).

Together, we've built a system that combines human intuition and creative direction with AI-driven speed and precision.

## 🚀 The Problem & Solution

### The Problem
Traditional inventory management software is often cluttered, visually uninspiring, and overly complex for small-to-medium collections of premium products. Users often struggle with:
- **Poor Aesthetics**: Interfaces that look like spreadsheets from the 90s.
- **Setup Complexity**: Difficulties in connecting local databases to containerized applications.
- **Inflexible CRUD**: Rigid systems that don't allow for easy "on-the-fly" management.

### The Solution: NOVA Vault
**NOVA Vault** solves these pain points by providing:
- **Luxury UI**: A "Glassmorphism" and "Gold" themed interface that makes inventory management feel like a premium experience.
- **Local DB Integration**: Smart connectivity to your physical PostgreSQL installation via Docker networking.
- **Dynamic CRUD**: A highly responsive, modal-driven management system (Create, Read, Update, Delete) that updates stats in real-time.

## 🛠 Tech Stack
- **Frontend**: Vanilla HTML5, CSS3 (Luxury Aesthetics), Javascript (ES6+)
- **Backend**: Node.js & Express
- **Database**: Local PostgreSQL
- **DevOps**: Docker & Docker Compose

## 🏁 Getting Started

### Prerequisites
- Docker & Docker Compose installed.
- PostgreSQL running locally on your machine.

### Installation
1. Clone the repository: `git clone https://github.com/your-username/nova-vault.git`
2. Configure your `.env` file with your local database credentials.
3. Build and launch:
   ```bash
   docker-compose up -d --build
   ```
4. Access the vault: `http://localhost:3001`

---
*Created with passion by Human & Antigravity.*
