import Header from "../components/Header/Header.jsx";

function MainLayoutUser({ children }) {
    return (
        <div className="home-user-layout">

            <Header />

            <main className="home-user-content">
                {children}
            </main>

        </div>
    );
}

export default MainLayoutUser;