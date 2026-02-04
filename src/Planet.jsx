import { useParams, Link } from 'react-router'
import planets from './data/planets.json'

export function Planet() {
    const { planetId } = useParams()
    const planetData = planets[planetId]

    if (!planetData) {
        throw new Response("Not Found", { status: 404 })
    }
    
    const residents = planetData.residents
    const films = planetData.films
    return (
        <>
            <div>
                <h1>{planetData.name}</h1>
                <p><strong>Rotation Period:</strong> {planetData.rotation_period}</p>
                <p><strong>Orbital Period:</strong> {planetData.orbital_period}</p>
                <p><strong>Diameter:</strong> {planetData.diameter}</p>
                <p><strong>Climate:</strong> {planetData.climate}</p>
                <p><strong>Gravity:</strong> {planetData.gravity}</p>
                <p><strong>Terrain:</strong> {planetData.terrain}</p>
                <p><strong>Surface Water:</strong> {planetData.surface_water}</p>
                <p><strong>Population:</strong> {planetData.population}</p>
                <p><strong>Residents:</strong></p>
                <ul>
                    {residents.map(item => (
                        <li key={item}><Link to={item}>{item}</Link></li>
                    ))}
                </ul>
                <p><strong>Films:</strong></p>
                <ul>
                    {films.map(item => (
                        <li key={item}><Link to={item}>{item}</Link></li>
                    ))}
                </ul>
            </div>
        </>
    )
}