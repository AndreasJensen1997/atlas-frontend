// ===== IMPORTS =====
import Dashboard from "../../components/dashboard/Dashboard.jsx";
import PageTransition from "../../components/PageTransition/PageTransition.jsx";

function Homepage() {

    // ===== RENDER =====
    return (
        <PageTransition>
            <Dashboard />
        </PageTransition>
    );
}

export default Homepage;
