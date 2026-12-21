
import Anthropic from "@anthropic-ai/sdk";
import "dotenv/config";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function askClaude(prompt: string): Promise<string> {

  const response = await anthropic.messages.create({
    model: "claude-sonnet-5-5",
    max_tokens: 8192,
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  const answer = response.content
    .filter(block => block.type === "text")
    .map(block => block.text)
    .join("\n");

  return answer;
}
