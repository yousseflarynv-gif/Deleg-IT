# Deleg-IT 🎓

**Professionnaliser l'administration étudiante à l'INPT**

Plateforme numérique pour les délégués étudiants avec 5 modules intégrés.

## Modules

1. **Collecteur Intelligent** — Collecte et classement automatique des fichiers (renommage NOM_PRENOM_INE, vérification d'intégrité, export ZIP)
2. **Gestionnaire de Trésorerie** — Dashboard de paiement, statuts, reçus certifiés, rapports
3. **Vote Sécurisé** — Authentification institutionnelle, vote unique, résultats temps réel
4. **Hub de Diffusion "Zéro Bruit"** — Notifications intelligentes et prioritaires
5. **Bibliothèque des Promotions** — Archives d'examens, scripts, résumés, guides

## Stack technique

- **Frontend**: React + TypeScript + Vite + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript
- **Base de données**: SQLite (via better-sqlite3)
- **Auth**: JWT + bcrypt avec validation email institutionnel

## Démarrage rapide

### 1. Installer les dépendances

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Lancer le backend (port 3001)

```bash
cd backend
npm run dev
```

### 3. Lancer le frontend (port 5173)

```bash
cd frontend
npm run dev
```

### 4. Accéder à l'application

Ouvrir http://localhost:5173

**Compte démo délégué :**
- Email: `delegate@inpt.ac.ma`
- Mot de passe: `delegate123`

## Structure du projet

```
deleg-it/
├── backend/
│   ├── src/
│   │   ├── index.ts          # Point d'entrée Express
│   │   ├── database.ts       # SQLite schema + init
│   │   ├── middleware/
│   │   │   └── auth.ts       # JWT authentication
│   │   └── routes/
│   │       ├── auth.ts       # Login / Register
│   │       ├── collector.ts  # Module Collecteur
│   │       ├── treasury.ts   # Module Trésorerie
│   │       ├── votes.ts      # Module Vote
│   │       ├── announcements.ts # Hub de Diffusion
│   │       └── library.ts    # Bibliothèque
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.tsx           # Routes principales
│   │   ├── api.ts            # Client Axios
│   │   ├── context/
│   │   │   └── AuthContext.tsx
│   │   ├── components/
│   │   │   └── Layout.tsx    # Sidebar + navigation
│   │   └── pages/
│   │       ├── Login.tsx
│   │       ├── Register.tsx
│   │       ├── Dashboard.tsx
│   │       ├── Collector.tsx
│   │       ├── Treasury.tsx
│   │       ├── Votes.tsx
│   │       ├── Announcements.tsx
│   │       └── Library.tsx
│   └── package.json
└── README.md
```

## Équipe

Projet réalisé dans le cadre académique de l'INPT, encadré par Mme TOUNSNI Karima.
