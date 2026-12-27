# SORTIVA — AI Email Organisation App

A responsive, interactive front-end foundation for SORTIVA, a cross-platform email organisation product.

## Run locally
Open `index.html` in a browser. No build step is required.

## Included in this first build
- Responsive desktop and mobile layout
- Smart inbox with sample messages
- Category navigation and filters
- Search across sample messages
- Star/important messages
- Open message previews
- Bulk select, mark read and archive
- Daily briefing preview
- Basic navigation and empty states

## Important
This version uses fictional sample email data. Gmail, Outlook and Yahoo are not connected yet. Live provider access requires OAuth consent and secure backend token handling. AI sorting, reply drafting, sending, deleting and other provider actions must be implemented against the connected providers, with confirmation gates for important actions.

## Planned architecture
- Frontend: responsive React/TypeScript app (next migration step) or current lightweight static UI for the prototype
- Backend: secure API service
- Database: PostgreSQL/Supabase for user profiles, rules, metadata and preferences
- Email providers: Gmail API, Microsoft Graph, and Yahoo-supported mail access (OAuth/IMAP capabilities subject to provider permissions)
- AI: classification, summaries, extraction and drafting with user-configurable policies
- Security: OAuth, encrypted tokens, least-privilege scopes, audit trail and explicit confirmation for sending/deleting/unsubscribing or other consequential actions

## Suggested first integration milestone
Implement account sign-in and one provider connection end-to-end (Gmail), then add Outlook and Yahoo, background sync, deduplication and user-controlled AI organisation rules.
