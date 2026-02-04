import { useParams, Link } from "react-router";
import people from './data/people.json'

export function Person() {
    const { personId } = useParams()
    const personData = people[personId]

    if (!personData) {
        throw new Response("Not Found", { status: 404 })
    }
    
    const homeworld = personData.homeworld
    const films = personData.films
    return (
        <>
            <div>
                <h1>{personData.name}</h1>
                <p><strong>Height:</strong> {personData.height}</p>
                <p><strong>Mass:</strong> {personData.mass}</p>
                <p><strong>Hair Color:</strong> {personData.hair_color}</p>
                <p><strong>Skin Color:</strong> {personData.skin_color}</p>
                <p><strong>Eye Color:</strong> {personData.eye_color}</p>
                <p><strong>Birth Year:</strong> {personData.birth_year}</p>
                <p><strong>Gender:</strong> {personData.gender}</p>
                <p><strong>Homeworld:</strong> <Link to={homeworld}>{homeworld}</Link></p>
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