import "./PromotionalFeatures.css";

function PromotionalFeatures({ features = [] }) {
  return (
    <section className="promotional-features">
      <div className="features-container">

        {features.map((feature) => (
          <div className="feature-card" key={feature.id}>

            <div className="feature-icon">
              {feature.icon === "gift" && (
                <svg viewBox="0 0 24 24" fill="none">
                  <rect
                    x="3" y="10" width="18" height="11" rx="1"
                    stroke="currentColor" strokeWidth="1.5"
                  />
                  <path
                    d="M2 7H22V10H2V7Z"
                    stroke="currentColor" strokeWidth="1.5"
                  />
                  <path
                    d="M12 7V21M12 7H8.5C6.8 7 6 5 7.5 3.5C9.5 1.5 12 7 12 7ZM12 7H15.5C17.2 7 18 5 16.5 3.5C14.5 1.5 12 7 12 7Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}

              {feature.icon === "mail" && (
                <svg viewBox="0 0 24 24" fill="none">
                  <rect
                    x="2" y="4" width="20" height="16" rx="2"
                    stroke="currentColor" strokeWidth="1.5"
                  />
                  <path
                    d="M3 6L12 13L21 6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}

              {feature.icon === "heart" && (
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20.8 4.6C18.5 2.3 14.8 2.3 12.5 4.6L12 5.1L11.5 4.6C9.2 2.3 5.5 2.3 3.2 4.6C0.9 6.9 0.9 10.6 3.2 12.9L12 21L20.8 12.9C23.1 10.6 23.1 6.9 20.8 4.6Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>

            <div className="feature-content">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>

          </div>
        ))}

        <div className="features-image">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrjrAV9ACYPjWJtiRc4ZI2qy1dXsg0FcVzvLmHYYn-dQ&s=10"
            alt="Modern technology workspace"
          />
        </div>

      </div>
    </section>
  );
}

export default PromotionalFeatures;
