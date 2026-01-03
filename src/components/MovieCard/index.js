import './index.css'
import {Link} from 'react-router-dom'
const MovieCard = props => {
  const {item} = props
  console.log(item)
  const {movieImg, title, rating, id} = item

  console.log(id)

  return (
    <li className="list-item">
      <img className="img" src={movieImg} />
      <h1>{title}</h1>

      <p>{rating}</p>

      <Link to={`/movie/${id}`}>
        <button className="button">View Details</button>
      </Link>
    </li>
  )
}

export default MovieCard
