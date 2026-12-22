export const links={github:"https://github.com/prarthanadaibagya",linkedin:"https://www.linkedin.com/in/prarthana-daibagya-a61027289",email:"prarthanadaibagya@gmail.com"};
export type Project={name:string;category:string;summary:string;details:string;stack:string[];repo:string;demo?:string};
export const projects:Project[]=[
{name:"Nepali Diet Recommender",category:"Machine learning",summary:"Clusters Nepali foods by nutritional profile to support diet recommendations.",details:"Uses the Nepal Food Composition Table 2017, StandardScaler and K-Means, with the cluster count chosen by the elbow method and silhouette score. Includes BMI, BMR and TDEE calculations.",stack:["Python","Scikit-learn","Flask","React","PostgreSQL"],repo:"https://github.com/RakeshThapa332/Nepali-Diet-Recommender"},
{name:"CareSphere",category:"Care-support software",summary:"Voice and text support for elderly people and people with disabilities.",details:"Built with Team Lumos. Answers questions from healthcare documents with source citations, and includes JWT authentication and SOS alerts. It is not a diagnostic tool.",stack:["Python","Flask","React","PostgreSQL","RAG","JWT"],repo:"https://github.com/HACKTHON-3-0/Lumos"},
{name:"Mental Health Score Prediction",category:"Regression",summary:"A regression model that predicts a mental health score, served through an API.",details:"Trained with Scikit-learn and deployed behind a FastAPI backend. A learning project, not a medical assessment.",stack:["Python","Scikit-learn","FastAPI"],repo:"https://github.com/prarthanadaibagya/Mental-Health-Score-Prediction"},
{name:"Used Car Price Estimation",category:"Regression",summary:"Estimates used car prices from vehicle features.",details:"Preprocessing, outlier handling, target transformation, Lasso and Ridge with hyperparameter tuning. R² of 0.859 on unseen test data.",stack:["Python","Scikit-learn","Pandas"],repo:"https://github.com/prarthanadaibagya/Learning_Machine_Learning"}];
export const skills:[string,string][]=[
["Languages","Python, C, C++, JavaScript, TypeScript, SQL"],
["Machine learning and data","Scikit-learn, NumPy, Pandas, Matplotlib, Seaborn, regression, classification, K-Means clustering, data preprocessing, model evaluation"],
["Frontend","React, Vite, Material UI, Tailwind CSS"],
["Backend","Flask, FastAPI, Django REST Framework, SQLAlchemy, JWT authentication"],
["Databases","PostgreSQL, SQLite, MongoDB"],
["AI and tools","Hugging Face, FAISS, ChromaDB, embeddings, Git, GitHub"]];
