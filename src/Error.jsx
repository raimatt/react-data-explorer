import { useRouteError } from "react-router";
import { Root } from './Routes'

export function Error() {
    const error = useRouteError()
    console.error(error)
    return (
        <Root>
            <h1>{error.status || '404'} - Page Not Found</h1>
            <p>{error.statusText || error.message}</p>
        </Root>
    )
}