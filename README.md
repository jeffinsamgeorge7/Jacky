<div align="center">

# JACKY

_Empowering Intelligent Interactions for a Smarter Future_

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=for-the-badge&logo=openai&logoColor=white)](https://openai.com/)

_Built with the tools and technologies_

[![pnpm](https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white)](https://pnpm.io/)
[![MIT License](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![AI](https://img.shields.io/badge/AI-Powered-blue?style=for-the-badge)](https://github.com/jeffinsamgeorge7/Jacky)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-brightgreen?style=for-the-badge)](https://www.ecma-international.org/ecma-262/)
[![OpenAI](https://img.shields.io/badge/GPT--4.1-mini-purple?style=for-the-badge)](https://openai.com/)
[![Tools](https://img.shields.io/badge/Tools-Integrated-red?style=for-the-badge)](https://github.com/jeffinsamgeorge7/Jacky)

</div>

## Table of Contents

- [Overview](#overview)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Usage](#usage)
- [Testing](#testing)

## Overview

Jacky is a developer tool designed to facilitate the integration of AI-powered functionalities into your projects with ease. It combines environment management, secure dependency handling, and seamless OpenAI API access to enable intelligent automation and interactive features.

### Why Jacky?

This project aims to simplify building AI-driven applications by providing a robust foundation for real-time, multi-step conversations and tool integrations. The core features include:

🏗️ **Modular Architecture**: Supports structured tool calls, reasoning, and multi-turn interactions for complex workflows.

🤖 **OpenAI API Integration**: Enables dynamic, AI-powered responses and automation within your app.

🔒 **Secure Dependency Management**: Ensures compatibility and safe environment configuration across Node.js setups.

🔧 **Environment Configuration**: Facilitates seamless setup and integration with environment-specific settings.

🧠 **Intelligent Automation**: Powers interactive assistants capable of fetching data, executing commands, and reasoning through user queries.

## Getting Started

### Prerequisites

This project requires the following dependencies:

- **Programming Language**: JavaScript
- **Package Manager**: pnpm
- **OpenAI API Key**: Required for AI functionality

### Installation

Build Jacky from the source and install dependencies:

1. **Clone the repository:**

```bash
git clone https://github.com/jeffinsamgeorge7/Jacky.git
```

2. **Navigate to the project directory:**

```bash
cd Jacky
```

3. **Install the dependencies:**

Using **pnpm**:

```bash
pnpm install
```

4. **Create environment file:**

Create a `.env` file in the root directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

### Usage

Run the project with:

Using **pnpm**:

```bash
pnpm dev
```

## Testing

Jacky uses the **test** framework. Run the test suite with:

Using **pnpm**:

```bash
pnpm test
```

## Features & Architecture

### Core Capabilities

- **Structured Reasoning**: Implements START → THINK → ACTION → OBSERVE → OUTPUT workflow
- **Tool Integration**: Built-in tools for weather queries and system command execution
- **OpenAI Integration**: Powered by GPT-4.1-mini with JSON response formatting
- **Interactive Processing**: Step-by-step query resolution with transparent thinking process

### Available Tools

- `getWeatherInfo(city)`: Retrieves weather information for specified cities
- `executeCommand(command)`: Executes system commands and returns output

### Environment Setup

The environment file should already be created during installation. If needed, ensure your `.env` file contains:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

### Development Mode

```bash
pnpm run dev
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

Ensure your `OPENAI_API_KEY` is kept secure and never committed to version control. The `executeCommand` tool can run system commands, so use with caution in production environments.
