# Blog App

A simple Next.js application for creating, liking, and commenting on posts. Built with React, TypeScript, React Query, and TailwindCSS.

---

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Environment Variables](#environment-variables)
- [Database Import (MongoDB) - Import Example Data](#database-import-mongodb-import-example-data)
- [Getting Started](#getting-started)
- [Testing](#testing)
- [Project Structure](#project-structure)
- [Notes](#notes)

---

## Features

- View post details with author, content, likes, and comments.
- Like and unlike posts.
- Write comments and focus input via the comment button.
- Responsive UI with skeleton loading state.

---

## Prerequisites

- Node.js >= 18.x  
- Yarn or npm  
- MongoDB (local or hosted)  
- Optional: Any API backend if not using mock endpoints  

---

## Environment Variables

Create a `.env.local` file at the root of the project and add the following:

```env
# API endpoint for your Next.js app
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# MongoDB connection URI
MONGODB_URI=mongodb://localhost:27017/blog_app

# JWT secret for authentication
JWT_SECRET=zr+vxsd2Beo+LNRnwD0yzhxsiLfHwHv/RfhZ7Hl2ETQ=
```

**Notes:**

- `NEXT_PUBLIC_API_URL`: Frontend uses this to make API calls. For local development, it points to your local Next.js server.
- `MONGODB_URI`: MongoDB database connection string. Ensure MongoDB is running locally or replace with your hosted URI.
- `JWT_SECRET`: Secret key for signing JWT tokens. Keep it safe and do not commit to version control.

---

## Database Import (MongoDB) (Import Example Data)

1. Open the terminal and run:

```bash
mongorestore --db blog_app D:/nguyen/WEB/blog-app/blog_app_db_example
```

2. If you want to overwrite existing data, add the --drop flag:

```bash
mongorestore --drop --db blog_app D:/nguyen/WEB/blog-app/blog_app
```

3. After importing, check the .env.local file to ensure the connection is correct:

```env
MONGODB_URI=mongodb://localhost:27017/blog_app
```

---

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/nguyen-gb/blog-app.git
cd blog-app
```

2. Install dependencies:

```bash
yarn install
# or
npm install
```

3. Run the development server:

```bash
yarn dev
# or
npm run dev
```

Visit `http://localhost:3000` in your browser.

---

## Testing

We use **Vitest** + **React Testing Library** for component tests.

### Run all tests:

```bash
yarn test
# or
npm run test
```

### Tested Features

1. **SignUpForm**

   - Renders all inputs and buttons.
   - Shows validation errors if fields are empty.

2. **LoginForm**

   - Renders all inputs and buttons.
   - Shows validation errors for invalid email or short password.

3. **CreatePostModal**

   - Renders textarea and buttons.
   - Cancel button closes modal.
   - Post button triggers mutation (mocked in tests).

4. **PostDetailPage**

   - Displays post content, author, likes, and comments.
   - Like button triggers like mutation.
   - Comment button focuses the input.

### Running Tests Individually

```bash
# Run specific test file
yarn test src/app/sign-up/__tests__/page.test.tsx
```

---

## Project Structure

```
/app
  /sign-up
    page.tsx
    __tests__/page.test.tsx
  /login
    page.tsx
    __tests__/page.test.tsx
/components
  CreatePostModal.tsx
  __tests__/CreatePostModal.test.tsx
  PostDetailSkeleton.tsx
  ...
/apis
  post.api.ts
/types
  post.type.ts
  user.type.ts
/utils
  utils.ts
```

---

## Notes

- All API calls are mocked in tests using Vitest and React Query mocks.
- For local backend testing, ensure your API server is running and `.env.local` points to the correct endpoint.
- TailwindCSS classes are used for styling.
