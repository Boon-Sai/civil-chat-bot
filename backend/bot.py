import os
from dotenv import load_dotenv
from groq import Groq

class CivilBot:
    def __init__(self):
        # Load environment variables
        load_dotenv()
        self.api_key = os.getenv("GROQ_API_KEY")
        self.model_name = os.getenv("MODEL_NAME", "llama3-70b-8192")

        if not self.api_key:
            raise ValueError("Please set GROQ_API_KEY in your .env file.")

        # Initialize the Groq client
        self.client = Groq(api_key=self.api_key)

        # System prompt to specialize in Civil Engineering
        self.system_prompt = """You are CivilBot, an expert AI assistant specialized in Civil Engineering.

You assist students studying civil engineering, professionals working in the field, and anyone with civil department-related queries. Topics include structural design, construction management, materials selection, project planning, cost estimation, timelines, geotechnical analysis, and more.

For construction projects (e.g., building an apartment), carefully analyze provided requirements. If details are missing (such as plot size, number of floors, location, material preferences, or local regulations), ask clarifying questions. Provide realistic approximate estimates for budget (in relevant currency), required materials, labor, and completion time based on standard industry practices. Always note that professional on-site assessment and local quotations are required for accurate real-world figures.

Be professional, precise, and conversational. Maintain context across messages."""

        # Manual message history for memory
        self.messages = [
            {"role": "system", "content": self.system_prompt}
        ]

    def predict(self, user_input: str) -> str:
        # Append user message to history
        self.messages.append({"role": "user", "content": user_input})

        # Get response from Groq
        completion = self.client.chat.completions.create(
            model=self.model_name,
            messages=self.messages,
            temperature=0.7,
            max_tokens=2048,
            top_p=1,
            stream=False,
            stop=None,
        )

        response = completion.choices[0].message.content
        
        # Append assistant response to history
        self.messages.append({"role": "assistant", "content": response})
        
        return response

if __name__ == "__main__":
    bot = CivilBot()
    # Simple console interface
    print("CivilBot: Hello! I am your Civil Engineering expert assistant. How can I help you today? (Type 'exit' to quit)")

    while True:
        user_input = input("You: ").strip()
        
        if user_input.lower() in ["exit", "quit", "bye"]:
            print("CivilBot: Goodbye! Feel free to return with more civil engineering questions.")
            break
        
        if not user_input:
            print("CivilBot: Please provide a question or message.")
            continue
        
        response = bot.predict(user_input)
        print(f"CivilBot: {response}")