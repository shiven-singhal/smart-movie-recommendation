import pandas as pd
import ast
import nltk
from nltk.corpus import stopwords
from nltk.stem.porter import PorterStemmer

nltk.download('stopwords')

ps = PorterStemmer()


def convert(text):
    result = []
    try:
        for i in ast.literal_eval(text):
            result.append(i['name'])
    except:
        pass
    return result

def convert_cast(text):
    result = []
    count = 0
    try:
        for i in ast.literal_eval(text):
            if count != 3:
                result.append(i['name'])
                count += 1
            else:
                break
    except:
        pass
    return result

def fetch_director(text):
    result = []
    try:
        for i in ast.literal_eval(text):
            if i['job'] == 'Director':
                result.append(i['name'])
                break
    except:
        pass
    return result


def stem(text):
    y = []

    for i in text.split():
        if i not in stopwords.words('english'):
            y.append(ps.stem(i))

    return ' '.join(y)

def preprocess_data():
    movies = pd.read_csv('dataset/tmdb_5000_movies.csv')
    credits = pd.read_csv('dataset/tmdb_5000_credits.csv')

    movies = movies.merge(credits, on='title')

    movies = movies[[
        'movie_id',
        'title',
        'overview',
        'genres',
        'keywords',
        'cast',
        'crew',
        'popularity',
        'vote_average',
        'vote_count'
    ]]

    movies.dropna(inplace=True)

    movies['genres'] = movies['genres'].apply(convert)
    movies['keywords'] = movies['keywords'].apply(convert)
    movies['cast'] = movies['cast'].apply(convert_cast)
    movies['crew'] = movies['crew'].apply(fetch_director)
    movies['overview'] = movies['overview'].apply(lambda x: x.split())

    movies['genres'] = movies['genres'].apply(lambda x: [i.replace(' ', '') for i in x])
    movies['keywords'] = movies['keywords'].apply(lambda x: [i.replace(' ', '') for i in x])
    movies['cast'] = movies['cast'].apply(lambda x: [i.replace(' ', '') for i in x])
    movies['crew'] = movies['crew'].apply(lambda x: [i.replace(' ', '') for i in x])

    movies['tags'] = (
        movies['overview'] +
        movies['genres'] +
        movies['keywords'] +
        movies['cast'] +
        movies['crew']
    )

    new_df = movies[['movie_id', 'title', 'tags', 'popularity', 'vote_average', 'vote_count']].copy()

    new_df.loc[:, 'tags'] = new_df['tags'].apply(lambda x: ' '.join(x))
    new_df.loc[:, 'tags'] = new_df['tags'].apply(lambda x: x.lower())
    new_df.loc[:, 'tags'] = new_df['tags'].apply(stem)

    return new_df
