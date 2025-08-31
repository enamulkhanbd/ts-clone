# TokenFlow: A Design Token Management App

TokenFlow is a standalone web application for managing design tokens, inspired by the powerful workflow of Tokens Studio for Figma. It provides a web-based interface to create, organize, and manage your design system's foundational styles.

**Please Note:** This is a web application and not a direct Figma plugin. It runs in your browser.

![TokenFlow App Screenshot](https://i.imgur.com/2Y4I4I2.png)

## Features

*   **Token Management:** Create, edit, and delete design tokens for colors, spacing, typography, borders, and more.
*   **Token Sets:** Organize your tokens into different sets. You can use a flat structure (e.g., `global`) or a nested folder-like structure (e.g., `colors/foundation`).
*   **AI-Powered Suggestions:** Use the integrated AI assistant to suggest descriptive and conventional names for your tokens based on their properties.
*   **Resizable Interface:** The UI panels are resizable, allowing you to customize your workspace.
*   **Provider Sync (Mocked):** The interface includes settings to connect to GitHub and Azure DevOps for token synchronization. *The connection logic is currently a simulation.*
*   **Live Style Injection:** Tokens created in the app are automatically converted to CSS variables and injected into the document, allowing for live previews if you were to build components on the same page.

## Tech Stack

*   **Framework:** [Next.js](https://nextjs.org/) (with App Router)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **AI Functionality:** [Genkit](https://firebase.google.com/docs/genkit)
*   **Forms:** [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)

## Getting Started

Follow these instructions to set up and run the project on your local machine.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (version 18 or later recommended) and npm installed on your computer.

### Installation

1.  **Clone the Repository:**
    First, clone your GitHub repository to your local machine.
    ```bash
    git clone <your-repository-url>
    cd <your-repository-name>
    ```

2.  **Install Dependencies:**
    Navigate to the project directory in your terminal and run the following command to install all the necessary packages defined in `package.json`.
    ```bash
    npm install
    ```

3.  **Run the Development Server:**
    Once the installation is complete, start the Next.js development server.
    ```bash
    npm run dev
    ```

4.  **View the Application:**
    The application should now be running. Open your web browser and navigate to:
    [http://localhost:9002](http://localhost:9002)

You should see the TokenFlow interface live in your browser. Any changes you make to the source code will automatically reload the application.
