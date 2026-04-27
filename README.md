# protectAsset

## 1. Project Overview

`protectAsset` is a very simple full-stack app for tracking official sports media assets.
It helps a sports organization store media records and review them in one place so they can
notice important assets that may need protection from unauthorized use.

### Key features

- Create a new asset
- View all assets
- View one asset in detail
- Update an asset
- Delete an asset

## 2. Tech Stack

### Frontend

- Next.js
- Tailwind CSS
- Axios

### Backend

- Node.js
- Express.js
- CORS

### Storage

- In-memory array inside the backend
- Data resets whenever the server restarts

## 3. Folder Structure

```bash
project-root/
├── client/
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── package.json
│   ├── postcss.config.js
│   └── tailwind.config.js
├── server/
│   ├── controllers/
│   ├── data/
│   ├── routes/
│   ├── package.json
│   └── server.js
└── README.md
```

## 4. Features

The app includes basic CRUD operations:

- Create item
- View all items
- View single item
- Update item
- Delete item

### Item fields

- `id`
- `title`
- `description`
- `assetType`
- `platform`
- `status`
- `sourceUrl`
- `notes`
- `lastCheckedAt`

## 5. Data Storage

The backend uses a simple JavaScript array as storage.

Important:
When the server restarts, all added or updated data returns to the original starter array.

## 6. Backend Code

Backend files included:

- `server/server.js`
- `server/routes/assetRoutes.js`
- `server/controllers/assetController.js`
- `server/data/assets.js`

## 7. Frontend Code

Frontend pages included:

- Home page to list assets
- Create page
- Edit page
- Single asset details page

Extra beginner-friendly UI improvements:

- Simple status summary cards
- Search by title, description, or platform
- Filter by asset status

Frontend components included:

- `AssetForm`
- `AssetCard`

## 8. Setup Commands

### Backend

```bash
cd server
npm init -y
npm install express cors nodemon
```

### Frontend

Because this project uses Next.js, install these packages instead of Vite:

```bash
cd client
npm install
```

If you want to create the frontend manually from scratch, the main packages are:

```bash
npm install next react react-dom axios
npm install -D tailwindcss postcss autoprefixer
```

## 9. Run Commands

### Backend

```bash
cd server
npm run dev
```

### Frontend

```bash
cd client
npm run dev
```

Frontend runs on `http://localhost:3000`

Backend runs on `http://localhost:5000`

## 10. How to Test

1. Open the home page and check the starter assets.
2. Create a new asset.
3. View the new asset from the list.
4. Edit the asset title or description.
5. Delete the asset and confirm it disappears from the list.

## 11. Future Improvements

- Add authentication
- Add a database like MongoDB
- Add search and filter
- Add asset status like `flagged`, `safe`, or `under review`
- Improve the UI
