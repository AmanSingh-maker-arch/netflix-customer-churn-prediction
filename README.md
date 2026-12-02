# Netflix Customer Churn Prediction Dashboard

A local customer churn prediction dashboard built using Python, Flask, React and machine learning technologies.

## Project Overview

This project explores customer churn analysis through a dashboard interface. It is designed as a learning project to understand frontend development, backend APIs, database integration and machine learning workflows.

## Technology Stack

- **Frontend:** React, Vite, JavaScript
- **Backend:** Python, Flask
- **Machine Learning:** Scikit-learn, CatBoost, XGBoost
- **Database:** PostgreSQL, SQLAlchemy
- **Tools:** Git, GitHub, VS Code

## Current Features

- Customer churn dashboard interface
- Demo customer prediction using a rule-based calculation
- Sample dashboard statistics
- Sample model comparison metrics
- Simulated model retraining interaction
- Local frontend development environment

## Current Implementation Status

**Important:** The current frontend uses mock API functions for demonstration.

- Predictions currently use a simple rule-based calculation, not live trained-model inference.
- Dashboard statistics and model comparison values are sample data.
- Model retraining is simulated.
- The Flask backend, database and ML pipeline code are included in the repository but are not currently integrated with the frontend demo.

## Running the Frontend Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/AmanSingh-maker-arch/netflix-customer-churn-prediction.git
   ```

2. Navigate to the frontend directory:

   ```bash
   cd netflix-customer-churn-prediction/frontend
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## Future Improvements

- Integrate the frontend with the Flask backend.
- Connect the prediction interface to the trained ML pipeline.
- Implement persistent prediction history.
- Complete PostgreSQL integration.
- Implement actual model retraining and evaluation.
- Improve dashboard analytics and validation.

## Learning & Attribution

This repository is a local learning adaptation of the original project:

https://github.com/samarpratapsingh67/Self-Learning-Customer-Churn-Model

The original project's license is included in this repository. Please refer to the LICENSE file.

---

**Project Status:** In Progress  
**Deployment:** Local development / demo
