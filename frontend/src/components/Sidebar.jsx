import {
  LayoutDashboard,
  Files,
  FilePlus,
  ShieldCheck
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Contracts", icon: Files },
    { name: "Add Contract", icon: FilePlus }
  ];

  return (
    <aside className="sidebar">

      <div className="brand">
        <ShieldCheck size={30} />
        <h2>ClauseIQ</h2>
      </div>

      <nav className="sidebar-menu">

        {menuItems.map(item => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`menu-item ${
                activePage === item.name ||
                (activePage === "Edit Contract" &&
                 item.name === "Contracts")
                  ? "active"
                  : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </button>
          );
        })}

      </nav>

      <div className="sidebar-footer">
        Contract Management System
      </div>

    </aside>
  );
}

export default Sidebar;