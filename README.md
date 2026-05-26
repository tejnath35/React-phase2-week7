Task Manager

A small React + Vite application that fetches country data from the REST Countries API and displays searchable country cards.

Features
React 19 + Vite application
Tailwind CSS styling
Search countries by name with a debounced input
Displays country flag, capital, population, and region
Fetches live data from https://restcountries.com/v3.1/all
Getting Started
Install dependencies
npm install
Start the development server
npm run dev
Build for production
npm run build
Preview the production build
npm run preview
Project Structure
src/App.jsx — main app and data fetch logic
src/components/SearchBar.jsx — debounced search input
src/components/CountryList.jsx — grid layout for country cards
src/components/CountryCard.jsx — individual country details card
Notes
The app fetches the following country fields: name, capital, flags, population, and region
If the API request fails, the app displays an error message
Scripts
npm run dev — start Vite dev server
npm run build — build optimized production bundle
npm run preview — preview the production build
npm run lint — run ESLint checks