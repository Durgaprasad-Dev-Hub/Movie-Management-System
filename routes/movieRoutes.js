const express = require('express')
const {
  createMovie,
  getAllMovies,
  getMovieById,
  updateMovie,
  deleteMovie,
} = require('../controllers/movieController')

const router = express.Router()

router.post('/', createMovie)
router.get('/', getAllMovies)
router.get('/:movieId', getMovieById)
router.put('/:movieId', updateMovie)
router.delete('/:movieId', deleteMovie)

module.exports = router
