const mongoose = require('mongoose')
const Movie = require('../models/Movie')

const createMovie = async (req, res) => {
  try {
    const {movieId, title, director, genre, releaseYear, rating, price} =
      req.body

    if (!movieId) {
      return res
        .status(400)
        .json({message: 'MovieId is required and must be unique'})
    }

    const newMovie = new Movie({
      movieId,
      title,
      director,
      genre,
      releaseYear,
      rating,
      price,
    })

    const savedMovie = await newMovie.save()
    return res.status(201).json(savedMovie)
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(400)
        .json({message: 'MovieId is required and must be unique'})
    }
    return res.status(400).json({message: error.message})
  }
}

const getAllMovies = async (req, res) => {
  try {
    const {filter, sort} = req.query
    const allowedFields = [
      'movieId',
      'title',
      'director',
      'genre',
      'releaseYear',
      'rating',
      'price',
      'createdAt',
    ]
    const numericFields = ['releaseYear', 'rating', 'price']

    const queryFilter = {}
    if (filter) {
      const filters = Array.isArray(filter) ? filter : [filter]
      for (const item of filters) {
        if (typeof item !== 'string' || !item.includes(':')) {
          return res
            .status(400)
            .json({message: 'Invalid filter or sort parameter'})
        }
        const [field, ...valueParts] = item.split(':')
        const value = valueParts.join(':')
        if (!field || !allowedFields.includes(field) || value === '') {
          return res
            .status(400)
            .json({message: 'Invalid filter or sort parameter'})
        }
        if (numericFields.includes(field)) {
          const numVal = Number(value)
          if (Number.isNaN(numVal)) {
            return res
              .status(400)
              .json({message: 'Invalid filter or sort parameter'})
          }
          queryFilter[field] = numVal
        } else {
          queryFilter[field] = value
        }
      }
    }

    const sortOptions = {}
    if (sort) {
      const sortFields = sort.split(',')
      for (const field of sortFields) {
        const trimmed = field.trim()
        const isDesc = trimmed.startsWith('-')
        const fieldName = isDesc ? trimmed.slice(1) : trimmed
        if (!fieldName || !allowedFields.includes(fieldName)) {
          return res
            .status(400)
            .json({message: 'Invalid filter or sort parameter'})
        }
        sortOptions[fieldName] = isDesc ? -1 : 1
      }
    }

    const movies = await Movie.find(queryFilter).sort(sortOptions)
    return res.status(200).json({
      count: movies.length,
      movies,
    })
  } catch (error) {
    return res.status(400).json({message: 'Invalid filter or sort parameter'})
  }
}

const getMovieById = async (req, res) => {
  try {
    const id = req.params.movieId
    const query = mongoose.Types.ObjectId.isValid(id)
      ? {$or: [{_id: id}, {movieId: id}]}
      : {movieId: id}

    const movie = await Movie.findOne(query)
    if (!movie) {
      return res.status(404).json({message: 'Movie not found'})
    }
    return res.status(200).json(movie)
  } catch (error) {
    return res.status(500).json({message: error.message})
  }
}

const updateMovie = async (req, res) => {
  try {
    const id = req.params.movieId
    const query = mongoose.Types.ObjectId.isValid(id)
      ? {$or: [{_id: id}, {movieId: id}]}
      : {movieId: id}

    const updatedMovie = await Movie.findOneAndUpdate(query, req.body, {
      new: true,
      runValidators: true,
    })
    if (!updatedMovie) {
      return res.status(404).json({message: 'Movie not found'})
    }
    return res.status(200).json(updatedMovie)
  } catch (error) {
    return res.status(400).json({message: error.message})
  }
}

const deleteMovie = async (req, res) => {
  try {
    const id = req.params.movieId
    const query = mongoose.Types.ObjectId.isValid(id)
      ? {$or: [{_id: id}, {movieId: id}]}
      : {movieId: id}

    const deletedMovie = await Movie.findOneAndDelete(query)
    if (!deletedMovie) {
      return res.status(404).json({message: 'Movie not found'})
    }
    return res.status(200).json({message: 'Movie deleted successfully'})
  } catch (error) {
    return res.status(500).json({message: error.message})
  }
}

module.exports = {
  createMovie,
  getAllMovies,
  getMovieById,
  updateMovie,
  deleteMovie,
}
