# Horizon Employment Agency

A standalone recruitment portal for Horizon Employment Agency, focused on healthcare and agriculture placements from East Africa to Switzerland.

## Open the site

Open `index.html` in a browser. No build step or dependency install is required.

For Pesapal payments, run the Node server instead:

```bash
PESAPAL_ENV=live \
PESAPAL_CONSUMER_KEY="your-consumer-key" \
PESAPAL_CONSUMER_SECRET="your-consumer-secret" \
APPLICATION_FEE="5.00" \
APPLICATION_CURRENCY="USD" \
PUBLIC_BASE_URL="https://your-public-domain.com" \
node server.js
```

Then open `http://localhost:3000`.

The final application step creates a Pesapal API 3.0 payment order using `APPLICATION_FEE` and `APPLICATION_CURRENCY`. The application is only treated as submitted after Pesapal redirects back and the server verifies the transaction status.

Do not put Pesapal credentials in `index.html` or `app.js`. Use environment variables on the server. If credentials were shared in a screenshot, rotate them in Pesapal before going live.

## Included features

- Home page with agency introduction, success stories, countries served, featured jobs, testimonials, and application call to action
- Healthcare jobs portal with nursing, pharmacy, laboratory, radiology, physiotherapy, and caregiving coverage
- Agriculture jobs portal with crop farming, dairy farming, machinery operation, agribusiness, horticulture, and livestock management coverage
- Interactive 5-step application process
- Employer partnerships section for Swiss hospitals and agriculture regions
- Visa and relocation support section
- Interactive office directory for East African branches
- Applicant and admin dashboard previews
- English, Swahili, and French hero text switching
- Pesapal application fee flow configured through `.env`

## Future backend integrations

The current implementation stores application/payment records in memory for demonstration. A production version should save applications, Pesapal order tracking IDs, IPN updates, and verification results to PostgreSQL or Firebase, then send confirmation emails after completed payment.
