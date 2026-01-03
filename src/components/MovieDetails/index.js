import CrewDetails from '../CrewDetails'

import {Component} from 'react'
import './index.css'

import MovieInfo from '../MovieInfo'

import CastCard from '../CastCard'

class MovieDetails extends Component {
  state = {movieInfo: {}, castInfo: [], crewInfo: []}

  componentDidMount() {
    this.getDetails()
  }

  getDetails = async () => {
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer  eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhODg4MjllYWYwZTQ3MDExOWU1YmExZjk0NjdhNTg2NyIsIm5iZiI6MTc2NzAwMDEzNC44OTMsInN1YiI6IjY5NTI0ODQ2MDMyZWY1OTRhMTc0ZTQ3ZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.WpyVEU1Ilde5mrj8f0DzIq1Mw5rWxZ6ZbAttLmncMKo  `,
      },
    }
    console.log(this.props.match)
    const {params} = this.props.match

    const url =
      `https://api.themoviedb.org/3/movie/${params.movieId}?` +
      'api_key=${a88829eaf0e470119e5ba1f9467a5867}&language=en-US'

    const url2 =
      `https://api.themoviedb.org/3/movie/${params.movieId}/credits?` +
      'api_key=${a88829eaf0e470119e5ba1f9467a5867}&language=en-US'

    const response = await fetch(url, options)

    const response2 = await fetch(url2, options)

    console.log(response)
    console.log(response2)
    const data2 = await response2.json()

    const e = await response.json()
    console.log(data2)

    const filteredInfo = {
      name: e.name,
      image: `https://image.tmdb.org/t/p/w500/${e.backdrop_path}`,

      ratings: e.vote_average,
      duration: e.runtime,
      genre: e.genres.map(e => e.name),
      releaseDate: e.relese_date,
    }

    const filteredCast = data2.cast.map(e => ({
      image: `https://image.tmdb.org/t/p/w500/${e.profile_path}`,

      originalName: e.original_name,
      character: e.character,

      popularity: e.popularity,
    }))

    const filteredCrew = data2.crew.map(e => ({
      image: `https://image.tmdb.org/t/p/w500/${e.profile_path}`,
      job: e.job,
      department: e.department,
      name: e.name,
    }))

    this.setState({
      movieInfo: filteredInfo,
      castInfo: filteredCast,
      crewInfo: filteredCrew,
    })
  }

  render() {
    const {movieInfo, castInfo, crewInfo} = this.state

    console.log(crewInfo)

    console.log(crewInfo)

    return (
      <div className="bg">
        <div>
          <MovieInfo movieInfo={movieInfo} />
        </div>

        <div>
          <ul className="cast-list">
            {castInfo.map(e => (
              <CastCard item={e} />
            ))}
          </ul>

          <ul className="crew-bg">
            <CrewDetails crewInfo={crewInfo} />
          </ul>
        </div>
      </div>
    )
  }
}

export default MovieDetails
