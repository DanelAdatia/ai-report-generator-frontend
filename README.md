# AI Report Generator

Turn raw problems into structured, actionable insights.

🔗 **Live:** https://ai-report-generator-frontend-kappa.vercel.app

---

## Overview

Enter any problem and generate a structured report with a summary, insights, risk breakdown (High / Medium / Low), and actionable recommendations.

Powered by a FastAPI backend using **LLaMA 3.1 (via Groq)**.

---

## Modes

- 💼 **Business** — revenue, operations, customer impact  
- ⚙️ **Technical** — performance, scalability, system risks  
- 💡 **General** — practical overview and advice  

---

## Stack

React · CSS · Vercel  

Backend → https://github.com/DanelAdatia/ai-report-generator-backend  

---

## Run locally
```bash
npm install
npm start
```

Add a `.env` file:

```env
REACT_APP_API_URL=http://localhost:8000
```
---
