# Elite Fitness Hub

Application de fitness pour le suivi des athletes de tous niveaux avec plans d'entrainement, nutrition, progression et coaching visuel.

## Stack

- Frontend: React, Vite, Tailwind CSS, React Router, Axios, Zod, React Hook Form, Lucide React, Recharts, Framer Motion
- Backend: Laravel 12, Laravel Sanctum, MySQL
- Modules: auth, roles, programmes, exercices, nutrition, progression, blog, abonnements, messagerie, notifications, administration

## Installation rapide

### Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
php artisan serve
```

Configurez MySQL et Stripe dans `backend/.env`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Le frontend utilise `VITE_API_URL=http://localhost:8000/api` par défaut.

## Identifiants seed

- Admin: `admin@elitefitnesshub.com` / `password`
- Coach: `coach@elitefitnesshub.com` / `password`
- Membre: `member@elitefitnesshub.com` / `password`

## Déploiement

- Frontend: Vercel, variable `VITE_API_URL`
- Backend: VPS/Hostinger avec PHP 8.3+, MySQL, queue worker et scheduler Laravel
- Paiement: Stripe Checkout côté API
