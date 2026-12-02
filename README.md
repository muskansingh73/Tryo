# Tryo (MERN) - business website with SEO checker

Requires Node 18 or newer and MongoDB (local or Atlas).

1. API:    cd server && cp .env.example .env && npm install && npm run dev
2. Client: cd client && npm install && npm run dev
3. Open http://localhost:5173

Pages: Home, About us, Services, SEO checker, Projects, Plans, Contact us.
- Contact form messages are saved in the `contacts` collection.
- SEO checks are saved in `seochecks` (useful for follow-up leads).
- Edit services, projects and plans in client/src/data.js.
- Banner image: client/public/images/hero.svg. To use a photo, add hero.jpg there and change the src in Hero (client/src/pages.jsx).
- Replace the email and phone in ContactForm with your real details.
