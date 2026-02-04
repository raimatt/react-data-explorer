import { NavLink, Outlet } from 'react-router'

export function Root(props) {
    return (
        <>
            <nav className="navbar">
                <ul>
                    <li className="title-link">
                        <h1><NavLink to="/">Star Wars</NavLink></h1>
                    </li>
                    <li className="people-link">
                        <h1><NavLink to="/people">People</NavLink></h1>
                    </li>
                    <li className="planets-link">
                        <h1><NavLink to="/planets">Planets</NavLink></h1>
                    </li>
                    <li className="films-link">
                        <h1><NavLink to="/films">Films</NavLink></h1>
                    </li>
                </ul>
            </nav>
            <main>
                {props.children || <Outlet />}
            </main>
        </>
    )
}
