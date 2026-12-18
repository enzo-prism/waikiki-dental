# Waikiki Dental scheduling override

- Every appointment or scheduling CTA must stay on this website and route to
  `/request-appointment/`.
- The practice replaced self-scheduling with a Formspree request on December 18,
  2026. The front desk confirms appointments by call, text or email.
- Keep direct actions on the page using `site.phoneHref`, `site.smsHref`
  and `site.emailHref`. Keep sedation consultations on the direct contact path.
- Collect only contact details, consent and optional scheduling preferences.
  Use mocked delivery for tests unless a live office test is explicitly approved.
