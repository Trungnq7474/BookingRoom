import { BrowserRouter } from "react-router-dom";
import AppRouters from "./routes/AppRouters.jsx";
import AuthProvider from "./contexts/AuthContext.jsx";
import NotificationProvider from "./contexts/NotificationContext.jsx";

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <NotificationProvider>
                    <AppRouters />
                </NotificationProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;