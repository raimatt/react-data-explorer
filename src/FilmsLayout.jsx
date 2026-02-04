import films from './data/films.json'
import { Outlet } from 'react-router'
import { Sidebar } from './Sidebar'

export function FilmsLayout() {
    return (
        <div className="content-layout">
            <Sidebar data={films} labelKey="title" />
            <main>
                <Outlet />
            </main>
        </div>
    )
}