const API_TOKEN = "tQNo599kUDOCtYp4Jm40dzVIYUFglSTUMiHCHql1X6IhdVFLqVIL3kt8XYsp";
const BASE_URL = "https://auth.scrizapay.in/api";

export interface Provider {
  provider_id: number;
  provider_name: string;
  service_id: number;
  service_name: string;
  provider_icon: string;
}

export interface GetProvidersResponse {
  status: string;
  providers: Provider[];
}

export interface PaymentResponse {
  status: "success" | "failure" | "pending";
  message: string;
  operator_ref: string;
  payid: number;
}

export interface BillVerifyResponse {
  status: string;
  message?: string;
  optional4?: string; // Verified Ref ID
  bill_amount?: number;
  customer_name?: string;
  due_date?: string;
  [key: string]: any;
}

export const getProviders = async (): Promise<GetProvidersResponse> => {
  const response = await fetch(`${BASE_URL}/application/v1/get-provider`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      api_token: API_TOKEN,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch providers");
  }

  return response.json();
};

export const processPayment = async (
  number: string,
  amount: number,
  providerId: number,
  clientId: string
): Promise<PaymentResponse> => {
  const url = new URL(`${BASE_URL}/telecom/v1/payment`);
  url.searchParams.append("api_token", API_TOKEN);
  url.searchParams.append("number", number);
  url.searchParams.append("amount", amount.toString());
  url.searchParams.append("provider_id", providerId.toString());
  url.searchParams.append("client_id", clientId);

  const response = await fetch(url.toString(), {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error("Payment request failed");
  }

  return response.json();
};

export const generateClientId = (): string => {
  return `CLIENT_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const validateProvider = async (provider_id: number) => {
  const response = await fetch(`${BASE_URL}/telecom/v1/provider-validation`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      api_token: API_TOKEN,
      provider_id,
    }),
  });

  if (!response.ok) throw new Error("Validation API failed");
  return response.json();
};

export const billVerify = async (
  provider_id: number,
  params: Record<string, any>
): Promise<BillVerifyResponse> => {
  const formData = new FormData();

  formData.append("api_token", API_TOKEN);
  formData.append("provider_id", provider_id.toString());

  Object.keys(params).forEach((key) => {
    formData.append(key, params[key]);
  });

  const response = await fetch(`${BASE_URL}/telecom/v1/bill-verify`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) throw new Error("Failed to verify bill");

  return response.json();
};

