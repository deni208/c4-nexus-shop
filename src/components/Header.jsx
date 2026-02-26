import logo from "../assets/shoebag.png";

export default function Header({ categories, selectedCategory, onSelectCategory }) {
  return (
    <header className="sticky-top bg-white plp-header">
      <div className="container py-3 d-flex align-items-center justify-content-between">

        {/* logo + store name */}
        <div className="d-flex align-items-center gap-2">
          <img
            src={logo}
            alt="C4 Nexus Store"
            style={{
              height: "36px",
              width: "auto",
              objectFit: "contain",
            }}
          />

          <span
            style={{
              fontWeight: 700,
              letterSpacing: ".04em",
              fontSize: "16px",
            }}
          >
            Nexus Store
          </span>
        </div>

        {/* categories */}
        <div className="d-flex gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => onSelectCategory(c.id)}
              className="toolbar-btn"
              style={{
                borderColor: selectedCategory === c.id ? "#111827" : undefined,
                background: selectedCategory === c.id ? "#111827" : "#fff",
                color: selectedCategory === c.id ? "#fff" : "#111827",
              }}
            >
              {c.label}
            </button>
          ))}
        </div>

      </div>

      <div style={{ borderBottom: "1px solid rgba(17,24,39,.14)" }} />
    </header>
  );
}