import {useRouteError} from "react-router-dom";


function Error(){
    const error = useRouteError();
    console.error(error);   
    return(<main className="info-page">
        <h1>Page Not Found</h1>
        <p>The page you are looking for does not exist.</p>
        <h3>{error.status} , {error.statusText},{ error.message},{error.data}</h3>
    </main>)    
}
export default Error;