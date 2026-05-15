# GraphQL Blog API

A complete GraphQL API built with Node.js, Apollo Server, and MongoDB for managing a blog-like system. It includes features for users, posts, and comments, along with JWT-based authentication.

## Features

- **GraphQL API:** Built using `@apollo/server` and `@apollo/server/standalone`.
- **Database:** MongoDB integration using `mongoose`.
- **Authentication:** JWT-based authentication for securing endpoints and mutations. Password hashing is handled via `bcrypt`.
- **Entities:**
  - **Users:** Registration, login, CRUD operations.
  - **Posts:** Create, read, update, delete posts associated with users.
  - **Comments:** Add, update, delete comments on posts.

## Tech Stack

- **Runtime:** Node.js
- **API Framework:** Apollo Server (`@apollo/server`), GraphQL
- **Database ODM:** Mongoose (`mongoose`)
- **Security & Auth:** `bcrypt` (password hashing), `jsonwebtoken` (auth tokens), `cors`
- **Environment:** `dotenv`
- **Development Tool:** `nodemon`

## Prerequisites

- Node.js (v18+ recommended)
- MongoDB instance (local or MongoDB Atlas)

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Variables:**
   The project requires a `.env` file for configuration. (A sample structure is provided based on the code):
   Create a `.env` file in the root directory and add:
   ```env
   # Add your MongoDB Connection URI here
   # MONGO_URI=mongodb://127.0.0.1:27017/your_db_name
   # Add your JWT Secret Key here
   # JWT_SECRET=your_super_secret_key
   ```
   *Note: Check `db.connection.js` and `auth.js` for the exact environment variable names expected.*

## Running the Application

To start the server in development mode (which uses `nodemon` for auto-reloading):

```bash
npm start
```

The server will be available at: `http://localhost:4020/`

You can access the Apollo Sandbox / GraphQL Playground at the URL above to interactively test your queries and mutations.

## GraphQL Schema Overview

### Queries

- `users: [User]!`: Retrieve a list of all users.
- `user(_id: ID!): User`: Retrieve a specific user by their ID.
- `posts: [Post]`: Retrieve all posts.
- `post(_id: ID!): Post`: Retrieve a specific post by its ID.
- `comments: [Comment]!`: Retrieve all comments.
- `comment(_id: ID!): Comment`: Retrieve a specific comment by its ID.

### Mutations

**Authentication:**
- `register(user: UserInput): User`: Register a new user and hash their password.
- `login(user: UserInput): String`: Login with username/email and password to receive a JWT string.

**User Management:**
- `addUser(user: UserInput): User`
- `updateUser(_id: ID, user: UserInput): User`
- `deleteUser(_id: ID): String`

**Post Management:**
- `addPost(userid: ID, post: PostInput): Post`
- `updatePost(id: ID, post: PostInput): Post`
- `deletePost(id: ID): String`

**Comment Management:**
- `addComment(postid: ID, comment: CommentInput): Comment`
- `updateComment(id: ID, comment: CommentInput): Comment`
- `deleteComment(id: ID): String`

## Authentication Usage

To execute protected mutations or queries that require an authenticated user, you must pass the JWT in your request cookies.

1. Execute the `login` mutation to get a token string.
2. In the Apollo Server Playground (or your frontend client), add the token to the HTTP Headers under the `Cookie` key:
   ```json
   {
     "Cookie": "token=YOUR_TOKEN_HERE"
   }
   ```
The server context in `index.js` automatically validates the cookie using the `checkAuth(req)` utility and attaches the current `user` to the GraphQL context.

## Project Structure

- `index.js`: The main entry point that configures and starts the Apollo Server.
- `schema.js`: Contains the GraphQL type definitions (Queries, Mutations, Inputs, and Types).
- `resolvers/`: Directory containing the implementation logic for GraphQL queries and mutations.
- `models/`: Mongoose database models for Users, Posts, and Comments.
- `auth.js`: Utility functions for JWT verification and context extraction.
- `db.connection.js`: MongoDB connection setup.
