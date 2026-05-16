/**
 * Main application entry point for the GraphQL Server.
 * Initializes the Apollo Server with type definitions and resolvers.
 */
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import typeDefs from "./typedefs.js";
import resolvers from "./resolvers.js";

const server = new ApolloServer({
  typeDefs: typeDefs,
  resolvers: resolvers,
});
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`🚀  Server ready at: ${url}`);
