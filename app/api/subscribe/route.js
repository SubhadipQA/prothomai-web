import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const body = await request.json();
    const { email } = body;

    // Validation
    if (!email) {
      return Response.json(
        { error: "Email is required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Notify you of new subscriber
    await resend.emails.send({
      from: "YPark Insights <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL,
      subject: `New insights subscriber — ${email}`,
      html: `
        <div style="font-family: Inter, sans-serif; max-width: 500px; margin: 0 auto; padding: 2rem; background: #f4f9ff; border-radius: 12px;">
          <div style="background: linear-gradient(135deg, #00C9A7, #1565C0); padding: 1.25rem 1.5rem; border-radius: 10px 10px 0 0; margin: -2rem -2rem 1.5rem;">
            <div style="font-size: 1rem; font-weight: 800; color: white;">New Insights Subscriber</div>
            <div style="font-size: 0.75rem; color: rgba(255,255,255,0.8);">prothomai.com</div>
          </div>
          <p style="font-size: 0.875rem; color: #2C3E50;">
            <strong>${email}</strong> just subscribed to Prothom Analytica Insights.
          </p>
          <div style="margin-top: 1rem; font-size: 0.75rem; color: #8BA8C8; border-top: 1px solid #E2EBF6; padding-top: 1rem;">
            Add this email to your Resend audience list for future newsletters.
          </div>
        </div>
      `,
    });

    // Send welcome email to subscriber
    await resend.emails.send({
      from: "Prothom Analytica India <onboarding@resend.dev>",
      to: email,
      subject: "You are subscribed — Prothom Analytica Insights",
      html: `
        <div style="font-family: Inter, sans-serif; max-width: 560px; margin: 0 auto; padding: 2rem; background: #f4f9ff; border-radius: 12px;">
          
          <div style="background: linear-gradient(135deg, #00C9A7, #1565C0); padding: 1.5rem 2rem; border-radius: 10px 10px 0 0; margin: -2rem -2rem 2rem;">
            <div style="font-size: 1.25rem; font-weight: 800; color: white;">
              Prothom Analytica India
            </div>
            <div style="font-size: 0.8rem; color: rgba(255,255,255,0.8); margin-top: 0.25rem;">
              Insights · Research · Findings
            </div>
          </div>

          <p style="font-size: 0.95rem; color: #2C3E50; line-height: 1.8; margin-bottom: 1rem;">
            You are now subscribed to Prothom Analytica Insights.
          </p>
          <p style="font-size: 0.875rem; color: #506A84; line-height: 1.8; margin-bottom: 1.5rem;">
            We publish research, field findings and thinking on urban
            mobility, parking infrastructure and organized systems
            for India. No marketing. No promotions. Just what we learn.
          </p>

          <div style="background: white; border: 1px solid #E2EBF6; border-radius: 10px; padding: 1.25rem; margin-bottom: 2rem;">
            <div style="font-size: 0.72rem; font-weight: 700; color: #8BA8C8; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.875rem;">
              Start reading
            </div>
            <a href="https://prothomai.com/insights" style="display: inline-block; background: linear-gradient(135deg, #1565C0, #1E88E5); color: white; font-size: 0.85rem; font-weight: 700; padding: 0.75rem 1.5rem; border-radius: 8px; text-decoration: none;">
              Browse All Insights →
            </a>
          </div>

          <div style="text-align: center; padding-top: 1.5rem; border-top: 1px solid #E2EBF6;">
            <div style="font-size: 0.75rem; color: #8BA8C8;">
              Prothom Analytica India Pvt. Ltd.
            </div>
            <div style="font-size: 0.72rem; color: #8BA8C8; margin-top: 0.25rem;">
              prothomai.com · info@prothomai.com
            </div>
            <div style="font-size: 0.68rem; color: #8BA8C8; margin-top: 0.5rem;">
              You subscribed at prothomai.com. To unsubscribe reply with "unsubscribe".
            </div>
          </div>
        </div>
      `,
    });

    return Response.json(
      { success: true, message: "Subscribed successfully." },
      { status: 200 }
    );

  } catch (error) {
    console.error("Subscribe error:", error);
    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}