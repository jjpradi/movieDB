import './index.css'

const CrewCard = props => {
  const {item, length} = props
  console.log(item)
  const {name, image, job, department} = item
  console.log(item)
  console.log(length)
  console.log(image)

  return (
    <li className="cast-card">
      <img className="cast-img" src={image} />
      <h1>{name}</h1>
      <p>{job}</p>
    </li>
  )
}

export default CrewCard
