import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'

import { Root } from './Routes'
import { Error } from './Error'
import { PeopleLayout } from './PeopleLayout'
import { PlanetsLayout } from './PlanetsLayout'
import { FilmsLayout } from './FilmsLayout'
import { Home } from './Home'
import { People } from './People'
import { Planets } from './Planets'
import { Films } from './Films'
import { Person } from './Person'
import { Planet } from './Planet'
import { Film } from './Film'

import './index.css'

const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        ErrorBoundary: Error,
        children: [
            { index: true, Component: Home },
            { 
                path: 'people',
                Component: PeopleLayout,
                children: [
                    { index: true, Component: People },
                    { path: ':personId', Component: Person }
                ]
            },
            { 
                path: 'planets', 
                Component: PlanetsLayout,
                children: [
                    { index: true, Component: Planets },
                    { path: ':planetId', Component: Planet }
                ]
            },
            { 
                path: 'films', 
                Component: FilmsLayout,
                children: [
                    { index: true, Component: Films },
                    { path: ':filmId', Component: Film }
                ]
            },
        ]
    }
])

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <RouterProvider router={router} />
    </React.StrictMode>
)
