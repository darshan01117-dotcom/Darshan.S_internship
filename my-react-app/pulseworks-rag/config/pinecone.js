const { Pinecone } = require("@pinecone-database/pinecone");

const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY || "missing-pinecone-api-key",
});

module.exports = pinecone;
