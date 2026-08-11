# 🏡 Modern Home Decor – Interior Design Website

A modern and elegant **Interior Design Website** built with **React.js**. This project showcases creative interior concepts with a clean, minimal, and visually appealing design. Users can explore different interior design concepts and view detailed information about individual spaces such as bedrooms.

## ✨ Features

* 🏠 Modern and attractive Home Page
* 🛏️ Detailed Bedroom Interior Design Page
* 🎨 Creative interior design concepts
* 🖼️ High-quality interior design images
* 📱 Responsive and clean user interface
* 🧭 Page navigation using React Router
* 🔙 Back to Home functionality
* 📋 Detailed project overview and design philosophy
* 💰 Estimated material and cost summary
* 🎯 Reusable CSS Modules for styling

## 🛠️ Technologies Used

* **React.js**
* **React Router DOM**
* **CSS Modules**
* **JavaScript (ES6+)**
* **Vite**
* **HTML5**
* **CSS3**
## 🏠 Home Page

The Home Page introduces the interior design website with a large hero section containing:

* Welcome message
* Modern Home Decor heading
* Interior design description
* **Get Started** and **Learn More** buttons
* Creative interior design concept gallery

The first bedroom concept image is clickable and takes the user to the detailed **Bedroom Page**.

## 🛏️ Bedroom Page

The Bedroom Page provides detailed information about a cozy minimalist bedroom concept.

### Project Overview

The page explains how modern minimalism, warm textures, functional furniture, and clean architectural lines are combined to create a comfortable and relaxing bedroom.

### Design Theory & Philosophy

The project includes several interior design principles:

* **Spatial Harmony & Balance**
* **Ambient Lighting Psychology**
* **Biophilic Design Integration**
* **Monochromatic Depth Strategy**
* **Ergonomic Functionality**
* **Material Selection & Tactility**

### Estimated Material & Cost

The page also presents an estimated cost summary for:

| Material / Item                  | Estimated Cost |
| -------------------------------- | -------------: |
| Custom Curved Accent Headboard   |           $450 |
| Floating Minimalist Nightstands  |           $180 |
| Modern Drop-Pendant Fixtures     |           $120 |
| Framed Botanical Art Collection  |            $85 |
| Smart Linear COB LED Strip Setup |            $95 |

## 🧭 Navigation

The project uses **React Router DOM** for page navigation.

Example routes:

```text
/          → Home Page
/bedroom   → Bedroom Details Page
```

The `useNavigate()` hook is used to navigate between pages.

Example:

```jsx
const navigate = useNavigate();

<img
  src="bedroom-image-url"
  alt="Bedroom Concept"
  onClick={() => navigate("/bedroom")}
/>
```

The Bedroom page also includes a back button:

```jsx
<button onClick={() => navigate("/")}>
  ← BACK TO HOME
</button>
```

## 🎨 Styling

The project uses **CSS Modules**, which keeps the styling of each page separate and prevents class-name conflicts.

```text
Home.module.css
Bedroom.module.css
```

This approach makes the project easier to maintain and organize.

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project

```bash
cd modern-home-decor
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

The project will run on the local Vite development server.

## 📦 Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 📸 Project Highlights

* Modern interior design landing page
* Minimalist visual layout
* Interactive concept gallery
* Dedicated bedroom details page
* Responsive image presentation
* Clean navigation experience
* Detailed interior design information
* Material and pricing section

## 🎯 Project Purpose

The purpose of this project is to create a modern digital platform for showcasing **interior design concepts and home decoration ideas**. It demonstrates the use of React components, routing, CSS Modules, interactive elements, and responsive UI design.

## 👩‍💻 Developer

**Minahal Imran**

Computer Science Student & Frontend Developer

### Skills Demonstrated

* React.js
* JavaScript
* React Router
* CSS Modules
* Responsive Web Design
* UI/UX Design
* Component-Based Development

## 📄 License

This project is created for **educational and portfolio purposes**.
