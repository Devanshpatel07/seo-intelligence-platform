import { Bell, Menu } from "lucide-react";
function Header({userName}) {
    const firstName = userName?.split(" ")[0] || "User";

    return(
        <header className="top-header">
            <div className="header-left">
                <button className="mobile-menu" onClick={() =>
                    document.body.classList.toggle("sidebar-open")
                } aria-label="Toggle-sidebar"
                >
                    <Menu size={22}/>
                </button>

                <div>
                    <h1>Dashboard Overview</h1>
                    <p>Monitor and improve your website SEO performance</p>
                </div>
            </div>

            <div className="header-right">
                <button className="icon-button" aria-label="Notification">
                    <Bell size={19}/>
                    <span className="notification-dot"></span>
                </button>

                <div className="user-profile">
                    <div className="avatar">
                        {firstName.charAt(0).toUpperCase()}
                    </div>
                    <div className="user-details">
                        <strong>{firstName}</strong>
                        <span>Account</span>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;