const axios = require("axios");

const TMDB = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  timeout: 10000
});

function apiKey() {
  return process.env.TMDB_API_KEY;
}

exports.searchOrDiscover = async (req, res) => {
  const { search, page = 1 } = req.query;

  try {
    const endpoint = search ? "/search/movie" : "/movie/popular";
    const params = { api_key: apiKey(), page, query: search };

    const { data } = await TMDB.get(endpoint, { params });

    res.json({
      page: data.page,
      total: data.total_results,
      items: data.results.map(normalizeMovie)
    });
  } catch (err) {
    res.status(500).json({ message: "TMDB error", error: err.toString() });
  }
};

exports.getMovieDetails = async (req, res) => {
  try {
    const { data } = await TMDB.get(`/movie/${req.params.id}`, {
      params: { api_key: apiKey(), append_to_response: "credits" }
    });

    res.json(normalizeMovie(data, true));
  } catch (err) {
    res.status(500).json({ message: "TMDB error" });
  }
};

exports.getSimilar = async (req, res) => {
  try {
    const { data } = await TMDB.get(`/movie/${req.params.id}/similar`, {
      params: { api_key: apiKey() }
    });

    res.json(data.results.map(normalizeMovie));
  } catch (err) {
    res.status(500).json({ message: "TMDB error" });
  }
};

function normalizeMovie(m, full = false) {
  return {
    id: String(m.id),
    title: m.title,
    overview: m.overview,
    poster_path: m.poster_path,
    posterUrl: m.poster_path
      ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
      : null,
    backdrop:
      m.backdrop_path &&
      `https://image.tmdb.org/t/p/original${m.backdrop_path}`,
    vote_average: m.vote_average,
    release_date: m.release_date,
    genres: m.genres ? m.genres.map(g => g.name) : [],
    credits: full ? m.credits : null
  };
}
