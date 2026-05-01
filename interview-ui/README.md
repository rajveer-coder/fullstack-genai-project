# Interview UI

This project is a React application designed to provide a user interface for generating interview reports. It allows users to input job descriptions, upload resumes, and provide self-descriptions.

## Project Structure

```
interview-ui
├── src
│   ├── App.jsx                # Main component that sets up routing and renders the Home component
│   ├── index.jsx              # Entry point for the React application
│   ├── features
│   │   └── interview
│   │       ├── pages
│   │       │   └── Home.jsx   # Home component for the interview feature
│   │       └── style
│   │           └── home.scss   # Styles specific to the Home component
│   └── styles
│       └── globals.scss       # Global styles for the application
├── package.json               # Configuration file for npm
├── .gitignore                 # Specifies files and directories to ignore by Git
└── README.md                  # Documentation for the project
```

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd interview-ui
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the application:**
   ```bash
   npm start
   ```

## Usage

- Navigate to the home page to access the interview input form.
- Enter the job description in the provided text area.
- Upload your resume using the file upload option.
- Provide a self-description in the designated text area.
- Click the "Generate Interview Report" button to process the inputs.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.