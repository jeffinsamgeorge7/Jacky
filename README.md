# Jacky

An intelligent AI assistant that processes user queries through a structured thinking methodology, equipped with tool capabilities for weather information and system command execution.

## Features

- **Structured Reasoning**: Implements START → THINK → ACTION → OBSERVE → OUTPUT workflow
- **Tool Integration**: Built-in tools for weather queries and system command execution
- **OpenAI Integration**: Powered by GPT-4.1-mini with JSON response formatting
- **Interactive Processing**: Step-by-step query resolution with transparent thinking process

## Available Tools

- `getWeatherInfo(city)`: Retrieves weather information for specified cities
- `executeCommand(command)`: Executes system commands and returns output

## Prerequisites

- Node.js (version 14 or higher)
- pnpm package manager
- OpenAI API key

## Installation

1. Clone the repository:

```bash
git clone https://github.com/jeffinsamgeorge7/Jacky.git
cd Jacky
```

2. Install dependencies:

```bash
pnpm install
```

3. Create a `.env` file in the root directory:

```env
OPENAI_KEY=your_openai_api_key_here
```

## Usage

### Development Mode

```bash
pnpm run dev
```

### Standard Execution

```bash
node index.js
```

## How It Works

The assistant follows a structured approach to query resolution:

1. **START**: Receives user query
2. **THINK**: Analyzes the query multiple times to ensure clarity
3. **ACTION**: Calls appropriate tools when needed
4. **OBSERVE**: Processes tool outputs
5. **OUTPUT**: Provides final response to user

### Example Workflow

```
User Query: "What is the weather in Patiala?"
↓
THINK: User is asking for weather information
THINK: Need to use getWeatherInfo tool with "Patiala" as input
ACTION: Call getWeatherInfo("Patiala")
OBSERVE: "42 Degree C"
THINK: Weather data received successfully
OUTPUT: "The weather in Patiala is 42 Degree C, which is quite hot."
```

## Configuration

The system prompt and available tools can be customized by modifying the `SYSTEM_PROMPT` and `TOOLS_MAP` constants in `index.js`.

## Dependencies

- `openai`: OpenAI API client for GPT integration
- `dotenv`: Environment variable management

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**JEFFIN SAM GEORGE**  
GitHub: [@jeffinsamgeorge7](https://github.com/jeffinsamgeorge7)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Security Note

Ensure your OpenAI API key is kept secure and never committed to version control. The `executeCommand` tool can run system commands, so use with caution in production environments.
