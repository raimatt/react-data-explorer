import people from './data/people.json'
import { Outlet } from 'react-router'
import { Sidebar } from './Sidebar'

export function PeopleLayout() {
    return (
        <div className="content-layout">
            <Sidebar data={people} labelKey="name" />
            <main>
                <Outlet />
            </main>
        </div>
    )
}