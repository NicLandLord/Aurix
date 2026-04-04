const STRIPE_API_BASE = "https://api.stripe.com/v1";
const STRIPE_API_VERSION = "2026-02-25.clover";

const plans = [
  {
    slug: "aurix_starter",
    name: "Aurix Starter",
    amount: 4900,
    description:
      "Perfect for startups getting their first certification. Includes 1 compliance framework, AI gap analysis, basic evidence collection, compliance score dashboard, plain-language reports, and email support.",
    paymentLinkMessage:
      "Abonnement Aurix Starter actif. Vous pouvez maintenant lancer votre premier audit de conformite pilote par IA.",
  },
  {
    slug: "aurix_professional",
    name: "Aurix Professional",
    amount: 14900,
    description:
      "For growing teams managing multiple frameworks. Includes all compliance frameworks, advanced AI gap analysis, automated evidence collection, real-time compliance scoring, custom report templates, priority support, team collaboration for up to 10 members, and API access.",
    paymentLinkMessage:
      "Abonnement Aurix Professional actif. Vous disposez maintenant de l'ensemble des frameworks et des fonctions avancees de collecte de preuves.",
  },
  {
    slug: "aurix_enterprise",
    name: "Aurix Enterprise",
    amount: 39900,
    description:
      "For organizations with complex compliance needs. Includes everything in Professional plus custom framework support, a dedicated compliance advisor, SSO and advanced security, unlimited team members, custom integrations, SLA guarantee, and on-call support.",
    paymentLinkMessage:
      "Abonnement Aurix Enterprise actif. Votre equipe peut maintenant beneficier des fonctions avancees, du SSO et d'un accompagnement dedie.",
  },
];

function requireSecretKey() {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error(
      "STRIPE_SECRET_KEY is missing. Export a Stripe secret key, then rerun this script.",
    );
  }

  return secretKey;
}

function appendFormValue(form, key, value) {
  if (value === undefined || value === null) {
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((entry, index) => {
      appendFormValue(form, `${key}[${index}]`, entry);
    });
    return;
  }

  if (typeof value === "object") {
    Object.entries(value).forEach(([childKey, childValue]) => {
      appendFormValue(form, `${key}[${childKey}]`, childValue);
    });
    return;
  }

  form.append(key, String(value));
}

async function stripeRequest(secretKey, method, path, payload) {
  const normalizedPath = path.startsWith("/") ? path.slice(1) : path;
  const url = new URL(normalizedPath, `${STRIPE_API_BASE}/`);
  const headers = {
    Authorization: `Bearer ${secretKey}`,
    "Stripe-Version": STRIPE_API_VERSION,
  };

  const requestInit = {
    method,
    headers,
  };

  if (payload) {
    const form = new URLSearchParams();

    Object.entries(payload).forEach(([key, value]) => {
      appendFormValue(form, key, value);
    });

    headers["Content-Type"] = "application/x-www-form-urlencoded";
    requestInit.body = form;
  }

  const response = await fetch(url, requestInit);
  const data = await response.json();

  if (!response.ok) {
    const message =
      data?.error?.message ??
      `Stripe API request failed with status ${response.status}`;
    throw new Error(`${method} ${path} failed: ${message}`);
  }

  return data;
}

async function listAll(secretKey, path, extraParams = {}) {
  const records = [];
  let hasMore = true;
  let startingAfter;

  while (hasMore) {
    const query = new URLSearchParams({ limit: "100" });
    Object.entries(extraParams).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        query.append(key, String(value));
      }
    });

    if (startingAfter) {
      query.append("starting_after", startingAfter);
    }

    const page = await stripeRequest(secretKey, "GET", `${path}?${query}`);
    records.push(...page.data);
    hasMore = Boolean(page.has_more);
    startingAfter = page.data.at(-1)?.id;
  }

  return records;
}

async function findOrCreateProduct(secretKey, plan) {
  const products = await listAll(secretKey, "/products", { active: true });
  const existing = products.find(
    (product) => product.metadata?.aurix_slug === plan.slug,
  );

  if (existing) {
    const updated = await stripeRequest(
      secretKey,
      "POST",
      `/products/${existing.id}`,
      {
        name: plan.name,
        description: plan.description,
        metadata: {
          aurix_slug: plan.slug,
          managed_by: "codex",
        },
      },
    );

    return updated;
  }

  return stripeRequest(secretKey, "POST", "/products", {
    name: plan.name,
    description: plan.description,
    metadata: {
      aurix_slug: plan.slug,
      managed_by: "codex",
    },
  });
}

async function findOrCreateMonthlyPrice(secretKey, product, plan) {
  const prices = await listAll(secretKey, "/prices", {
    active: true,
    product: product.id,
    type: "recurring",
  });

  const existing = prices.find(
    (price) =>
      price.currency === "usd" &&
      price.unit_amount === plan.amount &&
      price.recurring?.interval === "month",
  );

  if (existing) {
    return existing;
  }

  const createdPrice = await stripeRequest(secretKey, "POST", "/prices", {
    currency: "usd",
    unit_amount: plan.amount,
    product: product.id,
    recurring: {
      interval: "month",
    },
    metadata: {
      aurix_slug: plan.slug,
      managed_by: "codex",
    },
  });

  await stripeRequest(secretKey, "POST", `/products/${product.id}`, {
    default_price: createdPrice.id,
  });

  return createdPrice;
}

async function findOrCreatePaymentLink(secretKey, price, plan) {
  const paymentLinks = await listAll(secretKey, "/payment_links", {
    active: true,
  });

  const existing = paymentLinks.find(
    (paymentLink) =>
      paymentLink.metadata?.aurix_slug === plan.slug &&
      paymentLink.metadata?.price_id === price.id,
  );

  if (existing) {
    return existing;
  }

  return stripeRequest(secretKey, "POST", "/payment_links", {
    "line_items": [
      {
        price: price.id,
        quantity: 1,
      },
    ],
    allow_promotion_codes: true,
    metadata: {
      aurix_slug: plan.slug,
      price_id: price.id,
      managed_by: "codex",
    },
    subscription_data: {
      metadata: {
        aurix_slug: plan.slug,
      },
    },
    after_completion: {
      type: "hosted_confirmation",
      hosted_confirmation: {
        custom_message: plan.paymentLinkMessage,
      },
    },
  });
}

async function verifyPaymentLink(url) {
  const response = await fetch(url, {
    method: "GET",
    redirect: "manual",
  });

  if (response.status < 200 || response.status >= 400) {
    throw new Error(`Payment link verification failed for ${url}: ${response.status}`);
  }

  return response.status;
}

async function main() {
  const secretKey = requireSecretKey();
  const mode = secretKey.startsWith("sk_live_") ? "live" : "test";
  const summary = [];

  console.log(`Using Stripe ${mode} mode.`);

  for (const plan of plans) {
    const product = await findOrCreateProduct(secretKey, plan);
    const price = await findOrCreateMonthlyPrice(secretKey, product, plan);
    const paymentLink = await findOrCreatePaymentLink(secretKey, price, plan);
    const verificationStatus = await verifyPaymentLink(paymentLink.url);

    summary.push({
      plan: plan.name,
      productId: product.id,
      priceId: price.id,
      paymentLinkId: paymentLink.id,
      paymentLinkUrl: paymentLink.url,
      verificationStatus,
    });
  }

  console.table(summary);
  console.log(JSON.stringify({ mode, products: summary }, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
