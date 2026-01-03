import './index.css'

const CastCard = props => {
  const {item} = props
  const {originalName, character, image} = item
  return (
    <li className="cast-card">
      <img className="cast-img" src={image} />

      <h1>{originalName}</h1>

      <p>playing {character}</p>
    </li>
  )
}

export default CastCard
