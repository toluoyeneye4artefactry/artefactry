export default function ContactPage() {
  return (
    <main style={{ padding: "40px", maxWidth: "700px", margin: "0 auto" }}>
      <h1>Contact Us</h1>
      <p>
        We're here to help. If you have questions about your purchase, downloads,
        or anything else, send us a message using the form below.
      </p>

      <h3 style={{ marginTop: "30px" }}>Include your Order ID</h3>
      <p>
        If your enquiry relates to a purchase, please include your{" "}
        <strong>Order ID</strong> (e.g., <em>ORD‑260512‑48392</em>) so we can
        assist you faster.
      </p>

      <form
        action="#"
        method="POST"
        style={{
          marginTop: "30px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <div>
          <label htmlFor="name" style={{ fontWeight: "bold" }}>
            Your Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <div>
          <label htmlFor="email" style={{ fontWeight: "bold" }}>
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <div>
          <label htmlFor="orderId" style={{ fontWeight: "bold" }}>
            Order ID (optional)
          </label>
          <input
            id="orderId"
            name="orderId"
            type="text"
            placeholder="ORD‑260512‑48392"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        <div>
          <label htmlFor="message" style={{ fontWeight: "bold" }}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "5px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          ></textarea>
        </div>

        <button
          type="submit"
          style={{
            padding: "12px 20px",
            backgroundColor: "#007BFF",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Send Message
        </button>
      </form>

      <p style={{ marginTop: "20px", fontSize: "14px", color: "#555" }}>
        You can also reach us directly at{" "}
        <strong>support@artefactry.com</strong>.
      </p>
    </main>
  );
}
