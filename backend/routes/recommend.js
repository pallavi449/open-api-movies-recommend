export default async function recommendRoute(fastify) {
  fastify.post("/recommend", async (req, reply) => {
    const { preference } = req.body;

    try {
      const openai = new (await import("openai")).default({
        apiKey: process.env.OPENAI_API_KEY
      });

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: `Suggest 3-5 movies for: ${preference}` }]
      });

      const movies = response.choices[0].message.content
        .split("\n")
        .filter(Boolean);

      return reply.send({ movies });
    } catch (err) {
      console.error("OpenAI API Error:", err);  // <<--- log it
      return reply.code(500).send({ error: err.message });
    }
  });
}
