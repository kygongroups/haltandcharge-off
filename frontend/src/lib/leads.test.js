const enquiry = {
  full_name: "Website Test", mobile: "0000000000", email: null,
  enquiry_type: "franchise", city: "Test city", timeline: "Just exploring",
  requirements: "Integration test", consent: true,
  details: { investment_budget: "Up to ₹25 lakh", quick_check: "Needs assessment" },
};

function loadLeads(emailjs = true) {
  jest.resetModules();
  process.env.REACT_APP_EMAILJS_SERVICE_ID = emailjs ? "service_test" : "";
  process.env.REACT_APP_EMAILJS_TEMPLATE_ID = emailjs ? "template_test" : "";
  process.env.REACT_APP_EMAILJS_PUBLIC_KEY = emailjs ? "public_test" : "";
  process.env.REACT_APP_BACKEND_URL = "https://backend.example";
  return require("./leads");
}

beforeEach(() => {
  global.fetch = jest.fn();
  global.AbortSignal.timeout = jest.fn(() => undefined);
});

test("maps the form to the existing template, including empty email and site assessment", () => {
  const { enquiryToEmailParams } = loadLeads();
  expect(enquiryToEmailParams(enquiry)).toMatchObject({
    name: "Website Test", email: "", enquiry_type: "EV Charging Franchise",
    investment_budget: "Up to ₹25 lakh", message: "Integration test\n\nNeeds assessment",
    consent: "Yes", source_page: window.location.href,
  });
});

test("accepts EmailJS plain-text success without trying to parse JSON", async () => {
  const { submitEnquiry } = loadLeads();
  fetch.mockResolvedValue({ ok: true });
  await expect(submitEnquiry(enquiry)).resolves.toEqual({ status: "sent" });
  expect(fetch).toHaveBeenCalledTimes(1);
  const [url, request] = fetch.mock.calls[0];
  expect(url).toBe("https://api.emailjs.com/api/v1.0/email/send");
  expect(JSON.parse(request.body)).toMatchObject({
    service_id: "service_test", template_id: "template_test", user_id: "public_test",
    template_params: { name: "Website Test", email: "" },
  });
  expect(JSON.parse(request.body)).not.toHaveProperty("accessToken");
});

test("rejects failed delivery without retrying through the backend", async () => {
  const { submitEnquiry } = loadLeads();
  fetch.mockResolvedValue({ ok: false, status: 422 });
  await expect(submitEnquiry(enquiry)).rejects.toThrow("422");
  expect(fetch).toHaveBeenCalledTimes(1);
});

test("preserves the backend transport when EmailJS is not configured", async () => {
  const { submitEnquiry } = loadLeads(false);
  fetch.mockResolvedValue({ ok: true, json: async () => ({ id: "test" }) });
  await expect(submitEnquiry(enquiry)).resolves.toEqual({ id: "test" });
  expect(fetch.mock.calls[0][0]).toBe("https://backend.example/api/enquiries");
});

test("does not send without consent", async () => {
  const { submitEnquiry } = loadLeads();
  await expect(submitEnquiry({ ...enquiry, consent: false })).rejects.toThrow("consent");
  expect(fetch).not.toHaveBeenCalled();
});
