import dotenv from "dotenv";
dotenv.config(); // MUST be first

import Fastify from "fastify";
import cors from "@fastify/cors";
import recommendRoute from "./routes/recommend.js";

const fastify = Fastify({ logger: true });

await fastify.register(cors, {
  origin: true,
  methods: ["GET", "POST", "OPTIONS"]
});

await fastify.register(recommendRoute);

fastify.listen({ port: 5000, host: "0.0.0.0" }, () => {
  console.log("Backend running on http://localhost:5000");
});
