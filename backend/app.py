import requests
from flask import Flask, jsonify
from flask_cors import CORS
import joblib
import pandas as pd

app = Flask(__name__)
CORS(app)

movies = joblib.load('models/movies.pkl')
similarity = joblib.load('models/similarity.pkl')
classifier = joblib.load('models/classifier.pkl')
regressor = joblib.load('models/regressor.pkl')
clustered_movies = joblib.load('models/clustered_movies.pkl')

TMDB_API_KEY = "af7b6b55afda5db526c7adba784b7754"

cluster_names = {
    0: 'Top Action',
    1: 'Comedy & Romance',
    2: 'Sci-Fi & Adventure',
    3: 'Family Movies',
    4: 'Thriller & Mystery',
    5: 'Animation'
}


def get_movie_poster(movie_title):
    url = (
        f"https://api.themoviedb.org/3/search/movie"
        f"?api_key={TMDB_API_KEY}&query={movie_title}"
    )

    response = requests.get(url).json()

    if response.get("results") and len(response["results"]) > 0:
        poster_path = response["results"][0].get("poster_path")

        if poster_path:
            return f"https://image.tmdb.org/t/p/w500{poster_path}"

    return None


@app.route('/')
def home():
    return jsonify({'message': 'Movie Recommendation API Running'})


@app.route('/recommend/<movie_name>')
def recommend(movie_name):
    try:
        movie_index = movies[
            movies['title'].str.lower() == movie_name.lower()
        ].index[0]

        distances = similarity[movie_index]

        movie_list = sorted(
            list(enumerate(distances)),
            reverse=True,
            key=lambda x: x[1]
        )[1:7]

        recommendations = []

        for i in movie_list:
            idx = i[0]
            movie = movies.iloc[idx]

            predicted_rating = float(movie.vote_average)
            like_probability = 75

            cluster_id = int(clustered_movies.iloc[idx]['cluster'])

            recommendations.append({
                'title': movie.title,
                'poster': get_movie_poster(movie.title),
                'popularity': float(movie.popularity),
                'actual_rating': float(movie.vote_average),
                'predicted_rating': round(predicted_rating, 1),
                'like_probability': like_probability,
                'liked': 'Yes' if predicted_rating >= 7 else 'No',
                'cluster': cluster_names.get(cluster_id, 'Other')
            })

        return jsonify(recommendations)

    except Exception as e:
        return jsonify({'error': str(e)})


@app.route('/clusters')
def clusters():
    output = []

    for cluster_id in sorted(clustered_movies['cluster'].unique()):
        temp = clustered_movies[
            clustered_movies['cluster'] == cluster_id
        ]

        output.append({
            'name': cluster_names.get(cluster_id, f'Cluster {cluster_id}'),
            'movies': len(temp)
        })

    return jsonify(output)


if __name__ == '__main__':
    app.run(debug=True)

