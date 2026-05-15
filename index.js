/**
 * Main application entry point for the GraphQL Server.
 * Sets up the Apollo Server, database connection, and context for authentication.
 */
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import resolvers from "./resolvers/index.js";
import typeDefs from "./schema.js";
import { checkAuth } from "./auth.js";
import cors from "cors";
import connectDB from "./db.connection.js";

await connectDB();

const server = new ApolloServer({
  typeDefs,
  resolvers: resolvers,
  introspection: true,
  formatError: (err) => {
    return err.message;
  },
});
const { url } = await startStandaloneServer(server, {
  listen: { port: 4020 },
  introspection: true,
  context: async ({ req, res }) => {
    let user = await checkAuth(req);
    return { req, res, user };
  },
  cors: {
    credentials: true,
  },
});

console.log(`🚀  Server ready at: ${url}`);
