const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

function loadEnvFile() {
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) return;

  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;
    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex === -1) return;

    const key = trimmed.slice(0, separatorIndex).trim();
    let value = trimmed.slice(separatorIndex + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  });
}

loadEnvFile();

const PORT = Number(process.env.PORT || 3000);
const ROOT = __dirname;
const APPLICATION_FEE = Number(process.env.APPLICATION_FEE || 5);
const APPLICATION_CURRENCY = process.env.APPLICATION_CURRENCY || "USD";
const PESAPAL_BASE_URL =
  process.env.PESAPAL_ENV === "live" ? "https://pay.pesapal.com/v3" : "https://cybqa.pesapal.com/pesapalv3";

const applications = new Map();
const cachedTokens = new Map();
const cachedIpnIds = new Map(process.env.PESAPAL_IPN_ID ? [["default", process.env.PESAPAL_IPN_ID]] : []);

const sandboxMerchants = {
  Kenya: {
    key: "qkio1BGGYAXTu2JOfm7XSXNruoZsrqEW",
    secret: "osGQ364R49cXKeOYSpaOnT++rHs=",
  },
  Uganda: {
    key: "TDpigBOOhs+zAl8cwH2Fl82jJGyD8xev",
    secret: "1KpqkfsMaihIcOlhnBo/gBZ5smw=",
  },
  Tanzania: {
    key: "ngW+UEcnDhltUc5fxPfrCD987xMh3Lx8",
    secret: "q27RChYs5UkypdcNYKzuUw460Dg=",
  },
  Malawi: {
    key: "htMsEFfIVHfhqBL9O0ykz8wuedfFyg1s",
    secret: "DcwkVNIiyijNWn1fdL/pa4K6khc=",
  },
  Rwanda: {
    key: "wCGzX1fNzvtI5lMR5M4AxvxBmLpFgZzp",
    secret: "uU7R9g2IHn9dkrKDVIfcPppktIo=",
  },
  Zambia: {
    key: "v988cq7bMB6AjktYo/drFpe6k2r/y7z3",
    secret: "3p0F/KcY8WAi36LntpPf/Ss0MhQ=",
  },
  Zimbabwe: {
    key: "vknEWEEFeygxAX+C9TPOhvkbkPsj8qXK",
    secret: "MOOP31smKijvusQbNXn/s7m8jC8=",
  },
};

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function sendHtml(res, statusCode, html) {
  res.writeHead(statusCode, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
}

class PaymentSetupError extends Error {
  constructor(message) {
    super(message);
    this.name = "PaymentSetupError";
  }
}

function safeJsonParse(text) {
  if (!text || !text.trim()) return {};
  try {
    return JSON.parse(text);
  } catch (error) {
    return {
      parseError: error.message,
      rawResponse: text.slice(0, 300),
    };
  }
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        req.destroy();
        reject(new Error("Request body too large"));
      }
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

function getMerchantConfig(country = "") {
  if (process.env.PESAPAL_ENV !== "live" && sandboxMerchants[country]) {
    return {
      id: country,
      key: sandboxMerchants[country].key,
      secret: sandboxMerchants[country].secret,
    };
  }

  return {
    id: "default",
    key: process.env.PESAPAL_CONSUMER_KEY,
    secret: process.env.PESAPAL_CONSUMER_SECRET,
  };
}

function requirePesapalConfig(merchant) {
  const missing = [];
  if (!merchant.key) missing.push("PESAPAL_CONSUMER_KEY");
  if (!merchant.secret) missing.push("PESAPAL_CONSUMER_SECRET");
  if (missing.length) {
    throw new Error(`Missing Pesapal configuration: ${missing.join(", ")}`);
  }
}

function getPublicBaseUrl(req) {
  if (process.env.PUBLIC_BASE_URL) return process.env.PUBLIC_BASE_URL.replace(/\/$/, "");
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const protocol = req.headers["x-forwarded-proto"] || "http";
  return `${protocol}://${host}`;
}

async function pesapalFetch(endpoint, options = {}) {
  let response;
  try {
    response = await fetch(`${PESAPAL_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });
  } catch (error) {
    throw new PaymentSetupError(`Could not reach Pesapal: ${error.message}`);
  }

  const text = await response.text();
  const data = safeJsonParse(text);

  if (data.parseError) {
    throw new PaymentSetupError(`Pesapal returned an unreadable response: ${data.parseError}`);
  }

  if (!response.ok || data.error || data.status === "500") {
    const message = data?.error?.message || data?.message || data?.description || `Pesapal request failed with ${response.status}`;
    throw new PaymentSetupError(message);
  }

  return data;
}

async function getPesapalToken(merchant) {
  requirePesapalConfig(merchant);
  const now = Date.now();
  const cachedToken = cachedTokens.get(merchant.id);
  if (cachedToken && cachedToken.expiresAt > now + 30_000) return cachedToken.token;

  const data = await pesapalFetch("/api/Auth/RequestToken", {
    method: "POST",
    body: JSON.stringify({
      consumer_key: merchant.key,
      consumer_secret: merchant.secret,
    }),
  });

  if (!data.token) throw new Error("Pesapal did not return an access token");
  cachedTokens.set(merchant.id, {
    token: data.token,
    expiresAt: data.expiryDate ? new Date(data.expiryDate).getTime() : now + 4 * 60 * 1000,
  });
  return data.token;
}

async function ensureIpnId(req, token, merchant) {
  if (cachedIpnIds.has(merchant.id)) return cachedIpnIds.get(merchant.id);

  const publicBaseUrl = getPublicBaseUrl(req);
  const data = await pesapalFetch("/api/URLSetup/RegisterIPN", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      url: `${publicBaseUrl}/payment/ipn`,
      ipn_notification_type: "GET",
    }),
  });

  if (!data.ipn_id) throw new Error("Pesapal did not return an IPN ID");
  cachedIpnIds.set(merchant.id, data.ipn_id);
  return data.ipn_id;
}

function countryCode(country) {
  const codes = {
    Tanzania: "TZ",
    Uganda: "UG",
    Malawi: "MW",
    Rwanda: "RW",
    Zambia: "ZM",
    Zimbabwe: "ZW",
    Kenya: "KE",
  };
  return codes[country] || "";
}

function splitName(fullName = "") {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  return {
    first_name: parts[0] || "",
    middle_name: parts.length > 2 ? parts.slice(1, -1).join(" ") : "",
    last_name: parts.length > 1 ? parts.at(-1) : "",
  };
}

async function createApplicationPayment(req, res) {
  try {
    const body = safeJsonParse(await readBody(req));
    if (body.parseError) {
      sendJson(res, 400, { message: "Please refresh the page and try the application payment again." });
      return;
    }
    const application = body.application || {};

    if (!application.termsAccepted) {
      sendJson(res, 400, { message: "Terms must be accepted before payment." });
      return;
    }

    if (!application.fullName || !application.email) {
      sendJson(res, 400, { message: "Full name and email are required before payment." });
      return;
    }

    const paymentCountry = application.paymentCountry;
    if (process.env.PESAPAL_ENV !== "live" && !sandboxMerchants[paymentCountry]) {
      sendJson(res, 400, { message: "Please select a supported mobile money/payment country." });
      return;
    }
    const merchant = getMerchantConfig(paymentCountry);
    console.log(`Creating Pesapal ${process.env.PESAPAL_ENV || "sandbox"} order for ${paymentCountry || "default"} merchant`);
    const token = await getPesapalToken(merchant);
    const notificationId = await ensureIpnId(req, token, merchant);
    const publicBaseUrl = getPublicBaseUrl(req);
    const merchantReference = `HEA-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
    const applicantName = splitName(application.fullName);

    applications.set(merchantReference, {
      application,
      merchantId: merchant.id,
      paymentStatus: "PENDING",
      createdAt: new Date().toISOString(),
    });

    const order = await pesapalFetch("/api/Transactions/SubmitOrderRequest", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        id: merchantReference,
        currency: APPLICATION_CURRENCY,
        amount: APPLICATION_FEE,
        description: "Horizon application fee",
        callback_url: `${publicBaseUrl}/payment/callback`,
        cancellation_url: `${publicBaseUrl}/#application`,
        notification_id: notificationId,
        branch: "Horizon Employment Agency",
        billing_address: {
          email_address: application.email,
          phone_number: application.phone || "",
          country_code: countryCode(paymentCountry),
          ...applicantName,
          line_1: application.currentLocation || "",
          line_2: application.preferredCategory || "",
          city: application.currentLocation || "",
          state: "",
          postal_code: "",
          zip_code: "",
        },
      }),
    });

    if (!order.redirect_url) throw new Error("Pesapal did not return a payment redirect URL");

    applications.set(merchantReference, {
      ...applications.get(merchantReference),
      merchantId: merchant.id,
      orderTrackingId: order.order_tracking_id,
    });

    sendJson(res, 200, {
      amount: APPLICATION_FEE,
      currency: APPLICATION_CURRENCY,
      merchantReference,
      orderTrackingId: order.order_tracking_id,
      redirectUrl: order.redirect_url,
    });
  } catch (error) {
    console.error("Application payment failed:", error);
    sendJson(res, 500, {
      message:
        "We could not start the secure payment right now. Please try again shortly or contact Horizon Employment Agency for assistance.",
    });
  }
}

async function getTransactionStatus(orderTrackingId, merchantId = "default") {
  const merchant =
    process.env.PESAPAL_ENV !== "live" && sandboxMerchants[merchantId]
      ? { id: merchantId, key: sandboxMerchants[merchantId].key, secret: sandboxMerchants[merchantId].secret }
      : getMerchantConfig();
  const token = await getPesapalToken(merchant);
  return pesapalFetch(`/api/Transactions/GetTransactionStatus?orderTrackingId=${encodeURIComponent(orderTrackingId)}`, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });
}

async function handlePaymentCallback(req, res, query) {
  const orderTrackingId = query.get("OrderTrackingId");
  const merchantReference = query.get("OrderMerchantReference");

  if (!orderTrackingId || !merchantReference) {
    sendHtml(res, 400, paymentPage("Payment details missing", "Pesapal did not return enough information to verify this payment."));
    return;
  }

  try {
    const record = applications.get(merchantReference) || {};
    const status = await getTransactionStatus(orderTrackingId, record.merchantId);
    applications.set(merchantReference, {
      ...record,
      merchantId: record.merchantId,
      orderTrackingId,
      paymentStatus: status.payment_status_description,
      paymentStatusCode: status.status_code,
      confirmationCode: status.confirmation_code,
      updatedAt: new Date().toISOString(),
    });

    const completed = Number(status.status_code) === 1 || String(status.payment_status_description).toUpperCase() === "COMPLETED";
    const title = completed ? "Application payment complete" : "Payment not completed";
    const message = completed
      ? `Your ${APPLICATION_CURRENCY} ${APPLICATION_FEE.toFixed(2)} application fee was received. Your Horizon Employment Agency application can now be submitted for review.`
      : `Pesapal returned status: ${status.payment_status_description || "Unknown"}. Please retry payment from the application form.`;
    sendHtml(res, 200, paymentPage(title, message, merchantReference));
  } catch (error) {
    sendHtml(res, 500, paymentPage("Payment verification failed", error.message));
  }
}

async function handleIpn(req, res, query) {
  const orderTrackingId = query.get("OrderTrackingId");
  const merchantReference = query.get("OrderMerchantReference");

  try {
    if (orderTrackingId && merchantReference) {
      const record = applications.get(merchantReference) || {};
      const status = await getTransactionStatus(orderTrackingId, record.merchantId);
      applications.set(merchantReference, {
        ...record,
        orderTrackingId,
        paymentStatus: status.payment_status_description,
        paymentStatusCode: status.status_code,
        confirmationCode: status.confirmation_code,
        updatedAt: new Date().toISOString(),
      });
    }

    sendJson(res, 200, {
      orderNotificationType: query.get("OrderNotificationType") || "IPNCHANGE",
      orderTrackingId,
      orderMerchantReference: merchantReference,
      status: 200,
    });
  } catch (error) {
    sendJson(res, 500, {
      orderNotificationType: query.get("OrderNotificationType") || "IPNCHANGE",
      orderTrackingId,
      orderMerchantReference: merchantReference,
      status: 500,
      message: error.message,
    });
  }
}

function paymentPage(title, message, merchantReference = "") {
  return `<!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>${title}</title>
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <main class="payment-result">
          <section>
            <p class="eyebrow">Pesapal payment</p>
            <h1>${title}</h1>
            <p>${message}</p>
            ${merchantReference ? `<p><strong>Reference:</strong> ${merchantReference}</p>` : ""}
            <a class="button primary" href="/#application">Return to application</a>
          </section>
        </main>
      </body>
    </html>`;
}

function serveStatic(req, res, pathname) {
  const requestedPath = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.normalize(path.join(ROOT, requestedPath));

  if (!filePath.startsWith(ROOT)) {
    sendHtml(res, 403, "Forbidden");
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      sendHtml(res, 404, "Not found");
      return;
    }

    const contentType = contentTypes[path.extname(filePath)] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": contentType });
    res.end(content);
  });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "POST" && url.pathname === "/api/payments/application-fee") {
    createApplicationPayment(req, res);
    return;
  }

  if (req.method === "GET" && url.pathname === "/payment/callback") {
    handlePaymentCallback(req, res, url.searchParams);
    return;
  }

  if (req.method === "GET" && url.pathname === "/payment/ipn") {
    handleIpn(req, res, url.searchParams);
    return;
  }

  if (req.method === "GET") {
    serveStatic(req, res, url.pathname);
    return;
  }

  sendJson(res, 405, { message: "Method not allowed" });
});

server.listen(PORT, () => {
  console.log(`Horizon Employment Agency running at http://localhost:${PORT}`);
  console.log(`Pesapal environment: ${process.env.PESAPAL_ENV === "live" ? "live" : "sandbox"}`);
});
