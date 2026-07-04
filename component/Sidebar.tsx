import { useState } from "react";
import { MessageCircle, Menu, X, LayoutDashboard, Receipt,Users ,Package, Settings, Icon} from "lucide-react";

const NAV = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: Receipt, label: "Orders" },
  { icon: Package, label: "Products" },
  { icon: Users, label: "Customers" },
  { icon: Settings, label: "Settings" },
];

export const Sidebar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return(
        <div>
            {/* Mobile top bar — only shows below the breakpoint */}
            <div className="mobile-bar">
            <button
                className="hamburger"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
            >
                <Menu size={22} />
            </button>
            <span className="brand-name">Naija&nbsp;Commerce</span>
            </div>

            {/* Backdrop — tap to close, only rendered when open */}
            {menuOpen && <div className="backdrop" onClick={() => setMenuOpen(false)} />}

            <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
            <div className="sidebar-head">
                <div className="brand">
                <span className="brand-mark">
                    <MessageCircle size={18} />
                </span>
                <span className="brand-name">Naija&nbsp;Commerce</span>
                </div>
                {/* Close button, only visible on mobile */}
                <button
                className="close-btn"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                >
                <X size={20} />
                </button>
            </div>

            <nav className="nav">
                {NAV.map(({ icon: Icon, label, active }) => (
                <a
                    key={label}
                    className={`nav-item ${active ? "on" : ""}`}
                    href="#"
                    onClick={() => setMenuOpen(false)} // close after navigating on mobile
                >
                    <Icon size={18} />
                    {label}
                </a>
                ))}
            </nav>

            <div className="bot-status">
                <span className="dot" />
                Bot online
            </div>
            </aside>















            <style>{`

                /* ---- Mobile top bar (hidden on desktop) ---- */
                .mobile-bar {
                display: none;
                align-items: center;
                gap: 12px;
                padding: 14px 16px;
                background: #fff;
                border-bottom: 1px solid #EAECEF;
                position: sticky;
                top: 0;
                z-index: 30;
                }
                .hamburger,
                .close-btn {
                background: none;
                border: none;
                cursor: pointer;
                color: #1A1D21;
                display: grid;
                place-items: center;
                }
                .close-btn { display: none; }

                /* ---- Sidebar (desktop default) ---- */
                .sidebar {
                background: #fff;
                border-right: 1px solid #EAECEF;
                padding: 22px 16px;
                display: flex;
                flex-direction: column;
                gap: 8px;
                position: sticky;
                top: 0;
                height: 100vh;
                }
                .sidebar-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                }

                /* ---- Backdrop ---- */
                .backdrop {
                display: none;
                }

                /* ---- Mobile: turn sidebar into a slide-in drawer ---- */
                @media (max-width: 900px) {
                .mobile-bar { display: flex; }
                .close-btn { display: grid; }

                .sidebar {
                    position: fixed;
                    top: 0;
                    left: 0;
                    z-index: 50;
                    width: 260px;
                    max-width: 82vw;
                    height: 100dvh; /* dvh = correct height on mobile browsers */
                    transform: translateX(-100%);
                    transition: transform 0.28s ease;
                    box-shadow: 0 0 40px rgba(0, 0, 0, 0.12);
                }
                .sidebar.open {
                    transform: translateX(0);
                }

                .backdrop {
                    display: block;
                    position: fixed;
                    inset: 0;
                    z-index: 40;
                    background: rgba(0, 0, 0, 0.4);
                }
                }

                /* respect reduced-motion */
                @media (prefers-reduced-motion: reduce) {
                .sidebar { transition: none; }
                }

            `}</style>

        </div>
        
    );
}



