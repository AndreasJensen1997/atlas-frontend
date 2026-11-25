import Dashboard from "../../components/dashboard/Dashboard.jsx";
import "./Homepage.css"
import PageTransition from "../../components/PageTransition/PageTransition.jsx";


function Homepage() {


    return (
        <PageTransition>
            <Dashboard/>
        </PageTransition>
    );
}


export default Homepage