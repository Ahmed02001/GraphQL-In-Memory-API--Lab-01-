# GraphQL In-Memory API (Lab 01)

A basic GraphQL API built with Node.js and Apollo Server using an in-memory data store. This project serves as an introduction to setting up GraphQL schemas, queries, and mutations. It manages three main entities: Users, Posts, and Comments.

## Features

- **GraphQL API:** Built using `@apollo/server` and `@apollo/server/standalone`.
- **Database:** In-memory mock database using JavaScript arrays (simulated JSON store).
- **Entities & Relations:**
  - **Users:** Can have multiple posts. Support for CRUD operations.
  - **Posts:** Belong to a user and can have multiple comments. Support for CRUD operations.
  - **Comments:** Belong to a post. Support for CRUD operations.

## Tech Stack

- **Runtime:** Node.js
- **API Framework:** Apollo Server (`@apollo/server`), GraphQL (`graphql`)
- **Development Tool:** `nodemon` (for hot-reloading)

## Prerequisites

- Node.js (v18+ recommended)

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

## Running the Application

To start the server in development mode (which uses `nodemon` for auto-reloading):

```bash
npm start
```

The server will be available at: `http://localhost:4000/`

You can access the Apollo Sandbox / GraphQL Playground at the URL above to interactively test your queries and mutations.

## GraphQL Schema Overview

### Queries

- `users: [User]!`: Retrieve a list of all users.
- `user(id: Int!): User`: Retrieve a specific user by their ID.
- `posts: [Post]`: Retrieve all posts.
- `post(id: Int!): Post`: Retrieve a specific post by its ID.
- `comments: [Comment]!`: Retrieve all comments.
- `comment(id: Int!): Comment`: Retrieve a specific comment by its ID.

### Mutations

**User Management:**
- `addUser(user: UserInput): User`
- `updateUser(id: Int, user: UserInput): User`
- `deleteUser(id: Int): String`

**Post Management:**
- `addPost(userid: Int, post: PostInput): Post`
- `updatePost(id: Int, post: PostInput): Post`
- `deletePost(id: Int): String`

**Comment Management:**
- `addComment(postid: Int, comment: CommentInput): Comment`
- `updateComment(id: Int, comment: CommentInput): Comment`
- `deleteComment(id: Int): String`

## Project Structure

- `index.js`: The main entry point that configures and starts the Apollo Server.
- `typedefs.js`: Contains the GraphQL schema type definitions (Queries, Mutations, Inputs, and Types).
- `resolvers.js`: Directory containing the implementation logic for GraphQL queries and mutations mapping to the mock DB.
- `_db.js`: Contains the mock arrays serving as the database for this project.
