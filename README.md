# Amar Swarnkar

**Data Analyst | Business Intelligence | Applied Machine Learning**  
Korba, Chhattisgarh, India · [LinkedIn](https://www.linkedin.com/in/amar-swarnkar/) · [GitHub](https://github.com/AmarSwarnkar)

I turn business and operational data into reliable analysis, interactive dashboards, and practical predictive models. My work combines a foundation in **Mechanical Engineering and industrial operations** with hands-on projects in **data analytics, business intelligence, statistical analysis, and machine learning**.

I am particularly interested in opportunities where analytical thinking, domain understanding, and clear communication can help teams improve decisions and operational performance.

## Career focus

I am building toward roles such as:

- **Data Analyst / Business Data Analyst** — SQL, Python, Excel, data quality, exploratory analysis, and insight communication.
- **Business Intelligence Analyst / Reporting Analyst** — Power BI, Tableau, KPI design, dashboards, and business performance reporting.
- **Junior Data Scientist / Applied ML Analyst** — feature engineering, model evaluation, forecasting, and interpretable analytical solutions.

My strongest near-term fit is **Data Analyst and BI Analyst** roles, with applied machine learning as an additional capability. I am open to entry-level analytics and junior applied-ML opportunities, including remote and location-based roles.

## Featured projects

I present these projects using the **STAR approach (Situation, Task, Action, Result)** so recruiters can quickly understand the business context, the work performed, the tools applied, and the demonstrated outcome.

### 1. Integrated Retail Analytics for Store Optimization
**Python · Pandas · Scikit-learn · XGBoost · Streamlit · Plotly**

**Situation:** Retail performance data was spread across weekly sales, store attributes, and external features, making it difficult to assess performance and identify patterns across stores and departments.

**Task:** Build an analytical solution to examine sales performance, forecast weekly sales, flag unusual observations, and explore store segments.

**Action:**
- Integrated and analyzed data covering **45 stores, 81 departments, and 143 weeks**.
- Built a four-page Streamlit dashboard covering executive overview, forecasting, anomaly detection, and store segmentation.
- Developed and evaluated a tuned XGBoost weekly sales forecasting workflow.
- Applied IQR and Isolation Forest to flag unusual observations, and K-Means/PCA to explore store segments.

**Result:**
- Forecast test performance: **R² 0.9866 · WAPE 7.54% · MAE 1,211.13**.
- Delivered an interactive dashboard that brings performance analysis and multiple analytical workflows into one interface.
- Documented validation choices, interpretation, and limitations; flagged anomalies are candidates for investigation, not confirmed errors or fraud.

**[Repository](https://github.com/AmarSwarnkar/Industrial-Operations-Business-Intelligence) · [Live Streamlit dashboard](https://industrial-operations-business-intelligence-rikd7jy28iggwpxj5z.streamlit.app/) · [Project notebook](https://github.com/AmarSwarnkar/Industrial-Operations-Business-Intelligence/blob/main/Integrated%20Retail%20Analytics%20for%20Store%20Optimization.ipynb)**

<details>
<summary><strong>Explore project visuals — workflow, forecasting and store segmentation</strong></summary>

<p align="center">
  <img src="https://raw.githubusercontent.com/AmarSwarnkar/Industrial-Operations-Business-Intelligence/main/outputs/diagrams/project_workflow_flowchart.svg" alt="End-to-end retail analytics project workflow" width="92%">
</p>

<table>
  <tr>
    <td width="50%">
      <img src="https://raw.githubusercontent.com/AmarSwarnkar/Industrial-Operations-Business-Intelligence/main/outputs/explainability/charts/03_actual_vs_predicted.png" alt="Actual versus predicted retail sales" width="100%">
      <p align="center"><sub><strong>Forecast evaluation</strong><br>Actual vs. predicted sales</sub></p>
    </td>
    <td width="50%">
      <img src="https://raw.githubusercontent.com/AmarSwarnkar/Industrial-Operations-Business-Intelligence/main/outputs/store_segmentation/charts/store_segmentation_pca.png" alt="Store segmentation PCA visualization" width="100%">
      <p align="center"><sub><strong>Customer-free store analytics</strong><br>Store clusters projected with PCA</sub></p>
    </td>
  </tr>
</table>

<p align="center">
  <img src="https://raw.githubusercontent.com/AmarSwarnkar/Industrial-Operations-Business-Intelligence/main/python_files/project_diagrams/01_project_architecture.png" alt="Retail analytics project architecture" width="86%">
  <br><sub><strong>Solution architecture</strong> — data and analytical workflow overview.</sub>
</p>

</details>

### 2. Banking Analytics & Distributed Machine Learning
**Python · PySpark · Spark MLlib · Pandas · NumPy · SciPy · Scikit-learn**

**Situation:** A banking marketing dataset contained customer and campaign attributes that could be explored to understand subscription outcomes and build a classification workflow.

**Task:** Analyze the data, investigate relationships, prepare features, and compare classification models using appropriate validation and evaluation methods.

**Action:**
- Explored a dataset of **4,521 records and 17 original columns**; performed exploratory analysis and statistical hypothesis testing.
- Engineered model features and used PCA to reduce **59 encoded features to 10 components**.
- Compared Logistic Regression, Random Forest, and Gradient-Boosted Tree classifiers.
- Used Grid Search with **3-fold cross-validation** and assessed models with ROC-AUC and PR-AUC.
- Practiced Spark-based processing using PySpark in **local[*] mode**.

**Result:**
- Built a reproducible model-comparison workflow and evaluated the trade-offs between candidate classifiers.
- Recorded an optimized Gradient-Boosted Tree ROC-AUC of **0.7124** in the project evaluation; this indicates moderate discrimination, not a high-performing production model.
- Gained practical experience with Spark DataFrames and Spark MLlib in a local execution environment.

**[GitHub repository](https://github.com/AmarSwarnkar/Banking-Analytics-Distributed-ML)**

<details>
<summary><strong>Explore project visuals — feature importance and model evaluation</strong></summary>

<p align="center">
  <img src="https://raw.githubusercontent.com/AmarSwarnkar/Banking-Analytics-Distributed-ML/main/assets/profile_visuals/feature-importance.svg" alt="Top 15 feature importance from the optimized Gradient-Boosted Tree model" width="88%">
  <br><sub><strong>Model interpretation</strong> — top 15 feature-importance scores from the executed notebook.</sub>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/AmarSwarnkar/Banking-Analytics-Distributed-ML/main/assets/profile_visuals/model-performance.svg" alt="Comparison of banking classification model evaluation metrics" width="88%">
  <br><sub><strong>Model evaluation</strong> — comparison of reported classification metrics across implemented models.</sub>
</p>

</details>

### 3. Crime Incident Rate Forecasting
**Python · Pandas · XGBoost · Time-Series Feature Engineering**

**Situation:** Historical crime incident records provide temporal patterns that can be analyzed to understand changes over time and explore forecasting approaches.

**Task:** Prepare time-dependent features and evaluate regression models while respecting the chronological structure of the data.

**Action:**
- Processed a large historical dataset and engineered monthly lag and rolling-window features.
- Compared regression approaches, including XGBoost.
- Used time-aware validation to evaluate model behavior rather than relying only on a random train/test split.

**Result:**
- Produced a time-series-oriented machine learning workflow for crime incident rate prediction.
- Focused the analysis on temporal validation and the distinction between explaining historical patterns and predicting future observations.
- Avoided presenting a single headline error metric because the project has had differing metric values across evaluation and reload steps that should be reconciled before publication.

**[GitHub repository](https://github.com/AmarSwarnkar/crime-incident-rate-forecasting) · [Open in Colab](https://colab.research.google.com/github/AmarSwarnkar/crime-incident-rate-forecasting/blob/main/crime-incident-rate-forecasting.ipynb)**

<details>
<summary><strong>Explore project visuals — monthly trend and forecast evaluation</strong></summary>

<p align="center">
  <img src="https://raw.githubusercontent.com/AmarSwarnkar/crime-incident-rate-forecasting/main/assets/profile_visuals/monthly-crime-trend.svg" alt="Monthly crime trend from the notebook analysis" width="88%">
  <br><sub><strong>Temporal analysis</strong> — monthly incident trend produced by the notebook.</sub>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/AmarSwarnkar/crime-incident-rate-forecasting/main/assets/profile_visuals/actual-vs-predicted.svg" alt="Actual versus predicted monthly crime counts" width="88%">
  <br><sub><strong>Forecast evaluation</strong> — actual and predicted monthly counts from the notebook's held-out evaluation.</sub>
</p>

</details>

### 4. Paisabazaar Credit Score Analysis
**Python · Pandas · NumPy · Data Visualization**

**Situation:** Credit-related datasets contain multiple financial and behavioral attributes that can be explored to understand how customer characteristics vary across credit-score categories.

**Task:** Perform structured exploratory analysis and communicate patterns in a way that is relevant to financial and business questions.

**Action:**
- Worked with a dataset containing **100,000 records and 28 features**.
- Conducted data exploration, cleaning, and visualization.
- Examined relationships and patterns across credit-score groups and financial attributes.

**Result:**
- Created an exploratory analysis of customer and financial characteristics associated with credit-score categories.
- Practiced converting a large tabular dataset into visual findings and business-oriented observations.
- Treated observed relationships as analytical associations rather than evidence of causation.

**[GitHub repository](https://github.com/AmarSwarnkar/paisabazaar-credit-score-analysis) · [Open in Colab](https://colab.research.google.com/github/AmarSwarnkar/paisabazaar-credit-score-analysis/blob/main/paisabazaar-credit-score-analysis.ipynb)**

<details>
<summary><strong>Explore project visuals — credit-score distribution and feature relationships</strong></summary>

<p align="center">
  <img src="https://raw.githubusercontent.com/AmarSwarnkar/paisabazaar-credit-score-analysis/main/assets/profile_visuals/credit-score-distribution.svg" alt="Distribution of credit score categories in the Paisabazaar dataset" width="78%">
  <br><sub><strong>Credit-score distribution</strong> — category counts from the notebook's EDA.</sub>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/AmarSwarnkar/paisabazaar-credit-score-analysis/main/assets/profile_visuals/correlation-heatmap.svg" alt="Correlation heatmap of numerical financial features" width="88%">
  <br><sub><strong>Feature relationships</strong> — correlation heatmap for numerical variables; associations do not establish causation.</sub>
</p>

</details>

### 5. Voyage Analytics
**Python · Machine Learning · MLOps concepts**

**Situation:** Travel-related data across flights, hotels, and users can be analyzed to explore patterns and support prediction-oriented use cases.

**Task:** Work with travel datasets, develop regression modelling workflows, and apply reproducibility concepts from the MLOps lifecycle.

**Action:**
- Explored flight, hotel, and user data.
- Applied regression modelling and evaluated model performance as part of the project workflow.
- Practiced organizing analytical work around reproducibility and MLOps concepts.

**Result:**
- Developed a travel analytics and machine learning project that connects data analysis with model-building workflows.
- Built familiarity with MLOps concepts; this project should be understood as hands-on project work, not a claim of operating a production MLOps platform.

**[GitHub repository](https://github.com/AmarSwarnkar/voyage-analytics-mlops) · [Open in Colab](https://colab.research.google.com/github/AmarSwarnkar/voyage-analytics-mlops/blob/main/Voyage_Analytics_Integrating_MLOps_in_Travelipynb.ipynb)**

## Technical skills

| Area | Skills and tools |
|---|---|
| Querying & spreadsheets | SQL, Excel |
| Business intelligence | Power BI, Tableau, KPI reporting, dashboard design |
| Programming & data analysis | Python, Pandas, NumPy |
| Statistics & visualization | SciPy, Matplotlib, Seaborn, Plotly, hypothesis testing, EDA |
| Machine learning | Scikit-learn, XGBoost, LightGBM, regression, classification, clustering, PCA, feature engineering, model evaluation |
| Big data | Apache Spark, PySpark, Spark MLlib |
| Workflow & tooling | Git, GitHub, Jupyter Notebook, Google Colab, Streamlit, n8n |

*Skills listed reflect tools and methods used in projects or hands-on learning; they should not be read as claims of professional production experience in every technology.*

## Education & professional foundation

- **Master of Science (M.S.) in Computer Science — Artificial Intelligence & Machine Learning — Currently pursuing**  
  **Woolf**, through **AlmaBetter Innovarsity** (a constituent college of Woolf). Academic focus: Data Science, Artificial Intelligence, and Machine Learning. The programme is described as ECTS-accredited in the academic enrollment letter.  
  - Enrollment date: **13 July 2025**
  - Expected completion: **13 January 2027** (subject to academic progress and programme requirements)
  - Programme study commitment: **2,250 hours**

- **B.E. in Mechanical Engineering** — Institute of Technology, Korba; Chhattisgarh Swami Vivekanand Technical University (CSVTU).
- **Earlier professional experience:** approximately five years across site, fabrication, and automobile training work in Odisha and Chhattisgarh.

My engineering background helps me approach analytics with process awareness, structured problem-solving, and an understanding of operational constraints. I am now applying that foundation to data-driven decision-making.

## What I bring to a team

- A practical understanding of engineering and operational environments.
- The ability to move from raw data to analysis, visualisation, and a clearly explained result.
- Attention to data quality, validation, and the limitations of analytical conclusions.
- A project-based approach to learning new tools and communicating technical work to non-technical stakeholders.

## Connect

- **LinkedIn:** [linkedin.com/in/amar-swarnkar](https://www.linkedin.com/in/amar-swarnkar/)
- **GitHub:** [github.com/AmarSwarnkar](https://github.com/AmarSwarnkar)

I welcome opportunities, project collaborations, and conversations with teams working in data analytics, business intelligence, and applied machine learning.
