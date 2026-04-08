from utils.preprocess import preprocess_data
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression, LinearRegression
from sklearn.cluster import KMeans
import pandas as pd
import joblib

# Load processed dataset
new_df = preprocess_data()

# =========================
# Recommendation Model
# =========================
vectorizer = CountVectorizer(max_features=5000, stop_words='english')
vectors = vectorizer.fit_transform(new_df['tags']).toarray()

similarity = cosine_similarity(vectors)

joblib.dump(new_df, 'models/movies.pkl')
joblib.dump(vectorizer, 'models/vectorizer.pkl')
joblib.dump(similarity, 'models/similarity.pkl')

print('Recommendation model saved.')

# =========================
# Classification Model
# Predict whether user likes movie
# =========================
new_df['liked'] = new_df['vote_average'].apply(lambda x: 1 if x >= 7 else 0)

X = pd.DataFrame(vectors)

# convert all column names to string
X.columns = X.columns.astype(str)

X['popularity'] = new_df['popularity'].values
X['vote_count'] = new_df['vote_count'].values

# ensure again that every column name is string
X.columns = X.columns.astype(str)

y_class = new_df['liked']

X_train, X_test, y_train, y_test = train_test_split(
    X, y_class, test_size=0.2, random_state=42
)

classifier = LogisticRegression(max_iter=1000)
classifier.fit(X_train, y_train)

joblib.dump(classifier, 'models/classifier.pkl')

print('Classification model saved.')

# =========================
# Regression Model
# Predict rating out of 10
# =========================
y_reg = new_df['vote_average']

X_train, X_test, y_train, y_test = train_test_split(
    X, y_reg, test_size=0.2, random_state=42
)

regressor = LinearRegression()
regressor.fit(X_train, y_train)

joblib.dump(regressor, 'models/regressor.pkl')

print('Regression model saved.')

# =========================
# Clustering Model
# =========================
kmeans = KMeans(n_clusters=6, random_state=42)
clusters = kmeans.fit_predict(vectors)

new_df['cluster'] = clusters

joblib.dump(kmeans, 'models/cluster.pkl')
joblib.dump(new_df, 'models/clustered_movies.pkl')

print('Clustering model saved.')