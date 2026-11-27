import "./Benefits.css";

const benefits = [
  {
    id: 1,
    title: "Free Shipping",
    description: "Enjoy free delivery on eligible orders.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M3 7h11v11H3zM14 11h4l3 3v4h-7z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="7.5" cy="19" r="1.5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="17.5" cy="19" r="1.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Secure Payment",
    description: "Your transactions are always protected.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="5" y="10" width="14" height="11" rx="2"
          stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Quality Guarantee",
    description: "Carefully selected products you can trust.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3 19 6v5c0 4.5-3 7.5-7 10-4-2.5-7-5.5-7-10V6l7-3Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="m9 12 2 2 4-4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 4,
    title: "24/7 Support",
    description: "We're here whenever you need assistance.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M4 13v-2a8 8 0 0 1 16 0v2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M4 13h3v6H6a2 2 0 0 1-2-2v-4Zm16 0h-3v6h1a2 2 0 0 0 2-2v-4Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M17 19c-1 1-2.5 1.5-5 1.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

function Benefits() {
  return (
    <section className="benefits">
      <div className="benefits-container">
        {benefits.map((benefit) => (
          <div className="benefit-item" key={benefit.id}>
            <div className="benefit-icon">
              {benefit.icon}
            </div>

            <div className="benefit-content">
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Benefits;
