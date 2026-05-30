import * as React from "react";

export const ContactAutoResponse = ({ name }: { name?: string }) => (
  <div style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#1e293b" }}>
    <p>Hi{name ? ` ${name}` : ""},</p>

    <p>
      Thanks for contacting <strong>The Artefact Registry</strong>.
      We’ve received your message and will review it shortly.
    </p>

    <p>
      Our usual response time is <strong>1–2 business days</strong>.
      If your query relates to a recent template purchase, please include
      the email address used at checkout so we can assist quickly.
    </p>

    <p>Best regards,<br />The Artefact Registry Team</p>

    <p style={{ marginTop: "24px", fontSize: "12px", color: "#64748b" }}>
      hello@artefactry.com<br />
      The Artefact Registry — Business Templates
    </p>
  </div>
);
