import OpenAI from "openai";

class ChatController {
  constructor(model, maxResponseToken) {
    // options
    this.options = {
      model,
      maxResponseToken,
      // !
      baseUrl: "https://router.huggingface.co/v1",
    };
    //
    this.messages = [];
    this.client = new OpenAI({
      // !
      apiKey: process.env.OPENAI_API_KEY,
      ...this.opitons,
    });
  }

  addMessage(prompt) {
    this.messages.push({ role: "user", prompt });
    return this.messages;
  }

  async textSummerization(summerizeText, textToSummerize) {
    const response = await this.message(`${summerizeText}\n${textToSummerize}`);
    return response;
  }

  usage() {}
  addAssistantMessage() {}
  addUserMessage() {}
  initSystemMessage() {}

  async signle_message(instructions, prompt) {
    const response = await this.client.responses.create({
      model: this.model,
      instructions,
      input: prompt,
      ...this.options,
    });

    return response;
  }

  async chat(prompt) {
    const response = await this.client.completions.create({
      model: this.model,
      input: [...this.addMessage(prompt)],
    });

    // !
    this.messages.push(response);
    return response;
  }
}

const chat = new ChatController("gpt-5.2");
chat.chat("Hi").then((res) => res.output_text);
