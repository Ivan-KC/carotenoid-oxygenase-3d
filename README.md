# Carotenoid Oxygenase – Interactive 3D Visualization

An interactive, installable Progressive Web App (PWA) for exploring the structure and biological function of carotenoid oxygenase through 3D molecular visualization and an animated enzymatic reaction.

## Overview

Carotenoid oxygenases are enzymes involved in the oxidative cleavage of carotenoids, producing biologically important molecules such as retinal, a precursor of vitamin A.

This project focuses on **Carotenoid Oxygenase (PDB ID: 2BIW)**, an enzyme from the cyanobacterium Synechocystis sp. PCC 6803.

The application provides an interactive environment to explore the enzyme's molecular structure, understand its different levels of protein organization, and visualize the cleavage of beta-carotene into two retinal molecules.

## Features

- **Interactive 3D Molecular Viewer:** Explore the protein structure, rotate and zoom the molecular model, and inspect individual atoms and molecular components.
- **Protein Structure:** Visualize the primary, secondary, tertiary, and quaternary levels of protein organization.
- **Beta-Carotene Simulation:** Explore the interaction between beta-carotene and the enzyme's iron-containing active site.
- **Enzymatic Reaction Animation:** Visualize the oxidative cleavage of beta-carotene at the 15,15' double bond, producing two retinal molecules.
- **Atom Information:** Select atoms to inspect their chemical elements, residues, chains, and molecular roles.
- **Bilingual Interface:** Switch between English and Spanish.
- **Dark and Light Themes:** Adapt the interface to different viewing preferences.
- **Progressive Web App:** Install the application on compatible devices and access it offline.

## Scientific Background

The enzyme represented by PDB structure 2BIW belongs to the carotenoid oxygenase family.

Its active site contains a non-heme iron center coordinated by four histidine residues. This iron center plays an essential role in the oxidative cleavage of carotenoid substrates.

The application focuses on the reaction involving beta-carotene:

1. Beta-carotene interacts with the enzyme's active site.
2. The iron-containing catalytic center participates in the oxidative cleavage process.
3. The carbon-carbon double bond at positions 15 and 15' is cleaved.
4. Two retinal molecules are produced.

Retinal is biologically important because it can be converted into retinol (vitamin A) through subsequent metabolic reactions.

## Technologies

The project was developed using the following technologies:

- **React 19:** User interface and component architecture
- **TypeScript:** Static typing and maintainable code
- **Vite:** Development server and build tooling
- **3Dmol.js:** Interactive molecular visualization
- **React Router:** Client-side navigation
- **CSS:** Responsive interface, themes, and animations
- **Lucide React:** Interface icons
- **vite-plugin-pwa:** Progressive Web App functionality
- **GitHub Actions:** Automated build and deployment

## Molecular Data

The application uses locally stored molecular structures to support offline functionality.

- **2BIW:** Carotenoid oxygenase protein structure obtained from the Protein Data Bank (PDB).

- **Beta-carotene:** Molecular structure used in the enzymatic simulation.

- **Retinal:** Molecular structures representing the two products of the cleavage reaction.

Molecular files are stored locally in the application's `public/models/` directory.

## Installation and Development

### Requirements:

- Node.js
- npm

### 1. Clone the repository

```bash
git clone https://github.com/Ivan-KC/carotenoid-oxygenase-3d.git
cd carotenoid-oxygenase-3d
```

### 2. Install dependencies:

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

### 5. Preview the production build

```bash
npm run preview
```

## Project Structure

carotenoid-oxygenase-3d/
├── public/
│   └── models/
│       ├── 2BIW.pdb
│       ├── 2BIW_clean.pdb
│       ├── beta-carotene.sdf
│       ├── retinal-left.sdf
│       └── retinal-right.sdf
├── src/
│   ├── components/
│   ├── i18n/
│   ├── pages/
│   ├── styles/
│   ├── utils/
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── README.md
└── vite.config.ts

## Offline Support

This application is designed as an offline-first Progressive Web App.

Molecular structures and other required assets are stored locally, avoiding external API requests during normal application usage.

Once the application has been installed and its resources cached, it can be accessed without an internet connection.

## Deployment

The project can be built and deployed as a static website. GitHub Actions is used to automate the deployment workflow.
