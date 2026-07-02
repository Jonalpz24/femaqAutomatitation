# FEMAQ Automation 🚀

WhatsApp automation system for customer service and machinery rental inquiries in construction businesses.

---

## Overview

FEMAQ Automation is a chatbot-based automation solution designed to improve customer communication in construction and machinery rental businesses.

This project automates common customer interactions such as:

- Machinery rental inquiries
- Rental requirements
- Business location requests
- Initial lead qualification

The goal is to reduce response times and improve customer service efficiency through WhatsApp automation.

---

## Problem

Construction and machinery rental companies often face:

- Slow response times
- Repetitive customer inquiries
- Manual lead handling
- Missed opportunities outside business hours

These issues reduce efficiency and may impact revenue.

---

## Solution

FEMAQ Automation provides an automated conversational flow through WhatsApp that helps customers quickly access relevant business information.

Current chatbot capabilities include:

- Welcome menu
- Machinery rental flow
- Rental requirements flow
- Business location flow

---

## Current Architecture

```bash
femaqAutomation/
│
├── config/
│   └── client.js
│
├── flows/
│   ├── menu.js
│   ├── renta.js
│   ├── requisitos.js
│   └── ubicacion.js
│
├── handlers/
│   └── messageHandler.js
│
├── utils/
│   └── stateManager.js
│
├── bot.js
├── package.json
└── package-lock.json
```

---

## Workflow

1. User sends a WhatsApp message  
2. Bot initializes session  
3. Main menu is displayed  
4. User selects an option  
5. Corresponding flow is triggered  
6. Information is delivered automatically  

Example:

```txt
Hola 👋 Bienvenido a FEMAQ

Selecciona una opción:

1️⃣ Renta de maquinaria
2️⃣ Ubicación
3️⃣ Requisitos de renta
```

---

## Tech Stack

- Node.js
- JavaScript
- whatsapp-web.js
- qrcode-terminal

---

## Project Structure

### config/
Handles WhatsApp client initialization.

### flows/
Contains chatbot conversation flows.

### handlers/
Processes incoming user messages and routes them to the correct flow.

### utils/
Contains helper utilities such as state management.

---

## Current Features (MVP)

- WhatsApp integration
- Interactive menu
- Flow-based navigation
- State management
- Automated responses

---

## Future SaaS Vision

This project started as an automation MVP for FEMAQ.

The long-term vision is to evolve this solution into a scalable SaaS platform with:

- Multi-company support
- CRM integration
- Dashboard analytics
- AI-powered responses
- Official WhatsApp API integration
- Cloud deployment

---

## Installation

Clone repository:

```bash
git clone https://github.com/Jonalpz24/femaqAutomatitation.git
```

Install dependencies:

```bash
npm install
```

Run project:

```bash
node bot.js
```

---

## Author

**Jonathan Lopez Castro**  
Software Developer | Full Stack Developer | Automation Builder
