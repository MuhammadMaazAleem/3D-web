const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || "";
const accessToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || "";

export interface ShopifyVariant {
  id: string;
  title: string;
  price: {
    amount: string;
    currencyCode: string;
  };
  selectedOptions: {
    name: string;
    value: string;
  }[];
}

export interface ShopifyProduct {
  id: string;
  title: string;
  description: string;
  variants: ShopifyVariant[];
}

export async function shopifyFetch<T>(query: string, variables = {}): Promise<T | null> {
  if (!domain || !accessToken) {
    console.warn("Shopify environment variables are not set. Returning mock fallback data.");
    return null;
  }

  try {
    const response = await fetch(`https://${domain}/api/2024-01/graphql.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": accessToken,
      },
      body: JSON.stringify({ query, variables }),
      cache: "no-store",
    });

    const result = await response.json();
    if (result.errors) {
      console.error("Shopify storefront GraphQL error:", result.errors);
      return null;
    }
    return result.data as T;
  } catch (error) {
    console.error("Shopify storefront API connection failed:", error);
    return null;
  }
}

// GraphQL Query to get our modular canvas system product and variants
const GET_PRODUCT_QUERY = `
  query getProductByHandle($handle: String!) {
    product(handle: $handle) {
      id
      title
      description
      variants(first: 50) {
        edges {
          node {
            id
            title
            price {
              amount
              currencyCode
            }
            selectedOptions {
              name
              value
            }
          }
        }
      }
    }
  }
`;

interface ShopifyProductQueryResponse {
  product: {
    id: string;
    title: string;
    description: string;
    variants: {
      edges: {
        node: ShopifyVariant;
      }[];
    };
  } | null;
}

// Helper to extract clean products
export async function getProductData(handle: string): Promise<ShopifyProduct | null> {
  const data = await shopifyFetch<ShopifyProductQueryResponse>(GET_PRODUCT_QUERY, { handle });
  if (!data || !data.product) return null;

  return {
    id: data.product.id,
    title: data.product.title,
    description: data.product.description,
    variants: data.product.variants.edges.map((edge) => edge.node),
  };
}

// GraphQL Mutation to create a checkout session
const CREATE_CHECKOUT_MUTATION = `
  mutation checkoutCreate($input: CheckoutCreateInput!) {
    checkoutCreate(input: $input) {
      checkout {
        id
        webUrl
      }
      checkoutUserErrors {
        code
        field
        message
      }
    }
  }
`;

interface ShopifyCheckoutCreateResponse {
  checkoutCreate: {
    checkout: {
      id: string;
      webUrl: string;
    } | null;
    checkoutUserErrors: {
      code: string;
      field: string[];
      message: string;
    }[];
  } | null;
}

// Helper to direct users to Shopify checkout
export async function createCheckout(variantId: string, quantity = 1): Promise<string | null> {
  const variables = {
    input: {
      lineItems: [{ variantId, quantity }],
    },
  };

  const data = await shopifyFetch<ShopifyCheckoutCreateResponse>(CREATE_CHECKOUT_MUTATION, variables);
  if (!data || !data.checkoutCreate || !data.checkoutCreate.checkout || data.checkoutCreate.checkoutUserErrors.length > 0) {
    if (data?.checkoutCreate?.checkoutUserErrors) {
      console.error("Checkout errors:", data.checkoutCreate.checkoutUserErrors);
    }
    return null;
  }

  return data.checkoutCreate.checkout.webUrl;
}

