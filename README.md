🎬 Smart Movie Recommendation and Rating Predictor

A full-stack movie recommendation system that not only recommends similar movies, but also predicts user preference, movie rating, and genre clusters using Machine Learning and Natural Language Processing.

📌 Features

* Search any movie by name
* Get top similar movie recommendations
* Predict whether the user will like the movie
* Predict movie rating out of 10
* Group movies into clusters such as:
   Top Action
   Comedy & Romance
   Sci-Fi & Adventure
   Family Movies
   Thriller & Mystery
* Show real movie posters using TMDB API
* Display genre cluster distribution chart
* Interactive and modern frontend UI

🛠️ Technologies Used

Backend
* Python
* Flask
* Flask-CORS
* Pandas
* NumPy
* Scikit-learn
* Joblib
* Requests

Frontend
* React.js
* Tailwind CSS
* Axios
* Recharts
* Framer Motion

Machine Learning
* Recommendation System using CountVectorizer + Cosine Similarity
* Classification using Logistic Regression
* Regression using Linear Regression
* Clustering using K-Means
* NLP using stemming and text preprocessing

📂 Project Structure

text
SmartMovieRecommendation/
│
├── backend/
│   ├── app.py
│   ├── train_models.py
│   ├── requirements.txt
│   ├── dataset/
│   │   ├── tmdb_5000_movies.csv
│   │   └── tmdb_5000_credits.csv
│   ├── models/
│   └── utils/
│       └── preprocess.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── tailwind.config.js
│
├── .gitignore
├── README.md


⚙️ Installation and Setup

1. Clone Repository
```bash
git clone https://github.com/shiven-singhal/smart-movie-recommendation.git
cd smart-movie-recommendation
```

2. Backend Setup
```bash
cd backend
pip install -r requirements.txt
```
Train the models:
```bash
python train_models.py
```
Run the Flask server:
```bash
python app.py
```

Backend will run on:
```text
http://127.0.0.1:5000
```
---

3. Frontend Setup
Open a new terminal:
```bash
cd frontend
npm install
npm install framer-motion recharts axios
npm start
```
Frontend will run on:
```text
http://localhost:3000
```

🧠 Machine Learning Workflow

1. Merge TMDB movies and credits datasets
2. Extract:
   * Genres
   * Keywords
   * Cast
   * Director
3. Create combined text feature called `tags`
4. Apply NLP preprocessing:
   * Lowercasing
   * Stopword removal
   * Stemming
5. Convert text to vectors using CountVectorizer
6. Use cosine similarity for recommendations
7. Train:
   * Logistic Regression for like/dislike prediction
   * Linear Regression for rating prediction
   * K-Means for clustering

📊 Example Output

After searching for a movie such as `Inception`, the system displays:
* Recommended Movies
* Movie Posters
* Actual Rating
* Predicted Rating
* Recommendation Badge
* Genre Cluster
* Cluster Distribution Pie Chart

🔑 TMDB API Key

This project uses The Movie Database API to fetch real movie posters.
Create your own API key from TMDB and replace it in:
```python
TMDB_API_KEY = "YOUR_API_KEY"
```
inside:
```text
backend/app.py
```

🚀 Future Improvements

* Trailer popup using YouTube API
* User login and watchlist
* Search autocomplete
* Personalized recommendations
* ANN-based recommendation model
* Sentiment analysis using movie reviews
* Cloud deployment

👨‍💻 Author

Shiven Singhal
B.Tech CSE, Manipal University Jaipur
