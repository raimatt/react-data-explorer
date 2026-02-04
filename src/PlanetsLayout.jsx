import planets from './data/planets.json'
import { Outlet } from 'react-router'
import { Sidebar } from './Sidebar'

export function PlanetsLayout() {
    return (
        <div className="content-layout">
            <Sidebar data={planets} labelKey="name" />
            <main>
                <Outlet />
            </main>
        </div>
    )
}