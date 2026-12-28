import{
    LayoutDashboard,
    Globe,
    ScanSearch,
    History,
    Link as LinkIcon,
    LogOut,
    Search,
    Settings
} from "lucide-react";

const navigation = [
    {label : "Overview" , icon:LayoutDashboard , href:"#overview"},
    {label : "Website" , icon:Globe, href:"#websites"},
    {label : "Site Audit" , icon:ScanSearch , href:"#site-audit"},
    {label : "Site History" , icon:History , href:"#scan-history"},
    {label : "Backlink Finder" , icon:LinkIcon , href:"#backlinks"},
    {label : "Setting" , icon:Settings, href:"#settings"}
]

function Sidebar({onLogout}){
    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="brand-icon">
                    <Search size={23}/>
                        </div>
            <div>
                <h2>SEO Intelligence</h2>
                <span>SEO Analytics Platform</span>
                </div>
                 </div>

                 <div className="sidebar-label">WORKSPACE</div>
                    <nav className="sidebar-nav">
                        {navigation.map((item , index) => {
                            const Icon = item.icon;

                            return (
                                <a key={item.label}
                                href={item.href}
                                className={index === 0  ? "nav-item active" : "nav-item"}>

                                    <Icon size={19}/>
                                    <span>{item.label}</span>
                                </a>
                            );
                        })}
                    </nav>
                    <div className="sidebar-bottom">
                        <div className="upgrade-card">
                            <div className="upgrade-icon">
                                <h3>Grow your SEO</h3>
                                <p>Discover more opportunities to improve your website.</p>

                                <button type="button"
                                onClick={() => {
                                    document.getElementById("site-audit")?.scrollIntoView({
                                        behavior : "smooth"
                                    });
                                }}
                                >
                                    Start an audit
                                </button>
                            </div>

                            <button className="logout-button" onClick={onLogout}>
                                <LogOut size={18}/>
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>
        </aside>
    );
}

export default Sidebar;