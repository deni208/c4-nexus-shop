export default function Filters({
  availableColors,
  selectedColors,
  onToggleColor,
  priceMin,
  priceMax,
  onChangePriceMin,
  onChangePriceMax,
  onClear,
}) {
  return (
    <div className="filters-flat">

      {/* header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2
          style={{
            fontSize: "16px",
            fontWeight: 600,
            margin: 0,
            letterSpacing: ".02em",
          }}
        >
          Filters
        </h2>

        <button
          type="button"
          onClick={onClear}
          style={{
            border: "1px solid rgba(17,24,39,.14)",
            background: "#fff",
            borderRadius: "8px",
            padding: "4px 10px",
            fontSize: "12px",
            color: "#6b7280",
          }}
        >
          Clear
        </button>
      </div>

      {/* color section */}
      <div className="mb-4">
        <div
          style={{
            fontSize: "13px",
            fontWeight: 600,
            marginBottom: "10px",
          }}
        >
          Color
        </div>

        <div className="d-flex flex-column gap-2">
          {availableColors.map((color) => (
            <label
              key={color}
              className="d-flex align-items-center gap-2"
              style={{
                fontSize: "13px",
                color: "#374151",
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                checked={selectedColors.includes(color)}
                onChange={() => onToggleColor(color)}
                style={{
                  width: "14px",
                  height: "14px",
                  cursor: "pointer",
                }}
              />

              <span style={{ textTransform: "capitalize" }}>
                {color}
              </span>
            </label>
          ))}

          {availableColors.length === 0 && (
            <div
              style={{
                fontSize: "12px",
                color: "#9ca3af",
              }}
            >
              No colors available
            </div>
          )}
        </div>
      </div>

      {/* price section */}
      <div>
        <div
          style={{
            fontSize: "13px",
            fontWeight: 600,
            marginBottom: "10px",
          }}
        >
          Price
        </div>

        <div className="d-flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={priceMin}
            onChange={(e) => onChangePriceMin(e.target.value)}
            style={{
              border: "1px solid rgba(17,24,39,.14)",
              borderRadius: "8px",
              padding: "8px",
              fontSize: "13px",
              width: "100%",
            }}
          />

          <input
            type="number"
            placeholder="Max"
            value={priceMax}
            onChange={(e) => onChangePriceMax(e.target.value)}
            style={{
              border: "1px solid rgba(17,24,39,.14)",
              borderRadius: "8px",
              padding: "8px",
              fontSize: "13px",
              width: "100%",
            }}
          />
        </div>

        <div
          style={{
            fontSize: "11px",
            color: "#9ca3af",
            marginTop: "6px",
          }}
        >
          Uses discounted price if available
        </div>
      </div>

    </div>
  );
}