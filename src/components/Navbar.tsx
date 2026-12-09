
interface NavbarProps {
  onShowDetails: () => void;
  onBack: () => void;
  activeSection: "rooms" | "addons" | "meals";
  onNavigate: (section: "rooms" | "addons" | "meals") => void;
}

function Navbar({
  onShowDetails,
  onBack,
  activeSection,
  onNavigate,
}: NavbarProps) {
  return (
    <header className="planner-navbar">
      <button className="navbar-brand" onClick={onBack}>
        Conference Expense Planner
      </button>

      <nav className="navbar-links">
        <button
          type="button"
          className={activeSection === "rooms" ? "active" : ""}
          onClick={() => onNavigate("rooms")}
        >
          Rooms
        </button>

        <button
          type="button"
          className={activeSection === "addons" ? "active" : ""}
          onClick={() => onNavigate("addons")}
        >
          Add-ons
        </button>

        <button
          type="button"
          className={activeSection === "meals" ? "active" : ""}
          onClick={() => onNavigate("meals")}
        >
          Meals
        </button>
      </nav>

      <button
        className="details-button"
        onClick={onShowDetails}
      >
        Show Details
      </button>
    </header>
  );
}

export default Navbar;
