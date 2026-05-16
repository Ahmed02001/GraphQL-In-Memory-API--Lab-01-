import { Comments, Posts, Users } from "./_db.js";

/**
 * GraphQL Resolvers defining the implementation for Queries, Mutations, and Type relations.
 * Data is managed in-memory using the imported mock arrays.
 */
const resolvers = {
  Query: {
    users: () => {
      return Users;
    },
    user: (_, { id }) => {
      return Users.find((user) => user.id == id);
    },
    comments: () => {
      return Comments;
    },
    comment: (_, { id }) => {
      return Comments.find((comment) => comment.id == id);
    },
    posts: () => {
      return Posts;
    },
    post: (_, { id }) => {
      return Posts.find((post) => post.id == id);
    },
  },

  User: {
    posts: (parent) => {
      return Posts.filter((post) => post.userId === parent.id);
    },
  },

  Post: {
    users: (parent) => {
      return Users.filter((user) => user.id === parent.userId);
    },
    comments: (parent) => {
      return Comments.filter((comment) => comment.postId === parent.id);
    },
  },
  Comment: {
    posts: (parent) => {
      return Posts.filter((post) => post.id === parent.postId);
    },
  },

  Mutation: {
    //User
    addUser: (_, { user }) => {
      let newUser = { ...user, id: Users[Users.length - 1].id + 1 };
      Users.push(newUser);
      return newUser;
    },
    updateUser: (_, { id, user }) => {
      let oldUser = Users.find((user) => user.id === id);
      let newUser = { ...oldUser, ...user };
      Object.assign(oldUser, newUser);
      return newUser;
    },
    deleteUser: (_, { id }) => {
      let index = Users.findIndex((user) => user.id === id);
      Users.splice(index, 1);
      return "User Deleted Successfully!!!!";
    },

    //Post
    addPost: (_, { userid, post }) => {
      let newPost = {
        ...post,
        id: Posts[Posts.length - 1].id + 1,
        userId: userid,
      };
      Posts.push(newPost);
      return newPost;
    },
    updatePost: (_, { id, post }) => {
      let oldPost = Posts.find((post) => post.id === id);
      let newPost = { ...oldPost, ...post };
      Object.assign(oldPost, newPost);
      return newPost;
    },
    deletePost: (_, { id }) => {
      let index = Posts.findIndex((post) => post.id === id);
      Posts.splice(index, 1);
      return "Post Deleted Successfully!!!!";
    },

    //comment
    addComment: (_, { postid, comment }) => {
      let newComment = {
        ...comment,
        id: Comments[Comments.length - 1].id + 1,
        postId: postid,
      };
      Comments.push(newComment);
      return newComment;
    },
    updateComment: (_, { id, post }) => {
      let oldComment = Comments.find((comment) => comment.id === id);
      let newComment = { ...oldComment, ...comment };
      Object.assign(oldComment, newComment);
      return newComment;
    },
    deleteComment: (_, { id }) => {
      let index = Comments.findIndex((comment) => comment.id === id);
      Comments.splice(index, 1);
      return "Comment Deleted Successfully!!!!";
    },
  },
};

export default resolvers;
