import {
  Html,
  Head,
  Body,
  Container,
  Text,
  Link,
  Section,
} from "@react-email/components";

interface PurchaseConfirmationProps {
  orderId: string;
  templateName: string;
  downloadUrl: string;
}

export default function PurchaseConfirmation({
  orderId,
  templateName,
  downloadUrl,
}: PurchaseConfirmationProps) {
  return (
    <Html>
      <Head />
      <Body
        style={{
          backgroundColor: "#f7f7f9",
          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
          padding: "40px 0",
        }}
      >
        <Container
          style={{
            backgroundColor: "#ffffff",
            padding: "32px",
            borderRadius: "12px",
            maxWidth: "520px",
            margin: "0 auto",
            border: "1px solid #e5e7eb",
          }}
        >
          <Section style={{ marginBottom: "24px" }}>
            <Text
              style={{
                fontSize: "20px",
                fontWeight: 600,
                marginBottom: "8px",
                color: "#111827",
              }}
            >
              Your Artefactry Order is Ready
            </Text>

            <Text
              style={{
                fontSize: "14px",
                color: "#4b5563",
                margin: 0,
              }}
            >
              Your purchase is confirmed — thank you for choosing Artefactry.
            </Text>
          </Section>

          <Section style={{ marginBottom: "24px" }}>
            <Text style={{ fontSize: "14px", color: "#111827", margin: "0 0 4px" }}>
              <strong>Order ID:</strong> {orderId}
            </Text>
            <Text style={{ fontSize: "14px", color: "#111827", margin: 0 }}>
              <strong>Template:</strong> {templateName}
            </Text>
          </Section>

          <Section style={{ marginBottom: "24px" }}>
            <Text style={{ fontSize: "14px", color: "#111827", marginBottom: "8px" }}>
              Your template is ready to download:
            </Text>

            <Link
              href={downloadUrl}
              style={{
                display: "inline-block",
                backgroundColor: "#007BFF",
                color: "#ffffff",
                padding: "10px 16px",
                borderRadius: "6px",
                fontSize: "14px",
                fontWeight: 500,
                textDecoration: "none",
              }}
            >
              Download Template
            </Link>

            <Text
              style={{
                fontSize: "12px",
                color: "#6b7280",
                marginTop: "8px",
              }}
            >
              This link will expire in 24 hours.
            </Text>
          </Section>

          <Section style={{ marginBottom: "24px" }}>
            <Text style={{ fontSize: "14px", color: "#111827", marginBottom: "8px" }}>
              You can generate a fresh link anytime from your dashboard:
            </Text>

            <Link
              href="https://artefactry.com/dashboard"
              style={{
                fontSize: "14px",
                color: "#007BFF",
                textDecoration: "underline",
              }}
            >
              https://artefactry.com/dashboard
            </Link>
          </Section>

          <Section style={{ marginBottom: "24px" }}>
            <Text style={{ fontSize: "14px", color: "#111827", marginBottom: "8px" }}>
              If you need help with your order, please submit a message through our
              Contact page:
            </Text>

            <Link
              href="https://artefactry.com/contact"
              style={{
                fontSize: "14px",
                color: "#007BFF",
                textDecoration: "underline",
              }}
            >
              https://artefactry.com/contact
            </Link>
          </Section>

          <Text style={{ fontSize: "14px", color: "#4b5563", marginTop: "24px" }}>
            Thanks again for being part of Artefactry.
            <br />— The Artefactry Team
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
