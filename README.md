# 🍐 PearDashboard

> A **Pear Babies** app for visualizing economic indicators with dynamic charts

![Dashboard Preview](https://img.shields.io/badge/Status-Live-brightgreen?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge)
![License](https://img.shields.io/badge/License-ISC-yellow?style=for-the-badge)

---

## � **Storyteller in the House**

We want to thank the **Holepunch team** for [HyperDB](https://github.com/holepunchto/hyperdb/blob/main/README.md) on top of which we built PearDashboard. 🙏

---

## 🌍 **The Vision: P2P Economic Data**

Imagine you want to follow the economy **peer-to-peer**. 

❌ You don't want to go to any server  
❌ You don't want to rely on centralized data sources  
✅ You want all data **locally**  
✅ In the future, you want data to be **streamed to you peer-to-peer**  

**Introducing PearDashboard...** 🍐

A decentralized approach to economic data visualization, built on HyperDB's peer-to-peer foundation. Today, it runs locally with lightning-fast performance. Tomorrow, it could connect you directly to a network of economic data peers, no servers required.

---

## �🎯 **About**

**PearDashboard** is a beautiful, interactive web application that transforms economic data into stunning visualizations. Built with HyperDB for lightning-fast data storage and retrieval, this dashboard brings your economic indicators to life with colorful charts and real-time analytics.

**Created by:** 🎭 **Storyteller**

---

## ✨ **Features**

### 🎨 **Beautiful Interface**
- 🌈 Colorful gradient design
- 📱 Mobile-responsive layout
- 🎯 Intuitive user experience
- ⚡ Fast and smooth interactions

### 📊 **Dynamic Visualizations**
- 📈 Interactive Chart.js charts
- 📅 Years on X-axis (2010-2024)
- 💰 Values on Y-axis with proper units
- 🔄 Real-time data loading

### 🗃️ **Powerful Database**
- ⚡ HyperDB for ultra-fast queries
- 📦 Economic indicators storage
- ⏱️ Time series data management
- 🔍 Smart data filtering

### 📈 **Economic Indicators**
- 💵 **Gross Domestic Product** (USD Billions)
- 📊 **Inflation Rate** (Percentage)
- 👥 **Unemployment Rate** (Percentage)
- 🌍 **Total Population** (Millions)

---

## 🚀 **Quick Start**

### 1️⃣ **Setup Database**
```bash
# Build the indicator schema
node build_indicator.js

# Populate with sample data
node run_indicator.mjs
```

### 2️⃣ **Launch Dashboard**
```bash
# Install dependencies
npm install

# Start the dashboard server
node dashboard.js
```

### 3️⃣ **Access Dashboard**
🌐 **Open your browser:** [http://localhost:3000](http://localhost:3000)

---

## 🏗️ **Project Structure**

```
📦 PearDashboard
├── 📊 dashboard.js           # Express server & API
├── 🎨 dashboard.html         # Frontend interface
├── 🔍 query_indicator.js     # Database queries
├── 🏗️ build_indicator.js     # Schema builder
├── 🚀 run_indicator.mjs      # Data population
├── 📁 spec/
│   ├── 📋 hyperschema/       # Schema definitions
│   └── 🗄️ hyperdb/          # Database structure
└── 🗃️ my-indicators.db/     # HyperDB database
```

---

## 🎮 **How to Use**

### Step 1: 📋 **Select Indicator**
Choose from the dropdown menu:
- 💰 Gross Domestic Product
- 📈 Inflation Rate  
- 👥 Unemployment Rate
- 🌍 Total Population

### Step 2: 🔄 **Load Data**
Click the **"Load Data"** button to query the database

### Step 3: 📊 **Analyze Charts**
View interactive visualizations with:
- 📅 Timeline from 2010-2024
- 💹 Proper unit formatting
- 📊 Statistical insights

---

## 🛠️ **Technology Stack**

| Component | Technology | Purpose |
|-----------|------------|---------|
| 🗄️ **Database** | HyperDB | Ultra-fast data storage |
| 🖥️ **Backend** | Node.js + Express | API server |
| 🎨 **Frontend** | HTML + CSS + JS | User interface |
| 📊 **Charts** | Chart.js | Data visualization |
| 📦 **Schema** | Hyperschema | Type-safe data models |

---

## 📈 **API Endpoints**

| Endpoint | Method | Description |
|----------|--------|-------------|
| 🏠 `/` | GET | Dashboard interface |
| 📊 `/api/indicators` | GET | List all indicators |
| 📈 `/api/indicator/:id` | GET | Get indicator data |
| ❤️ `/api/health` | GET | Health check |

---

## 🎯 **Key Features Implemented**

### ✅ **Database Architecture**
- 🏗️ Schema builder for economic indicators
- 📊 Time series data storage
- 🔍 Efficient querying system
- 💾 Persistent data storage

### ✅ **Dashboard Interface**
- 🎨 Beautiful, responsive design
- 📱 Mobile-friendly layout
- 🔄 Dynamic data loading
- 📊 Interactive visualizations

### ✅ **Data Visualization**
- 📈 Years on X-axis (2010-2024)
- 💰 Values on Y-axis with units
- 🎨 Colorful gradient charts
- 📊 Statistical summaries

### ✅ **Smart Features**
- 🎯 Dropdown populated from database
- 🔄 One-click data loading
- ⚡ Loading states & error handling
- 📱 Responsive design

---

## 🎭 **Created by Storyteller**

This **Pear Babies** app showcases the power of HyperDB for building fast, beautiful data visualization applications. The dashboard transforms complex economic data into intuitive, interactive charts that anyone can understand.

---

## 📝 **License**

ISC License - Feel free to explore, learn, and build upon this work!

---

## 🌟 **Get Started Today!**

```bash
git clone <repository>
cd peardashboard
npm install
node dashboard.js
```

**Visit:** 🌐 [http://localhost:3000](http://localhost:3000)

---

<div align="center">

### 🎉 **Happy Data Visualization!** 📊

*Built with ❤️ by Storyteller for the Pear Babies ecosystem*

</div>