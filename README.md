# CostMyStartup

CostMyStartup is a Next.js web application designed to help founders and entrepreneurs estimate the potential cost, timeline, and risks associated with building a Minimum Viable Product (MVP). By inputting a startup idea, users receive a detailed analysis that includes a cost breakdown, a recommended team structure, a project roadmap, and a series of actionable insights to de-risk their venture.

The application's core philosophy is to prevent founders from overbuilding and overspending by providing "brutally honest" feedback and data-driven suggestions.

## Key Features

- **Idea Decomposition**: Users can describe their startup idea in plain English. A natural language processing engine (`decompose.js`) analyzes the text and breaks it down into a list of required technical and product features.
- **Dynamic Cost Estimation**: A sophisticated cost engine (`costEngine.js`) calculates the estimated time (in hours) and cost (in INR, USD, etc.) to build the MVP. The calculation is based on the identified features, team size, experience level, and project timeline.
- **Insight & Advice Generation**: An insight engine (`insightEngine.js`) provides several layers of analysis:
    - **Founder Copilot**: Opinionated, actionable advice on how to build the MVP smarter.
    - **Roast My Startup**: Brutally honest feedback that challenges assumptions and highlights potential weaknesses in the idea.
    - **Failure Risk Score**: A calculated score representing the likelihood of failure based on scope, cost, and complexity.
    - **Startup DNA Score**: An overall score for the idea based on cost efficiency, build difficulty, and scalability.
    - **Build vs. Buy**: Recommends using third-party services (e.g., Auth0 for authentication, Stripe for payments) instead of building common features from scratch.
- **Multi-Region Pricing**: Instantly switch cost estimates between India (₹), US ($), and Global ($) pricing models.
- **Shareable Results**: Users can generate a shareable card summarizing their startup analysis.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) 14
- **UI**: [React](https://reactjs.org/), [Tailwind CSS](https://tailwindcss.com/)
- **State Management & Animation**: `use client` hooks, [Framer Motion](https://www.framer.com/motion/)
- **Dependencies**:
    - `recharts`: For data visualization and charts.
    - `lucide-react`: For icons.
    - `clsx`: For constructing CSS class names.

## Project Structure

The project follows a standard Next.js App Router structure. The most critical files are located in the `src/lib/` directory, which contains the core logic and data for the application.

```
e:\CostMyStartup
├── src
│   ├── app\         # Next.js App Router pages (UI)
│   │   ├── analyze
│   │   │   └── page.js  # The main analysis interface
│   │   └── page.js      # The landing page
│   ├── components\  # Shared React components (e.g., Navbar)
│   └── lib
│       ├── data\      # Core data models for the application
│       │   ├── features.js       # Database of all selectable features and their properties
│       │   ├── roles.js          # Hourly rates and descriptions for different team roles
│       │   ├── techstack.js      # "Build vs. Buy" alternative suggestions
│       │   └── templates.js      # Pre-defined sets of features for common startup types
│       └── engine\    # The core logic and calculation engines
│           ├── costEngine.js     # Calculates cost, timeline, and team structure
│           ├── decompose.js      # Analyzes user input to identify features
│           └── insightEngine.js  # Generates advice, roasts, and risk scores
├── package.json
└── README.md
```

### Core Logic Workflow

1.  A user enters their startup idea on the `/analyze` page.
2.  `decompose.js` processes the text, matching keywords against the `features.js` database to create a list of selected features.
3.  This list of features is passed to `costEngine.js`.
4.  `costEngine.js` uses `roles.js` to calculate development hours, team costs, and project timelines.
5.  The feature list and cost results are then fed into `insightEngine.js`.
6.  `insightEngine.js` uses its internal heuristics and data from `techstack.js` to generate a comprehensive set of insights, warnings, and advice.
7.  The final analysis is presented to the user on the results page.

## How to Run the Project Locally

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd CostMyStartup
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.
    - The main landing page is at `/`.
    - The core analysis tool is at `/analyze`.

```
