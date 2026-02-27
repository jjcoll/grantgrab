# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Frontend development
npm run dev          # Start Vite dev server (http://localhost:5173)
npm run build        # TypeScript compile + Vite build
npm run lint         # ESLint

# Cloud Functions (from /functions directory)
cd functions
npm run build        # Compile TypeScript
npm run serve        # Build + start Firebase emulators
npm run deploy       # Deploy to Firebase
```

## Architecture

This is a React SPA with Firebase backend for a paid product called "GrantGrab".

### Frontend Stack
- React 19 + TypeScript + Vite
- Tailwind CSS 4 (via @tailwindcss/vite plugin)
- React Router for routing
- Firebase Auth (Google sign-in)

### Backend Stack
- Firebase Cloud Functions (Node 18)
- Mollie for payment processing
- Firestore for payment records

### Key Patterns

**Authentication Flow**: `src/context/AuthContext.tsx` provides auth state via React Context. Uses Firebase custom claims (`hasPaid`) to track payment status.

**Protected Routes**: `src/components/ProtectedRoute.tsx` guards `/app` route, redirecting unpaid/unauthenticated users to `/login`.

**Payment Flow**:
1. User signs in with Google
2. Frontend calls `createCheckout` Cloud Function with Firebase ID token
3. Function creates Mollie payment and returns checkout URL
4. After payment, Mollie calls `mollieWebhook` which sets `hasPaid` custom claim
5. Frontend refreshes token to get updated claims

### Route Structure
- `/` - Landing page (public)
- `/login` - Authentication + payment
- `/success` - Post-payment redirect
- `/app` - Protected main application

## Environment Variables

Frontend (`.env`): Firebase config with `VITE_` prefix + `VITE_FUNCTIONS_URL`

Functions (`functions/.env`): `MOLLIE_API_KEY`, `BASE_URL`
