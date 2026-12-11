import { outlet } from "react-router-dom";
import Navbar from "./layout/Navbar";
function DashboardLayout() {
    return (
        <div>
            <header>
                <h1> student workspace</h1>
            </header>
            <Navbar />
            <main>
                <outlet />
            </main>
        </div>
    );
}