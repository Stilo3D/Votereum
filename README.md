# Votereum

---

## 📺 Demo

[![Votereum Platform Demo](https://img.youtube.com/vi/mVl2FiBpAqk/maxresdefault.jpg)](https://youtu.be/mVl2FiBpAqk)

_Watch a complete walkthrough of the Votereum voting platform in action_

---

### Enterprise Blockchain Voting Platform

> Production-ready, full-stack decentralized voting system combining Polygon blockchain smart contracts with modern web technologies for governmental elections.

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![.NET](https://img.shields.io/badge/.NET_7-512BD4?style=flat-square&logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![Solidity](https://img.shields.io/badge/Solidity-363636?style=flat-square&logo=solidity&logoColor=white)](https://soliditylang.org/)
[![Polygon](https://img.shields.io/badge/Polygon-8247E5?style=flat-square&logo=polygon&logoColor=white)](https://polygon.technology/)

---

## 🎯 What It Does

A comprehensive e-voting platform that records all votes on the Polygon blockchain for tamper-proof transparency, handling both **presidential elections** and **complex parliamentary sessions** with real-time management dashboards.

### Why Blockchain for Voting?

Traditional electronic voting systems face critical challenges around **trust and transparency**. Votereum leverages blockchain technology to address these concerns:

- **Immutability**: Once recorded on the blockchain, votes cannot be altered or deleted, preventing result manipulation
- **Transparency**: Election results are publicly verifiable while maintaining voter privacy
- **Auditability**: Complete audit trail from vote casting to final tallying without centralized control
- **Decentralization**: No single point of failure or authority that can compromise election integrity
- **Trust**: Cryptographic proof replaces the need to trust election administrators

This makes blockchain ideal for governmental elections where **public trust** and **verifiable integrity** are paramount.

**Key Capabilities:**

- Presidential voting with candidate management
- Parliamentary sessions with sequential (For/Against/Abstain) and list-based voting
- Role-based access control (Admin, Manager, Envoy, Voter)
- Real-time voting dashboards with live updates
- PDF report generation for official documentation
- Complete audit trail via blockchain immutability

## 🛠️ Tech Stack

**Frontend:** React 18 + TypeScript • Material-UI • Zustand • React Query • Ethers.js • Formik

**Backend:** ASP.NET Core 7 • Entity Framework Core • SQL Server • Nethereum • JWT Auth • Serilog

**Blockchain:** Solidity • Polygon (EVM) • 2 Production Smart Contracts (800+ LOC)

---

## 🏗️ Architecture

```
React Frontend (50+ components)
        ↕ REST API
ASP.NET Core Backend
    ↕           ↕
SQL Server    Polygon
(metadata)    (votes)
```

**Hybrid data model:** Fast SQL queries for UI, immutable blockchain storage for votes.

---

## 💡 Technical Highlights

### Smart Contracts (Solidity)

- **Presidential Contract:** Manages candidate elections with duplicate vote prevention
- **Parliament Contract:** 600+ LOC handling nested voting structures (sessions → votings → options → voters)
- Custom access modifiers, state machines, gas-optimized storage

### Full-Stack Implementation

- **50+ React components** including 25 page components and 19 reusable UI components
- **40+ RESTful API endpoints** with service/repository pattern
- **Multi-layer security:** Smart contract ownership + JWT auth + role-based guards + SHA256 password hashing
- **Performance optimization:** React Query caching, list virtualization, optimistic updates

### Professional Practices

- Clean architecture with clear separation of concerns
- Dependency injection and SOLID principles
- Comprehensive error handling and structured logging
- Azure deployment ready with environment configuration

---

## 📊 Project Metrics

- **~15,000 lines of code** across frontend, backend, and smart contracts
- **2 deployed smart contracts** on production Polygon network
- **4-tier role system** with granular permissions
- **6+ months** of active development

---

## 🎓 Skills Demonstrated

| Category         | Technologies & Concepts                                                                               |
| ---------------- | ----------------------------------------------------------------------------------------------------- |
| **Frontend**     | React 18, TypeScript, Material-UI, State Management (Zustand/React Query), Web3 (Ethers.js)           |
| **Backend**      | ASP.NET Core, Entity Framework, RESTful API Design, JWT Authentication, SQL Server                    |
| **Blockchain**   | Solidity, Smart Contract Development, Gas Optimization, Nethereum, Web3 Integration                   |
| **Architecture** | Microservices, Clean Architecture, Repository Pattern, Hybrid Storage Models                          |
| **Security**     | Multi-layer auth/authz, Smart contract access control, Input validation, XSS/SQL injection prevention |
| **DevOps**       | Azure deployment, Environment management, Database migrations, Git workflow                           |

---

## 💼 Why This Project Matters

✅ **Complex problem solving** - Not a simple CRUD app; handles intricate governmental workflows

✅ **Production quality** - Type-safe, secure, performant, and fully functional

✅ **Modern stack** - Latest React, .NET 7, blockchain integration

✅ **Full ownership** - Architected and built end-to-end independently

✅ **Real-world application** - Solves actual governmental voting challenges

---

**Built with:** React • TypeScript • .NET • Solidity • Polygon • Material-UI • Entity Framework • Azure
