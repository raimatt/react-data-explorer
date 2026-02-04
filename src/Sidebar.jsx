import { NavLink } from 'react-router'

export function Sidebar(props) {
    return (
        <>
            <aside className="sidebar">
                <ul>
                    {Object.keys(props.data).map(key => (
                        <h3><li key={key}><NavLink to={key}>{props.data[key][props.labelKey]}</NavLink></li></h3>
                    ))}
                </ul>
            </aside>
        </>
    )
}