/**
 * GraphQL Schema Definitions (Type Definitions).
 * Defines Queries, Mutations, Inputs, and Types for Users, Posts, and Comments.
 */
const typeDefs = `#graphql
  #listOfApis(GET,Mutation)
  type Query{
  #listOfApis(GET)
  users: [User]!
  user(id:Int!):User
  comments: [Comment]!
  comment(id:Int!):Comment
  posts: [Post]
  post(id:Int!): Post
}
  
  type Mutation{

    # //user
    addUser(user: UserInput):User
    updateUser(id:Int, user:UserInput): User
    deleteUser(id:Int):String

    # //Post
    addPost(userid:Int, post: PostInput):Post
    updatePost(id:Int, post:PostInput): Post
    deletePost(id:Int):String

   # //Comment
    addComment(postid:Int, comment: CommentInput):Comment
    updateComment(id:Int, comment:CommentInput): Comment
    deleteComment(id:Int):String
  }


# //user
  input UserInput{
    id: ID
    name: String
    username: String
    email: String
    address: AddressInput
    phone: String
    website: String
    company: CompanyInput
  }
  input AddressInput {
    street: String
    suite: String
    city: String
    zipcode: String
    geo: GeoInput
  }

  input GeoInput {
    lat: String
    lng: String
  }
  
  input CompanyInput{
    name: String
    catchPhrase: String
    bs:String
  }


  # //post
  input PostInput{
    userId:ID
    id: ID
    title:String
    body: String
  }

  # //comment
  input CommentInput{
    postId:ID
    id: ID
    name:String
    email: String
    body:String
  }




  type User {
    id: ID
    name: String
    username: String
    email: String
    address: Address
    phone: String
    website: String
    company: Company
    posts: [Post]
  }

  type Address {
    street: String
    suite: String
    city: String
    zipcode: String
    geo: Geo
  }

  type Geo {
    lat: String
    lng: String
  }
  type Company{
    name: String
    catchPhrase: String
    bs:String
  }
  
  type Comment{
    postId:ID
    id: ID
    name:String
    email: String
    body:String
    posts:[Post]
  }

  type Post{
    userId:ID
    id: ID
    title:String
    body: String
    users:[User]
    comments:[Comment]
  }

  `;

export default typeDefs;
