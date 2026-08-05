# A Birthday Surprise for Mohanapirasad 🕯️

A small full-stack site built with the MERN stack (MongoDB, Express, React, Node):

- A countdown to July 24
- A "25" hero moment with a flickering candle
- A photo gallery of your own pictures
- A wishes wall where people can leave birthday messages, saved in MongoDB

Design: elegant and minimal — ink-navy background, warm gold accent, serif display type.

## Folder structure

```
birthday-surprise/
  server/      Express + MongoDB API
  client/      React app (Vite)
```

## 1. Set up MongoDB

Pick one:

- **Local MongoDB**: install it from mongodb.com/try/download/community, then run `mongod` in the background.
- **MongoDB Atlas (free, easiest)**: create a free cluster at mongodb.com/cloud/atlas, add a database user, allow your IP, then copy the connection string (looks like `mongodb+srv://user:pass@cluster.mongodb.net/birthday-surprise`).

## 2. Run the backend

```bash
cd server
npm install
cp .env.example .env
# edit .env and paste your MONGODB_URI
npm run dev
```

You should see `Connected to MongoDB` and `Server running on http://localhost:5000`.

## 3. Run the frontend

In a new terminal:

```bash
cd client
npm install
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`). The dev server automatically forwards `/api` calls to the backend.

## 4. Add your own photos

1. Copy image files into `client/public/photos/`.
2. Open `client/src/photos.js` and list each file with a caption:

```js
const photos = [
  { file: "childhood.jpg", caption: "The very beginning" },
  { file: "college.jpg", caption: "SKCET days" },
];
```

## 5. Change the name, date, or age

- Name and age: edit `<Hero name="Mohanapirasad" age={25} />` in `client/src/App.jsx`.
- Birthday date: edit `BIRTH_MONTH` / `BIRTH_DAY` at the top of `client/src/components/Countdown.jsx` (month is 0-indexed, so July = 6).

## 6. Sharing it as a surprise

For the day itself, you have two easy options:

- **Deploy it**: host `server/` on something like Render or Railway (both have free tiers and support MongoDB Atlas), and `client/` on Vercel or Netlify. Set `VITE_API_URL` in the client's environment to your deployed backend's `/api` URL.
- **Show it locally**: just run both `npm run dev` commands on your laptop and share your screen, or connect it to a TV/projector for the surprise moment.

## Notes

- Wishes are stored in MongoDB in a `wishes` collection with `name`, `message`, and a timestamp — nothing else is tracked, no accounts needed.
- The countdown always points to the next July 24, so the page still works if you open it again next year.
