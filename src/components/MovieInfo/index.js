import './index.css'

const MovieInfo = props => {
  const {movieInfo} = props
  const {name, image, ratings, duration, genre, releaseDate} = movieInfo

  console.log(image)

  return (
    <div className="movie-info">
      <img src={image} />

      <div>
        <h1>{name}</h1>
      </div>
      <h1>{ratings}</h1>

      <div>
        {duration}
        {releaseDate}
      </div>
    </div>
  )
}

export default MovieInfo
