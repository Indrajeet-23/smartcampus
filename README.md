# Smart Campus ERP

A starter monorepo for a college ERP with:
- Web dashboard (React + Vite)
- Mobile app starter (Expo / React Native)
- Python backend (Django REST Framework)
- MySQL-ready configuration

## Important
This is a runnable foundation, not a production-ready attendance/biometric system.
Face verification, GPS geofencing, QR session validation, push notifications and integrations
must be configured and tested with the college's consent and authorized data.

## Requirements
- Python 3.11+
- Node.js 20+
- MySQL 8+ (or SQLite for quick local development)

## 1. Backend
```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate
pip install -r requirements.txt
copy .env.example .env   # Windows
# cp .env.example .env   # macOS/Linux
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```
API: http://127.0.0.1:8000/api/health/
Admin: http://127.0.0.1:8000/admin/

By default the starter uses SQLite so it runs immediately. To use MySQL, set DB_ENGINE=mysql
and fill DB_NAME, DB_USER, DB_PASSWORD, DB_HOST and DB_PORT in `.env`.

## 2. Web frontend
In a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the URL printed by Vite (usually http://localhost:5173).

## 3. Mobile app
```bash
cd mobile
npm install
npx expo start
```
Use Expo Go on a phone or an emulator. Set `EXPO_PUBLIC_API_URL` in `mobile/.env`
to the backend URL reachable from your phone. For a physical phone, use your computer's
LAN IP instead of localhost.

## Initial modules in this foundation
- Role-aware dashboard shell: Student, Teacher, HOD, Admin
- Timetable and campus notices demo data
- Placement eligibility demo data
- Backend health endpoint and Django admin foundation

## Next development milestones
1. Real login, permissions and college master data
2. Timetable, teacher substitution and leave workflows
3. QR attendance with short-lived signed sessions
4. Campus geofence validation
5. Consent-based face verification with secure template handling
6. Placement drives, eligibility rules and applications
7. Forms, sports/events and push notifications
8. College-authorized integration/import from the existing ERP

## Security notes
- Never share your college ERP password in chat or commit secrets to Git.
- Do not store raw face photos/templates in public storage.
- GPS should be collected only during an explicitly started attendance session and only with notice/consent.
- Use HTTPS, audit logs, rate limits and server-side verification before production.
