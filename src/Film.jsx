import { useParams, Link } from 'react-router'
import films from './data/films.json'

export function Film() {
    const { filmId } = useParams()
    const filmData = films[filmId]

    if (!filmData) {
        throw new Response("Not Found", { status: 404 })
    }

    const characters = filmData.characters
    const planets = filmData.planets
    return (
        <>
            <h1>{filmData.title}</h1>
            <p><strong>Episode ID:</strong> {filmData.episode_id}</p>
            <p><strong>Opening Crawl:</strong> {filmData.opening_crawl}</p>
            <p><strong>Director:</strong> {filmData.director}</p>
            <p><strong>Producer:</strong> {filmData.producer}</p>
            <p><strong>Release Date:</strong> {filmData.release_date}</p>
            <p><strong>Characters:</strong></p>
            <ul>
                {characters.map(item => (
                    <li key={item}><Link to={item}>{item}</Link></li>
                ))}
            </ul>
            <p><strong>Planets:</strong></p>
            <ul>
                {planets.map(item => (
                    <li key={item}><Link to={item}>{item}</Link></li>
                ))}
            </ul>
        </>
    )
}