const supplierStorageKey = "vendora-suppliers";
const rows = document.getElementById("supplier-rows");
const managementRows = document.getElementById("management-rows");
const purchaseOrderRows = document.getElementById("purchase-order-rows");
const contractRows = document.getElementById("contract-rows");
const riskComplianceRows = document.getElementById("risk-compliance-rows");
const directPurchaseRows = document.getElementById("direct-purchase-rows");
const invoiceRows = document.getElementById("invoice-rows");
const searchInput = document.getElementById("supplier-search");
const statusFilter = document.getElementById("status-filter");
const managementSearch = document.getElementById("management-search");
const purchaseOrderSearch = document.getElementById("purchase-order-search");
const purchaseOrderStatusFilter = document.getElementById("purchase-order-status-filter");
const contractSearch = document.getElementById("contract-search");
const contractStatusFilter = document.getElementById("contract-status-filter");
const directPurchaseSearch = document.getElementById("direct-purchase-search");
const invoiceSearch = document.getElementById("invoice-search");
const invoiceStatusFilter = document.getElementById("invoice-status-filter");
const pettyCashTransactionRows = document.getElementById("petty-cash-transaction-rows");
const pettyCashReconciliationRows = document.getElementById("petty-cash-reconciliation-rows");
const resultCount = document.getElementById("result-count");
const managementResultCount = document.getElementById("management-result-count");
const dialog = document.getElementById("supplier-dialog");
const expenseCategoryEditDialog = document.getElementById("expense-category-edit-dialog");
const profileDialog = document.getElementById("profile-dialog");
const accountDialog = document.getElementById("account-dialog");
const helpDialog = document.getElementById("help-dialog");
const workspaceDialog = document.getElementById("workspace-dialog");
const notificationsDialog = document.getElementById("notifications-dialog");
const spendDialog = document.getElementById("spend-dialog");
const purchaseOrderDialog = document.getElementById("purchase-order-dialog");
const contractDialog = document.getElementById("contract-dialog");
const directPurchaseDialog = document.getElementById("direct-purchase-dialog");
const invoiceDialog = document.getElementById("invoice-dialog");
const toast = document.getElementById("toast");
const loginGate = document.getElementById("login-gate");
const appShell = document.querySelector(".app");
const monthlySpendStorageKey = "vendora-monthly-spend";
const purchaseOrderStorageKey = "vendora-purchase-orders";
const contractStorageKey = "vendora-contracts";
const directPurchaseStorageKey = "vendora-direct-purchases";
const invoiceStorageKey = "vendora-invoices";
const pettyCashStorageKey = "vendora-petty-cash-transactions";
const pettyCashReconciliationStorageKey = "vendora-petty-cash-reconciliations";
const contractStatuses = ["Draft", "Active", "Completed", "Terminated"];
const companySettingsStorageKey = "vendora-company-settings";
const defaultExpenseCategoryMappings = [
  { mainCategory: "Repairs & Maintenance (Facility & Machinery)", expenseLineItem: "AC Maintenance" },
  { mainCategory: "Staff & Payroll", expenseLineItem: "Accommodation Expense" },
  { mainCategory: "Staff & Payroll", expenseLineItem: "Advance Salary" },
  { mainCategory: "Repairs & Maintenance (Facility & Machinery)", expenseLineItem: "Building Maintenance" },
  { mainCategory: "Fleet, Fuel & Vehicle Expenses", expenseLineItem: "Car Maintenance" },
  { mainCategory: "Food & Staff Welfare", expenseLineItem: "Food - Office" },
  { mainCategory: "Food & Staff Welfare", expenseLineItem: "Food - Outside Visit / Delivery" },
  { mainCategory: "Food & Staff Welfare", expenseLineItem: "Food - Production Team" },
  { mainCategory: "Fleet, Fuel & Vehicle Expenses", expenseLineItem: "Fuel - Honda HRV" },
  { mainCategory: "Fleet, Fuel & Vehicle Expenses", expenseLineItem: "Fuel - Lite Ace" },
  { mainCategory: "Fleet, Fuel & Vehicle Expenses", expenseLineItem: "Fuel - Nissan Sunny" },
  { mainCategory: "Fleet, Fuel & Vehicle Expenses", expenseLineItem: "Fleet Expense" },
  { mainCategory: "Repairs & Maintenance (Facility & Machinery)", expenseLineItem: "Machine Maintenance" },
  { mainCategory: "Miscellaneous", expenseLineItem: "Misc." },
  { mainCategory: "Office & Admin Expenses", expenseLineItem: "Mobile Account Recharge." },
  { mainCategory: "Food & Staff Welfare", expenseLineItem: "Office Groceries" },
  { mainCategory: "Delivery & Logistics", expenseLineItem: "Offline Delivery Charges" },
  { mainCategory: "Delivery & Logistics", expenseLineItem: "Online Delivery Charges" },
  { mainCategory: "Fleet, Fuel & Vehicle Expenses", expenseLineItem: "Parking Expense" },
  { mainCategory: "Office & Admin Expenses", expenseLineItem: "Purchase - Computer Accessories" },
  { mainCategory: "Production & Raw Materials", expenseLineItem: "Purchase - Crystal Sheet / Items" },
  { mainCategory: "Repairs & Maintenance (Facility & Machinery)", expenseLineItem: "Purchase - Machine Equip." },
  { mainCategory: "Repairs & Maintenance (Facility & Machinery)", expenseLineItem: "Purchase - Machine Maintenance" },
  { mainCategory: "Outsourced Production & Fabrication", expenseLineItem: "Purchase - Metal Cutting / Etching / Plating" },
  { mainCategory: "Outsourced Production & Fabrication", expenseLineItem: "Purchase - Branding / Etching / Engraving" },
  { mainCategory: "Office & Admin Expenses", expenseLineItem: "Purchase - Office Equip." },
  { mainCategory: "Production & Raw Materials", expenseLineItem: "Purchase - Packing Material" },
  { mainCategory: "Production & Raw Materials", expenseLineItem: "Purchase - Printing Press Items" },
  { mainCategory: "Production & Raw Materials", expenseLineItem: "Purchase - Production Material" },
  { mainCategory: "Production & Raw Materials", expenseLineItem: "Purchase - Promotional Items" },
  { mainCategory: "Production & Raw Materials", expenseLineItem: "Purchase - Raw Material - Glass" },
  { mainCategory: "Office & Admin Expenses", expenseLineItem: "Purchase - Stationary" },
  { mainCategory: "Production & Raw Materials", expenseLineItem: "Purchase - UV Machine Ink" },
  { mainCategory: "Production & Raw Materials", expenseLineItem: "Purchase - Velvet Box" },
  { mainCategory: "Production & Raw Materials", expenseLineItem: "Purchase - Wooden Item / Box / Base" },
  { mainCategory: "Refundable Deposits", expenseLineItem: "Sample Deposit - Promotional Items" },
  { mainCategory: "Refundable Deposits", expenseLineItem: "Sample Deposit" },
  { mainCategory: "Travel", expenseLineItem: "Travel Expense" },
  { mainCategory: "Travel", expenseLineItem: "Air Travel Expense" },
  { mainCategory: "Outsourced Production & Fabrication", expenseLineItem: "Water Jet Cutting Charges" },
  { mainCategory: "Staff & Payroll", expenseLineItem: "Full & Final Settlement" }
];

function migrateLegacyLocalStorageKeys() {
  try {
    const keyPairs = [
      ["sourcewise-suppliers", supplierStorageKey],
      ["sourcewise-monthly-spend", monthlySpendStorageKey],
      ["sourcewise-purchase-orders", purchaseOrderStorageKey],
      ["sourcewise-contracts", contractStorageKey],
      ["sourcewise-direct-purchases", directPurchaseStorageKey],
      ["sourcewise-invoices", invoiceStorageKey],
      ["sourcewise-petty-cash-transactions", pettyCashStorageKey],
      ["sourcewise-petty-cash-reconciliations", pettyCashReconciliationStorageKey],
      ["sourcewise-company-settings", companySettingsStorageKey]
    ];
    keyPairs.forEach(([oldKey, newKey]) => {
      const savedValue = localStorage.getItem(oldKey);
      if (savedValue !== null && localStorage.getItem(newKey) === null) {
        localStorage.setItem(newKey, savedValue);
      }
    });
  } catch (error) {
    console.error("Could not migrate legacy Vendora local data.", error);
  }
}

migrateLegacyLocalStorageKeys();
const defaultCompanySettings = {
  companyName: "Acme Industries",
  contactEmail: "",
  phone: "",
  website: "",
  address: "",
  vatTrn: "",
  logoDataUrl: "",
  expenseCategoryMappings: defaultExpenseCategoryMappings.map((mapping) => ({ ...mapping })),
  expenseCategoryMappingsSeedVersion: 2
};
let suppliers = [];
let monthlySpendEntries = [];
let purchaseOrders = [];
let contracts = [];
let directPurchases = [];
let invoices = [];
let pettyCashTransactions = [];
let pettyCashReconciliations = [];
let companySettings = { ...defaultCompanySettings };
let expenseCategoryMappingsDraft = [];
let editingExpenseCategoryMappingIndex = null;
let companyLogoDraftDataUrl;
let pendingWorkspaceBackup = null;
let selectedSupplierId = null;
let editingSupplierId = null;
let editingContractId = null;
let editingPurchaseOrderId = null;
let editingDirectPurchaseId = null;
let editingInvoiceId = null;
let editingPettyCashTransactionId = null;
let pendingPettyCashPaymentUndoId = null;
let toastTimeout;
let dataMode = "local";
let currentRole = "manager";
let currentUser = null;
let supabaseClient = null;
let realtimeChannel = null;
let pettyCashDataReady = true;
let contractsDataReady = true;

function makeLocalId() {
  return "local-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
}

function formatSpend(value, currency) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "—";
  const code = String(currency || "AED").toUpperCase();
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency: code,
      notation: "compact",
      maximumFractionDigits: 1
    }).format(amount);
  } catch (error) {
    return code + " " + new Intl.NumberFormat("en", {
      notation: "compact",
      maximumFractionDigits: 1
    }).format(amount);
  }
}

function formatOrderMoney(value, currency) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "—";
  const code = String(currency || "AED").toUpperCase();
  try {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency: code,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  } catch (error) {
    return code + " " + new Intl.NumberFormat("en", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  }
}

function monthKey(date) {
  return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0");
}

function monthRange(count) {
  const now = new Date();
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - count + index + 1, 1);
    return monthKey(date);
  });
}

function monthLabel(value) {
  const parts = value.split("-").map(Number);
  return new Intl.DateTimeFormat("en", { month: "short" }).format(new Date(parts[0], parts[1] - 1, 1));
}

function monthLabelWithYear(value) {
  const parts = value.split("-").map(Number);
  return new Intl.DateTimeFormat("en", { month: "long", year: "numeric" })
    .format(new Date(parts[0], parts[1] - 1, 1));
}

function dashboardSpendMonth() {
  const value = document.getElementById("spend-period").value;
  return /^\d{4}-\d{2}$/.test(value) ? value : monthKey(new Date());
}

function formatSpendTotals(entries, fallbackCurrency) {
  const totals = new Map();
  entries.forEach((entry) => totals.set(entry.currency, (totals.get(entry.currency) || 0) + entry.amount));
  if (totals.size > 1) return "Multiple";
  const currency = totals.keys().next().value || fallbackCurrency || "AED";
  return formatSpend(totals.get(currency) || 0, currency);
}

const purchaseOrderStatuses = [
  "Draft", "Pending approval", "Approved", "Ordered",
  "Partially received", "Received", "Cancelled"
];
const invoiceStatuses = ["Received", "Under review", "Approved", "Paid", "Disputed", "Voided"];
const pettyCashTypes = ["opening_balance", "cash_top_up", "expense"];
const pettyCashPaymentMethods = ["Cash", "Card", "Bank transfer"];
const pettyCashAedDenominations = [1000, 500, 200, 100, 50, 20, 10, 5, 1, 0.5, 0.25];

function localDateValue(date) {
  return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0")
    + "-" + String(date.getDate()).padStart(2, "0");
}

function isValidDateOnly(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00");
  return !Number.isNaN(date.getTime()) && localDateValue(date) === value;
}

function roundMoney(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function purchaseOrderItemTotal(item) {
  return roundMoney(item.quantity * item.unitPrice);
}

function purchaseOrderTotal(items) {
  return roundMoney(items.reduce((sum, item) => sum + purchaseOrderItemTotal(item), 0));
}

function normalizePurchaseOrder(value) {
  if (!value || typeof value !== "object") throw new Error("A purchase order has an invalid format.");
  const sourceItems = value.items || value.purchase_order_items;
  if (!Array.isArray(sourceItems) || sourceItems.length === 0) throw new Error("A purchase order must contain at least one line item.");
  const items = sourceItems.map((item) => {
    const quantity = Number(item.quantity);
    const unitPrice = Number(item.unitPrice !== undefined ? item.unitPrice : item.unit_price);
    const description = String(item.description || "").trim();
    const category = String(item.expenseLineItem || item.expense_line_item || item.category || "").trim();
    const categoryMapping = mappingForExistingCategory(
      item.mainCategory || item.main_category,
      category
    );
    const mainCategory = categoryMapping ? categoryMapping.mainCategory : "";
    if (!description || category.length > 100
      || (category && (!mainCategory || mainCategory.length > 100))
      || !Number.isFinite(quantity)
      || quantity <= 0 || !Number.isFinite(unitPrice) || unitPrice < 0) {
      throw new Error("A purchase order contains an invalid line item.");
    }
    return {
      id: String(item.id || makeLocalId()),
      mainCategory,
      description,
      category,
      quantity,
      unitPrice,
      lineTotal: purchaseOrderItemTotal({ quantity, unitPrice })
    };
  });
  const status = String(value.status || "Draft");
  if (!purchaseOrderStatuses.includes(status)) throw new Error("A purchase order has an invalid status.");
  return {
    id: String(value.id || makeLocalId()),
    poNumber: String(value.poNumber || value.po_number || ""),
    supplierId: String(value.supplierId || value.supplier_id || ""),
    orderDate: String(value.orderDate || value.order_date || ""),
    expectedDeliveryDate: String(value.expectedDeliveryDate || value.expected_delivery_date || ""),
    currency: String(value.currency || "AED").toUpperCase(),
    status,
    notes: String(value.notes || ""),
    totalAmount: purchaseOrderTotal(items),
    items,
    createdAt: String(value.createdAt || value.created_at || "")
  };
}

function normalizeInvoice(value) {
  if (!value || typeof value !== "object") throw new Error("An invoice has an invalid format.");
  const supplierId = String(value.supplierId || value.supplier_id || "");
  const invoiceNumber = String(value.invoiceNumber || value.invoice_number || "").trim();
  const invoiceDate = String(value.invoiceDate || value.invoice_date || "");
  const dueDate = String(value.dueDate || value.due_date || "");
  const currency = String(value.currency || "AED").toUpperCase();
  const subtotal = roundMoney(Number(value.subtotal));
  const vatAmount = roundMoney(Number(value.vatAmount !== undefined ? value.vatAmount : value.vat_amount || 0));
  const totalAmount = roundMoney(subtotal + vatAmount);
  const status = String(value.status || "Received");
  const reference = String(value.reference || "");
  const notes = String(value.notes || "");
  const purchaseOrderId = String(value.purchaseOrderId || value.purchase_order_id || "");
  const directPurchaseId = String(value.directPurchaseId || value.direct_purchase_id || "");
  if (!supplierId || !invoiceNumber || invoiceNumber.length > 100
    || !isValidDateOnly(invoiceDate)
    || (dueDate && (!isValidDateOnly(dueDate) || dueDate < invoiceDate))
    || !/^[A-Z]{3}$/.test(currency)
    || !Number.isFinite(subtotal) || subtotal < 0 || subtotal > 999999999999.99
    || !Number.isFinite(vatAmount) || vatAmount < 0 || vatAmount > 999999999999.99
    || totalAmount <= 0 || totalAmount > 999999999999.99
    || !invoiceStatuses.includes(status) || reference.length > 100 || notes.length > 1000) {
    throw new Error("An invoice contains invalid details.");
  }
  return {
    id: String(value.id || makeLocalId()),
    supplierId,
    purchaseOrderId,
    directPurchaseId,
    invoiceNumber,
    invoiceDate,
    dueDate,
    currency,
    subtotal,
    vatAmount,
    totalAmount,
    status,
    reference,
    notes,
    createdAt: String(value.createdAt || value.created_at || ""),
    updatedAt: String(value.updatedAt || value.updated_at || "")
  };
}

function normalizeContract(value) {
  if (!value || typeof value !== "object") throw new Error("A contract has an invalid format.");
  const supplierId = String(value.supplierId || value.supplier_id || "");
  const contractReference = String(value.contractReference || value.contract_reference || "").trim();
  const startDate = String(value.startDate || value.start_date || "");
  const endDate = String(value.endDate || value.end_date || "");
  const valueInput = value.contractValue !== undefined ? value.contractValue : value.contract_value;
  const contractValue = valueInput === undefined || valueInput === null || valueInput === ""
    ? null
    : Number(valueInput);
  const currency = String(value.currency || "AED").toUpperCase();
  const status = String(value.status || "Draft");
  const notes = String(value.notes || "").trim();
  if (!supplierId || !contractReference || contractReference.length > 100
    || !isValidDateOnly(startDate)
    || (endDate && (!isValidDateOnly(endDate) || endDate < startDate))
    || (contractValue !== null && (!Number.isFinite(contractValue)
      || contractValue < 0 || contractValue > 999999999999.99))
    || !/^[A-Z]{3}$/.test(currency) || !contractStatuses.includes(status)
    || notes.length > 1000) {
    throw new Error("A contract contains invalid details.");
  }
  return {
    id: String(value.id || makeLocalId()),
    supplierId,
    contractReference,
    startDate,
    endDate,
    contractValue,
    currency,
    status,
    notes,
    createdAt: String(value.createdAt || value.created_at || ""),
    updatedAt: String(value.updatedAt || value.updated_at || "")
  };
}

function normalizePettyCashTransaction(value) {
  if (!value || typeof value !== "object") throw new Error("A petty cash transaction has an invalid format.");
  const type = String(value.type || value.transaction_type || "");
  const transactionDate = String(value.transactionDate || value.transaction_date || "");
  const amount = roundMoney(Number(value.amount));
  const currency = String(value.currency || "AED").toUpperCase();
  const paymentMethod = String(value.paymentMethod || value.payment_method || "Cash");
  const supplierId = String(value.supplierId || value.supplier_id || "");
  const sourceInvoiceId = String(value.sourceInvoiceId || value.source_invoice_id || "");
  const sourceDirectPurchaseId = String(value.sourceDirectPurchaseId || value.source_direct_purchase_id || "");
  const sourceInvoicePreviousStatus = String(
    value.sourceInvoicePreviousStatus || value.source_invoice_previous_status || ""
  );
  const payee = String(value.payee || "").trim();
  const category = String(value.expenseLineItem || value.expense_line_item || value.category || "").trim();
  const categoryMapping = mappingForExistingCategory(
    value.mainCategory || value.main_category,
    category
  );
  const mainCategory = categoryMapping ? categoryMapping.mainCategory : "";
  const description = String(value.description || "").trim();
  const reference = String(value.reference || "").trim();
  const notes = String(value.notes || "").trim();
  const status = String(value.status || "Active");
  const voidedAt = String(value.voidedAt || value.voided_at || "");
  if (!pettyCashTypes.includes(type) || !isValidDateOnly(transactionDate)
    || !Number.isFinite(amount) || amount < 0 || amount > 999999999999.99
    || !/^[A-Z]{3}$/.test(currency) || !pettyCashPaymentMethods.includes(paymentMethod)
    || !["Active", "Voided"].includes(status)
    || payee.length > 100 || category.length > 100 || mainCategory.length > 100
    || description.length > 200
    || reference.length > 100 || notes.length > 1000
    || (status === "Voided" && !voidedAt) || (status === "Active" && voidedAt)
    || (type === "opening_balance" && (paymentMethod !== "Cash" || amount < 0))
    || (type === "cash_top_up" && (paymentMethod !== "Cash" || amount <= 0))
    || (type === "expense" && (amount <= 0 || !payee || !mainCategory || !category || !description))
    || (sourceInvoicePreviousStatus
      && (!sourceInvoiceId || !["Received", "Under review", "Approved"].includes(sourceInvoicePreviousStatus)))
    || ((sourceInvoiceId || sourceDirectPurchaseId)
      && (type !== "expense" || paymentMethod !== "Cash"))) {
    throw new Error("A petty cash transaction contains invalid details.");
  }
  return {
    id: String(value.id || makeLocalId()),
    type,
    transactionDate,
    amount,
    currency,
    paymentMethod,
    supplierId,
    sourceInvoiceId,
    sourceDirectPurchaseId,
    sourceInvoicePreviousStatus,
    payee,
    mainCategory,
    category,
    description,
    reference,
    notes,
    status,
    voidedAt,
    createdAt: String(value.createdAt || value.created_at || "")
  };
}

function normalizeCompanySettings(value) {
  if (!value || typeof value !== "object") throw new Error("Company settings have an invalid format.");
  const savedMappings = value.expenseCategoryMappings !== undefined
    ? value.expenseCategoryMappings
    : value.expense_category_mappings;
  const legacyCategories = value.expenseCategories !== undefined
    ? value.expenseCategories
    : value.expense_categories;
  const savedSeedVersion = Number(
    value.expenseCategoryMappingsSeedVersion || value.expense_category_mappings_seed_version || 0
  );
  let expenseCategoryMappings = savedMappings !== undefined
    ? normalizeExpenseCategoryMappings(savedMappings)
    : mergeExpenseCategoryMappings(
      defaultExpenseCategoryMappings,
      legacyExpenseCategoryMappings(legacyCategories)
    );
  if (!Number.isInteger(savedSeedVersion) || savedSeedVersion < 2) {
    expenseCategoryMappings = mergeExpenseCategoryMappings(
      defaultExpenseCategoryMappings,
      expenseCategoryMappings
    );
  }
  const settings = {
    companyName: String(value.companyName || value.company_name || "").trim(),
    contactEmail: String(value.contactEmail || value.contact_email || "").trim(),
    phone: String(value.phone || "").trim(),
    website: String(value.website || "").trim(),
    address: String(value.address || "").trim(),
    vatTrn: String(value.vatTrn || value.vat_trn || "").trim(),
    logoDataUrl: String(value.logoDataUrl || value.logo_data_url || ""),
    expenseCategoryMappings,
    expenseCategoryMappingsSeedVersion: 2
  };
  if (!settings.companyName || settings.companyName.length > 100
    || settings.contactEmail.length > 254
    || (settings.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.contactEmail))
    || settings.phone.length > 40 || settings.website.length > 200
    || settings.address.length > 300 || settings.vatTrn.length > 50
    || (settings.website && !/^https?:\/\/\S+$/i.test(settings.website))
    || settings.logoDataUrl.length > 700000
    || (settings.logoDataUrl
      && !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(settings.logoDataUrl))) {
    throw new Error("Check the company name, contact details, website, and logo.");
  }
  return settings;
}

function normalizeExpenseCategories(value) {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value) || value.length > 100) {
    throw new Error("Expense categories must be a list of up to 100 entries.");
  }
  const categories = [];
  const seen = new Set();
  value.forEach((entry) => {
    const category = String(entry || "").trim();
    if (!category || category.length > 100) {
      throw new Error("Each expense category must contain 1 to 100 characters.");
    }
    const key = category.toLocaleLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      categories.push(category);
    }
  });
  return categories;
}

function normalizeExpenseCategoryMappings(value) {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value) || value.length > 500) {
    throw new Error("Expense categories must be a list of up to 500 category and line-item pairs.");
  }
  const mappings = [];
  const seen = new Set();
  value.forEach((entry) => {
    const isLegacyCategory = typeof entry === "string";
    const mainCategory = String(isLegacyCategory
      ? entry
      : entry && (entry.mainCategory || entry.main_category) || "").trim();
    const expenseLineItem = String(isLegacyCategory
      ? entry
      : entry && (entry.expenseLineItem || entry.expense_line_item || entry.category) || "").trim();
    if (!mainCategory || mainCategory.length > 100
      || !expenseLineItem || expenseLineItem.length > 100) {
      throw new Error("Each expense category and line item must contain 1 to 100 characters.");
    }
    const canonicalMainCategory = mappings.find((mapping) =>
      mapping.mainCategory.toLocaleLowerCase() === mainCategory.toLocaleLowerCase()
    );
    const savedMainCategory = canonicalMainCategory ? canonicalMainCategory.mainCategory : mainCategory;
    const key = savedMainCategory.toLocaleLowerCase() + "\u0000" + expenseLineItem.toLocaleLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      mappings.push({ mainCategory: savedMainCategory, expenseLineItem });
    }
  });
  return mappings;
}

function legacyExpenseCategoryMappings(value) {
  return normalizeExpenseCategories(value).filter((category) =>
    category.toLocaleLowerCase() !== "test"
  ).map((category) =>
    defaultExpenseCategoryMappings.find((mapping) =>
      mapping.expenseLineItem.toLocaleLowerCase() === category.toLocaleLowerCase()
    ) || { mainCategory: category, expenseLineItem: category }
  );
}

function mergeExpenseCategoryMappings() {
  return normalizeExpenseCategoryMappings(Array.from(arguments).flat());
}

function mappingForExistingCategory(mainCategory, expenseLineItem) {
  const normalizedMainCategory = String(mainCategory || "").trim();
  const normalizedLineItem = String(expenseLineItem || "").trim();
  if (!normalizedLineItem) return null;
  return {
    mainCategory: normalizedMainCategory || (defaultExpenseCategoryMappings.find((mapping) =>
      mapping.expenseLineItem.toLocaleLowerCase() === normalizedLineItem.toLocaleLowerCase()
    ) || {}).mainCategory || normalizedLineItem,
    expenseLineItem: normalizedLineItem
  };
}

function existingExpenseCategoryMappings() {
  return mergeExpenseCategoryMappings(
    defaultExpenseCategoryMappings,
    directPurchases.flatMap((purchase) => purchase.items.map((item) =>
      mappingForExistingCategory(item.mainCategory, item.category)
    )).filter(Boolean),
    pettyCashTransactions.map((transaction) =>
      mappingForExistingCategory(transaction.mainCategory, transaction.category)
    ).filter(Boolean),
    purchaseOrders.flatMap((order) => order.items.map((item) =>
      mappingForExistingCategory(item.mainCategory, item.category)
    )).filter(Boolean)
  );
}

function normalizePettyCashReconciliation(value) {
  if (!value || typeof value !== "object") throw new Error("A cash reconciliation has an invalid format.");
  const reconciliationDate = String(value.reconciliationDate || value.reconciliation_date || "");
  const expectedCash = roundMoney(Number(value.expectedCash !== undefined ? value.expectedCash : value.expected_cash));
  const countedCash = roundMoney(Number(value.countedCash !== undefined ? value.countedCash : value.counted_cash));
  const variance = roundMoney(Number(value.variance));
  const currency = String(value.currency || "AED").toUpperCase();
  const notes = String(value.notes || "").trim();
  const sourceDenominationCounts = value.denominationCounts !== undefined
    ? value.denominationCounts
    : value.denomination_counts || [];
  if (!Array.isArray(sourceDenominationCounts)) {
    throw new Error("A cash reconciliation has an invalid denomination breakdown.");
  }
  const denominationCounts = sourceDenominationCounts.map((entry) => ({
    denomination: Number(entry && entry.denomination),
    quantity: Number(entry && entry.quantity)
  }));
  const denominationSet = new Set();
  let denominationTotalCents = 0;
  for (const entry of denominationCounts) {
    if (!pettyCashAedDenominations.includes(entry.denomination)
      || !Number.isSafeInteger(entry.quantity) || entry.quantity < 0
      || denominationSet.has(entry.denomination)) {
      throw new Error("A cash reconciliation has an invalid denomination breakdown.");
    }
    denominationSet.add(entry.denomination);
    denominationTotalCents += Math.round(entry.denomination * 100) * entry.quantity;
  }
  if (!isValidDateOnly(reconciliationDate) || !Number.isFinite(expectedCash)
    || !Number.isFinite(countedCash) || countedCash < 0 || !Number.isFinite(variance)
    || roundMoney(countedCash - expectedCash) !== variance
    || !/^[A-Z]{3}$/.test(currency) || notes.length > 1000
    || (denominationCounts.length > 0
      && (currency !== "AED" || denominationCounts.length !== pettyCashAedDenominations.length
        || denominationSet.size !== pettyCashAedDenominations.length
        || !Number.isSafeInteger(denominationTotalCents)
        || denominationTotalCents !== Math.round(countedCash * 100)))) {
    throw new Error("A cash reconciliation contains invalid details.");
  }
  return {
    id: String(value.id || makeLocalId()),
    reconciliationDate,
    expectedCash,
    countedCash,
    variance,
    currency,
    denominationCounts,
    notes,
    createdAt: String(value.createdAt || value.created_at || "")
  };
}

function invoiceIsOverdue(invoice) {
  return !["Paid", "Voided"].includes(invoice.status)
    && Boolean(invoice.dueDate) && invoice.dueDate < localDateValue(new Date());
}

function nextLocalPurchaseOrderNumber(orderDate) {
  const year = String(orderDate || localDateValue(new Date())).slice(0, 4);
  const prefix = "PO-" + year + "-";
  const largest = purchaseOrders.reduce((max, order) => {
    if (!order.poNumber.startsWith(prefix)) return max;
    const number = Number(order.poNumber.slice(prefix.length));
    return Number.isInteger(number) ? Math.max(max, number) : max;
  }, 0);
  return prefix + String(largest + 1).padStart(5, "0");
}

function supplierAnnualSpend(supplier) {
  const months = new Set(monthRange(12));
  const entries = allSpendEntries().filter((entry) => entry.supplierId === supplier.id && months.has(entry.month));
  return formatSpendTotals(entries, supplier.currency);
}

function pettyCashPaymentForInvoice(invoice) {
  return invoice
    ? pettyCashTransactions.find((transaction) =>
      transaction.status === "Active" && transaction.sourceInvoiceId === invoice.id
    ) || null
    : null;
}

function pettyCashPaymentForDirectPurchase(purchase) {
  return purchase
    ? pettyCashTransactions.find((transaction) =>
      transaction.status === "Active" && transaction.sourceDirectPurchaseId === purchase.id
    ) || null
    : null;
}

function invoiceCanBePaidFromPettyCash(invoice) {
  return Boolean(invoice && ["Received", "Under review", "Approved"].includes(invoice.status));
}

function allSpendEntries() {
  return monthlySpendEntries.concat(directPurchases.flatMap((purchase) =>
    purchase.items.map((item) => ({
      supplierId: purchase.supplierId,
      month: purchase.purchaseDate.slice(0, 7),
      amount: item.lineTotal,
      currency: purchase.currency,
      category: item.mainCategory || item.category,
      paymentMethod: pettyCashPaymentForDirectPurchase(purchase) ? "Cash · Petty Cash" : ""
    }))
  )).concat(pettyCashTransactions.filter((transaction) =>
    transaction.type === "expense" && transaction.status === "Active"
      && !transaction.sourceDirectPurchaseId
  ).map((transaction) => ({
    supplierId: transaction.supplierId,
    month: transaction.transactionDate.slice(0, 7),
    amount: transaction.amount,
    currency: transaction.currency,
    category: transaction.mainCategory || transaction.category,
    source: "Petty cash",
    paymentMethod: transaction.paymentMethod
  })));
}

function renderSpendChart(months, entries) {
  const chart = document.getElementById("spend-chart");
  const labels = document.getElementById("spend-month-labels");
  const legend = document.getElementById("spend-chart-legend");
  const colors = ["#60816a", "#4f83a1", "#b27945", "#8a70a2", "#bd6a67", "#719c9a", "#bc9b4b"];
  const currencies = Array.from(new Set(entries.map((entry) => entry.currency))).sort();
  chart.replaceChildren();
  labels.replaceChildren();
  legend.replaceChildren();
  chart.style.height = Math.max(122, currencies.length * 92) + "px";
  months.forEach((month) => {
    const label = document.createElement("span");
    label.textContent = monthLabel(month);
    labels.appendChild(label);
  });
  if (entries.length === 0) {
    const empty = document.createElement("div");
    empty.className = "spend-empty";
    empty.textContent = "No monthly spend recorded in this period.";
    chart.appendChild(empty);
    return;
  }
  currencies.forEach((currency, currencyIndex) => {
    const series = document.createElement("div");
    series.className = "spend-series";
    if (currencies.length > 1) {
      series.style.height = "82px";
      const title = document.createElement("div");
      title.className = "spend-series-title";
      title.textContent = currency;
      series.appendChild(title);
    }
    const values = months.map((month) => entries
      .filter((entry) => entry.currency === currency && entry.month === month)
      .reduce((sum, entry) => sum + entry.amount, 0));
    const maxAmount = Math.max(0, ...values);
    const bars = document.createElement("div");
    bars.className = "spend-bars";
    values.forEach((amount, index) => {
      const column = document.createElement("div");
      column.className = "spend-bar-column";
      const bar = document.createElement("div");
      bar.className = "spend-bar-fill";
      bar.style.backgroundColor = colors[currencyIndex % colors.length];
      bar.style.height = maxAmount > 0 && amount > 0 ? Math.max(2, (amount / maxAmount) * 100) + "%" : "0";
      bar.title = monthLabel(months[index]) + ": " + formatSpend(amount, currency);
      column.appendChild(bar);
      bars.appendChild(column);
    });
    series.appendChild(bars);
    chart.appendChild(series);
    const item = document.createElement("span");
    const marker = document.createElement("i");
    marker.style.backgroundColor = colors[currencyIndex % colors.length];
    item.append(marker, document.createTextNode(currency));
    legend.appendChild(item);
  });
}

function renderSpendCategories(monthlyEntries) {
  const container = document.getElementById("spend-category-breakdown");
  container.replaceChildren();
  const categories = new Map();
  monthlyEntries.forEach((entry) => {
    const supplier = suppliers.find((item) => item.id === entry.supplierId);
    if (!supplier) return;
    const category = entry.category || supplierCategoryName(supplier);
    const key = category + "\u0000" + entry.currency;
    const group = categories.get(key) || { category, currency: entry.currency, amount: 0 };
    group.amount += entry.amount;
    categories.set(key, group);
  });
  const entries = Array.from(categories.values())
    .sort((left, right) => right.amount - left.amount || left.category.localeCompare(right.category));
  if (entries.length === 0) {
    const empty = document.createElement("div");
    empty.className = "category-empty";
    empty.textContent = "No monthly spend recorded in this period.";
    container.appendChild(empty);
    return;
  }
  const maxByCurrency = new Map();
  entries.forEach((entry) => maxByCurrency.set(
    entry.currency,
    Math.max(maxByCurrency.get(entry.currency) || 0, entry.amount)
  ));
  const multipleCurrencies = new Set(entries.map((entry) => entry.currency)).size > 1;
  entries.forEach((entry) => {
    const row = document.createElement("div");
    row.className = "category-row";
    const label = document.createElement("span");
    label.className = "label";
    label.textContent = multipleCurrencies ? entry.category + " · " + entry.currency : entry.category;
    label.title = label.textContent;
    const track = document.createElement("div");
    track.className = "bar-track";
    const bar = document.createElement("div");
    bar.className = "bar-fill";
    const maxAmount = maxByCurrency.get(entry.currency);
    bar.style.width = (maxAmount > 0 ? Math.max(2, (entry.amount / maxAmount) * 100) : 0) + "%";
    track.appendChild(bar);
    const amount = document.createElement("strong");
    amount.textContent = formatSpend(entry.amount, entry.currency);
    row.append(label, track, amount);
    container.appendChild(row);
  });
}

function renderSpendBySupplier(monthlyEntries) {
  const container = document.getElementById("supplier-spend-breakdown");
  const periodLabel = document.getElementById("supplier-spend-period");
  const month = dashboardSpendMonth();
  container.replaceChildren();
  periodLabel.textContent = "Top suppliers for " + monthLabelWithYear(month);

  const groups = new Map();
  monthlyEntries.forEach((entry) => {
    const supplier = suppliers.find((item) => item.id === entry.supplierId);
    if (!supplier) return;
    const key = supplier.id + "\u0000" + entry.currency;
    const group = groups.get(key) || {
      supplierId: supplier.id,
      name: supplier.name,
      currency: entry.currency,
      amount: 0
    };
    group.amount += entry.amount;
    groups.set(key, group);
  });

  const entries = Array.from(groups.values())
    .sort((left, right) => right.amount - left.amount || left.name.localeCompare(right.name))
    .slice(0, 12);
  if (entries.length === 0) {
    const empty = document.createElement("div");
    empty.className = "category-empty";
    empty.textContent = "No supplier spend recorded in this period.";
    container.appendChild(empty);
    return;
  }

  const maxByCurrency = new Map();
  entries.forEach((entry) => maxByCurrency.set(
    entry.currency,
    Math.max(maxByCurrency.get(entry.currency) || 0, entry.amount)
  ));
  const multipleCurrencies = new Set(entries.map((entry) => entry.currency)).size > 1;
  entries.forEach((entry) => {
    const row = document.createElement("div");
    row.className = "supplier-spend-row";

    const name = document.createElement("span");
    name.className = "supplier-spend-name";
    name.textContent = multipleCurrencies ? entry.name + " · " + entry.currency : entry.name;
    name.title = name.textContent;

    const track = document.createElement("div");
    track.className = "bar-track";
    const bar = document.createElement("div");
    bar.className = "bar-fill";
    const maxAmount = maxByCurrency.get(entry.currency);
    bar.style.width = (maxAmount > 0 ? Math.max(2, (entry.amount / maxAmount) * 100) : 0) + "%";
    track.appendChild(bar);

    const amount = document.createElement("strong");
    amount.textContent = formatSpend(entry.amount, entry.currency);
    row.append(name, track, amount);
    container.appendChild(row);
  });
}

function renderSpendDashboard() {
  const month = dashboardSpendMonth();
  const months = [month];
  const monthSet = new Set(months);
  const entries = allSpendEntries().filter((entry) => monthSet.has(entry.month));
  const total = document.getElementById("spend-period-total");
  const note = document.getElementById("spend-period-note");
  total.textContent = formatSpendTotals(entries, "AED");
  note.textContent = entries.length && new Set(entries.map((entry) => entry.currency)).size > 1
    ? "Currencies are kept separate"
    : monthLabelWithYear(month);
  renderSpendChart(months, entries);
  renderSpendCategories(entries);
  renderSpendBySupplier(entries);
}

function supplierCategoryName(supplier) {
  return supplier.category === "Other" && supplier.industryType
    ? supplier.industryType
    : supplier.category || "Uncategorized";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 3000);
}

function normalizeSupplier(value, index) {
  const name = String(value.name || value.company_name || "");
  const status = ["Active", "Inactive", "In review", "Pending"].includes(value.status) ? value.status : "Pending";
  const risk = ["Low", "Medium", "High"].includes(value.risk) ? value.risk : "Low";
  const initials = name.split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toUpperCase();
  return {
    id: String(value.id || makeLocalId()),
    supplierCode: String(value.supplierCode || value.supplier_code || "SUP-" + String(index + 1).padStart(4, "0")),
    name,
    code: String(value.code || initials),
    category: String(value.category || ""),
    industryType: String(value.industryType || value.industry_type || ""),
    tradeName: String(value.tradeName || value.trade_name || ""),
    contactPerson: String(value.contactPerson || value.contact_person || ""),
    email: String(value.email || ""),
    phone: String(value.phone || ""),
    mobile: String(value.mobile || ""),
    streetAddress: String(value.streetAddress || value.street_address || ""),
    city: String(value.city || ""),
    country: String(value.country || ""),
    vatRegistrationNumber: String(value.vatRegistrationNumber || value.vat_registration_number || ""),
    paymentTerms: String(value.paymentTerms || value.payment_terms || "30 Days"),
    currency: String(value.currency || "AED"),
    internalNotes: String(value.internalNotes || value.internal_notes || ""),
    spend: Number.isFinite(Number(value.spend)) ? Number(value.spend) : 0,
    status,
    risk,
    updated: String(value.updated || value.updated_at || "Recently added")
  };
}

function loadLocalSuppliers() {
  try {
    const saved = localStorage.getItem(supplierStorageKey);
    if (saved === null) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || parsed.some((supplier) => !supplier || typeof supplier !== "object" || typeof supplier.name !== "string" || typeof supplier.category !== "string")) {
      throw new Error("Saved supplier data has an invalid format.");
    }
    const savedSuppliers = parsed.filter((supplier) => !String(supplier.id || "").startsWith("sample-"));
    if (savedSuppliers.length !== parsed.length) {
      localStorage.setItem(supplierStorageKey, JSON.stringify(savedSuppliers));
    }
    return savedSuppliers.map(normalizeSupplier);
  } catch (error) {
    console.error("Could not load saved suppliers.", error);
    showToast("Saved suppliers could not be loaded. Starting with an empty supplier list.");
    return [];
  }
}

function saveLocalSuppliers() {
  try {
    localStorage.setItem(supplierStorageKey, JSON.stringify(suppliers));
    return true;
  } catch (error) {
    console.error("Could not save suppliers.", error);
    showToast("Your changes are visible here, but could not be saved in this browser.");
    return false;
  }
}

function normalizeMonthlySpend(value) {
  const month = String(value.month || value.spend_month || "").slice(0, 7);
  const amount = Number(value.amount);
  if (!value.supplierId && !value.supplier_id) throw new Error("A monthly spend entry is missing its supplier.");
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error("A monthly spend entry has an invalid month.");
  if (!Number.isFinite(amount) || amount < 0) throw new Error("A monthly spend entry has an invalid amount.");
  return {
    supplierId: String(value.supplierId || value.supplier_id),
    month,
    amount,
    currency: String(value.currency || "AED").toUpperCase()
  };
}

function normalizeDirectPurchase(value) {
  if (!value || typeof value !== "object") throw new Error("A direct purchase has an invalid format.");
  const supplierId = String(value.supplierId || value.supplier_id || "");
  const purchaseDate = String(value.purchaseDate || value.purchase_date || "");
  const currency = String(value.currency || "AED").toUpperCase();
  const invoiceNumber = String(value.invoiceNumber || value.invoice_number || "").trim();
  const reference = String(value.reference || "").trim();
  const notes = String(value.notes || "").trim();
  if (!supplierId) throw new Error("A direct purchase is missing its supplier.");
  const parsedDate = new Date(purchaseDate + "T00:00:00");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(purchaseDate) || Number.isNaN(parsedDate.getTime())
    || localDateValue(parsedDate) !== purchaseDate) {
    throw new Error("A direct purchase has an invalid date.");
  }
  if (invoiceNumber.length > 100 || reference.length > 100 || notes.length > 1000) {
    throw new Error("A direct purchase has invalid text details.");
  }
  if (!/^[A-Z]{3}$/.test(currency)) throw new Error("A direct purchase has an invalid currency.");
  let sourceItems = value.items || value.direct_purchase_items;
  if (!Array.isArray(sourceItems) || sourceItems.length === 0) {
    sourceItems = value.category || value.description || value.amount !== undefined
      ? [{
        mainCategory: value.mainCategory || value.main_category,
        category: value.category,
        description: value.description,
        quantity: 1,
        unitPrice: value.amount
      }]
      : [];
  }
  if (sourceItems.length < 1 || sourceItems.length > 100) {
    throw new Error("A direct purchase must contain between 1 and 100 line items.");
  }
  const items = sourceItems.map((item) => {
    const category = String(item.category || "").trim();
    const categoryMapping = mappingForExistingCategory(
      item.mainCategory || item.main_category,
      item.expenseLineItem || item.expense_line_item || category
    );
    const description = String(item.description || "").trim();
    const quantity = Number(item.quantity);
    const unitPrice = Number(item.unitPrice !== undefined ? item.unitPrice : item.unit_price);
    if (!category || category.length > 100 || !description || description.length > 200
      || !Number.isFinite(quantity) || quantity <= 0 || quantity > 99999999999.999
      || !Number.isFinite(unitPrice) || unitPrice < 0 || unitPrice > 999999999999.99) {
      throw new Error("A direct purchase contains an invalid line item.");
    }
    return {
      id: String(item.id || makeLocalId()),
      mainCategory: categoryMapping ? categoryMapping.mainCategory : "",
      category: categoryMapping ? categoryMapping.expenseLineItem : category,
      description,
      quantity,
      unitPrice,
      lineTotal: purchaseOrderItemTotal({ quantity, unitPrice })
    };
  });
  const totalAmount = purchaseOrderTotal(items);
  if (!Number.isFinite(totalAmount) || totalAmount <= 0 || totalAmount > 999999999999.99) {
    throw new Error("A direct purchase has an invalid total.");
  }
  return {
    id: String(value.id || makeLocalId()),
    supplierId,
    purchaseDate,
    mainCategory: items[0].mainCategory,
    category: items[0].category,
    description: items[0].description,
    amount: totalAmount,
    totalAmount,
    items,
    currency,
    invoiceNumber,
    reference,
    notes,
    createdAt: String(value.createdAt || value.created_at || ""),
    updatedAt: String(value.updatedAt || value.updated_at || "")
  };
}

function loadLocalMonthlySpend() {
  try {
    const saved = localStorage.getItem(monthlySpendStorageKey);
    if (saved === null) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error("Saved monthly spend data has an invalid format.");
    return parsed.map(normalizeMonthlySpend);
  } catch (error) {
    console.error("Could not load saved monthly spend.", error);
    showToast("Saved monthly spend could not be loaded. Check this browser's saved data.");
    return [];
  }
}

function mapDatabaseMonthlySpend(row) {
  return normalizeMonthlySpend({
    supplier_id: row.supplier_id,
    spend_month: row.spend_month,
    amount: row.amount,
    currency: row.currency
  });
}

function toDatabaseMonthlySpend(entry) {
  return {
    supplier_id: entry.supplierId,
    spend_month: entry.month + "-01",
    amount: entry.amount,
    currency: entry.currency
  };
}

async function loadCloudMonthlySpend() {
  const { data, error } = await supabaseClient
    .from("supplier_monthly_spend")
    .select("supplier_id, spend_month, amount, currency")
    .order("spend_month", { ascending: true });
  if (error) throw error;
  return data.map(mapDatabaseMonthlySpend);
}

function loadLocalDirectPurchases() {
  try {
    const saved = localStorage.getItem(directPurchaseStorageKey);
    if (saved === null) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error("Saved direct purchase data has an invalid format.");
    return parsed.map(normalizeDirectPurchase);
  } catch (error) {
    console.error("Could not load saved direct purchases.", error);
    showToast("Saved direct purchases could not be loaded. Check this browser's saved data.");
    return [];
  }
}

function mapDatabaseDirectPurchase(row, items) {
  return normalizeDirectPurchase({
    id: row.id,
    supplier_id: row.supplier_id,
    purchase_date: row.purchase_date,
    invoice_number: row.invoice_number,
    category: row.category,
    description: row.description,
    amount: row.amount,
    currency: row.currency,
    reference: row.reference,
    notes: row.notes,
    created_at: row.created_at,
    updated_at: row.updated_at,
    items
  });
}

async function loadCloudDirectPurchases() {
  const { data, error } = await supabaseClient
    .from("direct_purchases")
    .select("*")
    .order("purchase_date", { ascending: false })
    .order("created_at", { ascending: false });
  if (error) throw error;
  if (data.length === 0) return [];
  const { data: itemRows, error: itemError } = await supabaseClient
    .from("direct_purchase_items")
    .select("*")
    .in("direct_purchase_id", data.map((purchase) => purchase.id))
    .order("line_number", { ascending: true });
  if (itemError) throw itemError;
  const itemsByPurchase = new Map();
  itemRows.forEach((item) => {
    const items = itemsByPurchase.get(item.direct_purchase_id) || [];
    items.push(item);
    itemsByPurchase.set(item.direct_purchase_id, items);
  });
  return data.map((purchase) =>
    mapDatabaseDirectPurchase(purchase, itemsByPurchase.get(purchase.id) || [])
  );
}

function mapDatabaseSupplier(row, index) {
  return normalizeSupplier({
    id: row.id,
    supplier_code: row.supplier_code,
    company_name: row.company_name,
    trade_name: row.trade_name,
    category: row.category,
    industry_type: row.industry_type,
    contact_person: row.contact_person,
    email: row.email,
    phone: row.phone,
    mobile: row.mobile,
    street_address: row.street_address,
    city: row.city,
    country: row.country,
    vat_registration_number: row.vat_registration_number,
    payment_terms: row.payment_terms,
    currency: row.currency,
    internal_notes: row.internal_notes,
    spend: row.spend,
    status: row.status,
    risk: row.risk_level,
    updated: row.updated_at ? new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(row.updated_at)) : "Recently updated"
  }, index);
}

async function persistMonthlySpend(entry) {
  const normalized = normalizeMonthlySpend(entry);
  if (dataMode === "local") {
    const updated = monthlySpendEntries.filter((item) =>
      item.supplierId !== normalized.supplierId || item.month !== normalized.month
    ).concat(normalized);
    try {
      localStorage.setItem(monthlySpendStorageKey, JSON.stringify(updated));
    } catch (error) {
      console.error("Could not save monthly spend.", error);
      throw error;
    }
    monthlySpendEntries = updated;
    return;
  }
  const { data, error } = await supabaseClient
    .from("supplier_monthly_spend")
    .upsert(toDatabaseMonthlySpend(normalized), { onConflict: "supplier_id,spend_month" })
    .select("supplier_id, spend_month, amount, currency")
    .single();
  if (error) throw error;
  const saved = mapDatabaseMonthlySpend(data);
  monthlySpendEntries = monthlySpendEntries.filter((item) =>
    item.supplierId !== saved.supplierId || item.month !== saved.month
  ).concat(saved);
}

async function persistDirectPurchase(purchase) {
  const normalized = normalizeDirectPurchase(purchase);
  const existingPurchase = directPurchases.find((item) => item.id === normalized.id);
  if (existingPurchase && pettyCashPaymentForDirectPurchase(existingPurchase)) {
    throw new Error("A direct purchase linked to petty cash cannot be edited.");
  }
  if (dataMode === "local") {
    const existing = existingPurchase;
    const saved = {
      ...normalized,
      createdAt: existing ? existing.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const updated = existing
      ? directPurchases.map((item) => item.id === saved.id ? saved : item)
      : [saved].concat(directPurchases);
    try {
      localStorage.setItem(directPurchaseStorageKey, JSON.stringify(updated));
    } catch (error) {
      console.error("Could not save direct purchases.", error);
      throw error;
    }
    directPurchases = updated;
    return saved;
  }

  const isExisting = directPurchases.some((item) => item.id === normalized.id);
  const { data, error } = await supabaseClient.rpc("save_direct_purchase", {
    p_purchase_id: isExisting ? normalized.id : null,
    p_supplier_id: normalized.supplierId,
    p_purchase_date: normalized.purchaseDate,
    p_currency: normalized.currency,
    p_invoice_number: normalized.invoiceNumber,
    p_reference: normalized.reference,
    p_notes: normalized.notes,
    p_items: normalized.items.map((item) => ({
      main_category: item.mainCategory,
      category: item.category,
      description: item.description,
      quantity: item.quantity,
      unit_price: item.unitPrice
    }))
  });
  if (error) throw error;
  const savedId = String(data);
  try {
    directPurchases = await loadCloudDirectPurchases();
  } catch (refreshError) {
    console.error("Direct purchase saved, but the shared list could not be refreshed.", refreshError);
    const savedRefreshError = new Error("The purchase was saved, but the list could not refresh. Refresh this page to see it.");
    savedRefreshError.directPurchaseSaved = true;
    throw savedRefreshError;
  }
  const saved = directPurchases.find((item) => item.id === savedId);
  if (!saved) {
    const savedRefreshError = new Error("The purchase was saved, but the list could not refresh. Refresh this page to see it.");
    savedRefreshError.directPurchaseSaved = true;
    throw savedRefreshError;
  }
  return saved;
}

async function deleteDirectPurchase(purchase) {
  if (!canManageSuppliers()) throw new Error("Only workspace managers can delete direct purchases.");
  if (pettyCashPaymentForDirectPurchase(purchase)) {
    throw new Error("A direct purchase linked to petty cash cannot be deleted.");
  }
  const linkedInvoice = invoices.some((invoice) => invoice.directPurchaseId === purchase.id);
  const message = linkedInvoice
    ? "Delete this direct purchase? Its linked invoice will remain in Invoices but will no longer be linked. This cannot be undone."
    : "Delete this direct purchase? This cannot be undone.";
  if (!window.confirm(message)) return false;

  const updatedPurchases = directPurchases.filter((item) => item.id !== purchase.id);
  const updatedInvoices = invoices.map((invoice) =>
    invoice.directPurchaseId === purchase.id ? { ...invoice, directPurchaseId: "" } : invoice
  );

  if (dataMode === "local") {
    const previousPurchases = localStorage.getItem(directPurchaseStorageKey);
    const previousInvoices = linkedInvoice ? localStorage.getItem(invoiceStorageKey) : null;
    try {
      localStorage.setItem(directPurchaseStorageKey, JSON.stringify(updatedPurchases));
      if (linkedInvoice) localStorage.setItem(invoiceStorageKey, JSON.stringify(updatedInvoices));
    } catch (error) {
      try {
        if (previousPurchases === null) localStorage.removeItem(directPurchaseStorageKey);
        else localStorage.setItem(directPurchaseStorageKey, previousPurchases);
        if (linkedInvoice) {
          if (previousInvoices === null) localStorage.removeItem(invoiceStorageKey);
          else localStorage.setItem(invoiceStorageKey, previousInvoices);
        }
      } catch (restoreError) {
        console.error("Could not restore local data after a failed direct purchase deletion.", restoreError);
      }
      throw error;
    }
  } else {
    const { error } = await supabaseClient.rpc("delete_direct_purchase", {
      p_purchase_id: purchase.id
    });
    if (error) throw error;
  }

  directPurchases = updatedPurchases;
  invoices = updatedInvoices;
  return true;
}

function loadLocalInvoices() {
  try {
    const saved = localStorage.getItem(invoiceStorageKey);
    if (saved === null) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error("Saved invoice data has an invalid format.");
    return parsed.map(normalizeInvoice);
  } catch (error) {
    console.error("Could not load saved invoices.", error);
    showToast("Saved invoices could not be loaded. Check this browser's saved data.");
    return [];
  }
}

function mapDatabaseInvoice(row) {
  return normalizeInvoice({
    id: row.id,
    supplier_id: row.supplier_id,
    purchase_order_id: row.purchase_order_id,
    direct_purchase_id: row.direct_purchase_id,
    invoice_number: row.invoice_number,
    invoice_date: row.invoice_date,
    due_date: row.due_date,
    currency: row.currency,
    subtotal: row.subtotal,
    vat_amount: row.vat_amount,
    status: row.status,
    reference: row.reference,
    notes: row.notes,
    created_at: row.created_at,
    updated_at: row.updated_at
  });
}

async function loadCloudInvoices() {
  const { data, error } = await supabaseClient
    .from("supplier_invoices")
    .select("*")
    .order("invoice_date", { ascending: false })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data.map(mapDatabaseInvoice);
}

function loadLocalPettyCashTransactions() {
  try {
    const saved = localStorage.getItem(pettyCashStorageKey);
    if (saved === null) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error("Saved petty cash transactions have an invalid format.");
    const transactions = parsed.map(normalizePettyCashTransaction);
    if (transactions.filter((transaction) =>
      transaction.type === "opening_balance" && transaction.status === "Active"
    ).length > 1) {
      throw new Error("The petty cash ledger has more than one active opening balance.");
    }
    return transactions;
  } catch (error) {
    console.error("Could not load petty cash transactions.", error);
    showToast("Petty cash transactions could not be loaded. Check this browser's saved data.");
    return [];
  }
}

function loadLocalPettyCashReconciliations() {
  try {
    const saved = localStorage.getItem(pettyCashReconciliationStorageKey);
    if (saved === null) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error("Saved cash reconciliations have an invalid format.");
    return parsed.map(normalizePettyCashReconciliation);
  } catch (error) {
    console.error("Could not load cash reconciliations.", error);
    showToast("Cash reconciliations could not be loaded. Check this browser's saved data.");
    return [];
  }
}

function loadLocalCompanySettings() {
  try {
    const saved = localStorage.getItem(companySettingsStorageKey);
    if (saved === null) {
      return {
        ...defaultCompanySettings,
        expenseCategoryMappings: existingExpenseCategoryMappings()
      };
    }
    const parsed = JSON.parse(saved);
    const normalized = normalizeCompanySettings(parsed);
    if (!Object.prototype.hasOwnProperty.call(parsed, "expenseCategoryMappings")
      && !Object.prototype.hasOwnProperty.call(parsed, "expense_category_mappings")) {
      normalized.expenseCategoryMappings = mergeExpenseCategoryMappings(
        normalized.expenseCategoryMappings,
        existingExpenseCategoryMappings()
      );
    }
    return normalized;
  } catch (error) {
    console.error("Could not load company settings.", error);
    showToast("Company settings could not be loaded. Check this browser's saved data.");
    return { ...defaultCompanySettings };
  }
}

async function loadCloudCompanySettings() {
  const { data, error } = await supabaseClient
    .from("company_settings")
    .select("*")
    .eq("id", true)
    .maybeSingle();
  if (error) throw error;
  return data ? normalizeCompanySettings(data) : { ...defaultCompanySettings };
}

async function refreshCloudCompanySettings() {
  try {
    companySettings = await loadCloudCompanySettings();
    applyCompanyBranding();
    renderCompanySettings();
  } catch (error) {
    console.error("Could not load company settings from the shared database.", error);
    companySettings = { ...defaultCompanySettings };
    applyCompanyBranding();
    renderCompanySettings();
    showToast("Company settings could not load. Ask an administrator to run the updated Supabase SQL, then refresh.");
  }
}

async function persistCompanySettings(value) {
  if (!canManageSuppliers()) throw new Error("Only workspace managers and admins can change company settings.");
  const normalized = normalizeCompanySettings(value);
  if (dataMode === "local") {
    try {
      localStorage.setItem(companySettingsStorageKey, JSON.stringify(normalized));
    } catch (error) {
      console.error("Could not save company settings in this browser.", error);
      throw error;
    }
    return normalized;
  }
  const { error } = await supabaseClient.rpc("save_company_settings", {
    p_company_name: normalized.companyName,
    p_contact_email: normalized.contactEmail,
    p_phone: normalized.phone,
    p_website: normalized.website,
    p_address: normalized.address,
    p_vat_trn: normalized.vatTrn,
    p_logo_data_url: normalized.logoDataUrl
  });
  if (error) throw error;
  return normalized;
}

async function persistExpenseCategoryMappings(value) {
  if (!canManageSuppliers()) throw new Error("Only workspace managers and admins can manage expense categories.");
  const expenseCategoryMappings = normalizeExpenseCategoryMappings(value);
  if (dataMode === "local") {
    const updated = { ...companySettings, expenseCategoryMappings };
    try {
      localStorage.setItem(companySettingsStorageKey, JSON.stringify(updated));
    } catch (error) {
      console.error("Could not save expense categories in this browser.", error);
      throw error;
    }
    return updated;
  }
  const { error } = await supabaseClient.rpc("save_expense_category_mappings", {
    p_mappings: expenseCategoryMappings
  });
  if (error) throw error;
  return { ...companySettings, expenseCategoryMappings };
}

function applyCompanyBranding() {
  const companyName = companySettings.companyName || defaultCompanySettings.companyName;
  const logo = companySettings.logoDataUrl;
  document.getElementById("sidebar-company-name").textContent = companyName;
  document.getElementById("sidebar-company-logo").hidden = !logo;
  document.getElementById("sidebar-company-logo").src = logo;
  document.getElementById("default-brand-mark").hidden = Boolean(logo);
  document.getElementById("company-workspace-name").textContent = companyName;
  document.getElementById("company-workspace-logo").hidden = !logo;
  document.getElementById("company-workspace-logo").src = logo;
  document.getElementById("company-workspace-dot").hidden = Boolean(logo);
  document.getElementById("company-workspace-switch").setAttribute("aria-label", "View workspace details for " + companyName);
  document.title = companyName + " — Supplier relationship management";
  document.getElementById("reports-print-company-name").textContent = companyName + " Procurement Reports";
  const printLogo = document.getElementById("reports-company-logo");
  printLogo.hidden = !logo;
  printLogo.src = logo;
  document.getElementById("reports-print-company-details").textContent = [
    companySettings.contactEmail,
    companySettings.phone,
    companySettings.website,
    companySettings.address,
    companySettings.vatTrn ? "VAT / TRN: " + companySettings.vatTrn : ""
  ].filter(Boolean).join(" · ");
}

function updateCompanyLogoPreview(logoDataUrl) {
  const preview = document.getElementById("company-settings-logo-preview");
  const placeholder = document.getElementById("company-settings-logo-placeholder");
  preview.hidden = !logoDataUrl;
  preview.src = logoDataUrl || "";
  placeholder.hidden = Boolean(logoDataUrl);
}

function renderCompanySettings() {
  const form = document.getElementById("company-settings-form");
  form.elements.companyName.value = companySettings.companyName;
  form.elements.contactEmail.value = companySettings.contactEmail;
  form.elements.phone.value = companySettings.phone;
  form.elements.website.value = companySettings.website;
  form.elements.address.value = companySettings.address;
  form.elements.vatTrn.value = companySettings.vatTrn;
  form.elements.logoFile.value = "";
  companyLogoDraftDataUrl = undefined;
  updateCompanyLogoPreview(companySettings.logoDataUrl);
  const canEdit = canManageSuppliers();
  form.querySelectorAll("input, textarea, button").forEach((control) => {
    control.disabled = !canEdit;
  });
  expenseCategoryMappingsDraft = companySettings.expenseCategoryMappings.map((mapping) => ({ ...mapping }));
  if (expenseCategoryEditDialog.open) expenseCategoryEditDialog.close();
  editingExpenseCategoryMappingIndex = null;
  document.getElementById("expense-main-category-input").value = "";
  document.getElementById("expense-line-item-input").value = "";
  document.getElementById("expense-main-category-input").disabled = !canEdit;
  document.getElementById("expense-line-item-input").disabled = !canEdit;
  document.getElementById("add-expense-category").disabled = !canEdit;
  document.getElementById("save-expense-categories").disabled = !canEdit;
  renderExpenseCategories();
  document.getElementById("company-settings-readonly").hidden = canEdit;
  const canRestore = canRestoreCloudWorkspace();
  document.getElementById("restore-workspace-backup").disabled = !canRestore;
  document.getElementById("restore-workspace-backup-note").textContent = dataMode !== "cloud"
    ? "Cloud restore is available after the app is connected to a shared Supabase workspace."
    : canRestore
      ? "Restoring replaces all shared records. Download a fresh backup before continuing."
      : "Only a workspace administrator can restore a shared cloud backup.";
}

function renderExpenseCategories() {
  const list = document.getElementById("expense-category-list");
  list.replaceChildren();
  document.getElementById("save-expense-categories").disabled =
    !canManageSuppliers() || expenseCategoryMappingsMatchSaved();
  const mainCategoryOptions = document.getElementById("expense-main-category-options");
  mainCategoryOptions.replaceChildren();
  Array.from(new Set(expenseCategoryMappingsDraft.map((mapping) => mapping.mainCategory)))
    .sort((left, right) => left.localeCompare(right))
    .forEach((mainCategory) => mainCategoryOptions.appendChild(new Option(mainCategory, mainCategory)));
  if (expenseCategoryMappingsDraft.length === 0) {
    const empty = document.createElement("tr");
    const cell = document.createElement("td");
    cell.className = "expense-category-empty";
    cell.colSpan = 3;
    cell.textContent = "No categories yet. Add a main category and an expense line item.";
    empty.appendChild(cell);
    list.appendChild(empty);
    return;
  }
  expenseCategoryMappingsDraft.forEach((mapping, index) => {
    const row = document.createElement("tr");
    const mainCategoryCell = document.createElement("td");
    mainCategoryCell.textContent = mapping.mainCategory;
    const lineItemCell = document.createElement("td");
    lineItemCell.textContent = mapping.expenseLineItem;
    const actionsCell = document.createElement("td");
    actionsCell.className = "expense-category-actions";
    const edit = document.createElement("button");
    edit.className = "secondary-button";
    edit.type = "button";
    edit.textContent = "Edit";
    edit.dataset.editExpenseCategoryMapping = String(index);
    edit.disabled = !canManageSuppliers();
    edit.setAttribute("aria-label", "Edit " + mapping.mainCategory + " / " + mapping.expenseLineItem);
    const remove = document.createElement("button");
    remove.className = "secondary-button danger-button";
    remove.type = "button";
    remove.textContent = "Remove";
    remove.dataset.removeExpenseCategoryMapping = String(index);
    remove.disabled = !canManageSuppliers();
    remove.setAttribute("aria-label", "Remove " + mapping.mainCategory + " / " + mapping.expenseLineItem);
    actionsCell.append(edit, remove);
    row.append(mainCategoryCell, lineItemCell, actionsCell);
    list.appendChild(row);
  });
}

function expenseCategoryMappingsMatchSaved() {
  return JSON.stringify(expenseCategoryMappingsDraft) === JSON.stringify(companySettings.expenseCategoryMappings);
}

function expenseCategoryLabel(mainCategory, expenseLineItem) {
  const main = String(mainCategory || "").trim();
  const lineItem = String(expenseLineItem || "").trim();
  if (!main) return lineItem || "—";
  return lineItem && main.toLocaleLowerCase() !== lineItem.toLocaleLowerCase()
    ? main + " / " + lineItem
    : main;
}

function populateExpenseLineItemSelect(mainSelect, lineSelect, selectedLineItem = "") {
  const mainCategory = mainSelect.value;
  const lineItems = companySettings.expenseCategoryMappings
    .filter((mapping) => mapping.mainCategory.toLocaleLowerCase() === mainCategory.toLocaleLowerCase())
    .map((mapping) => mapping.expenseLineItem);
  lineSelect.replaceChildren(new Option(
    lineItems.length ? "Select an expense line item" : "Select a main category first",
    ""
  ));
  lineItems.forEach((lineItem) => lineSelect.add(new Option(lineItem, lineItem)));
  const matchingLineItem = lineItems.find((lineItem) =>
    lineItem.toLocaleLowerCase() === selectedLineItem.toLocaleLowerCase()
  );
  if (selectedLineItem && !matchingLineItem) {
    lineSelect.add(new Option(selectedLineItem + " (existing)", selectedLineItem));
  }
  lineSelect.value = matchingLineItem || selectedLineItem || "";
  lineSelect.disabled = !mainCategory;
}

function populateExpenseCategorySelects(mainSelect, lineSelect, selectedMainCategory = "", selectedLineItem = "") {
  const mappings = companySettings.expenseCategoryMappings;
  const mainCategories = Array.from(new Set(mappings.map((mapping) => mapping.mainCategory)));
  mainSelect.replaceChildren(new Option(
    mainCategories.length ? "Select a main category" : "Add categories in Settings",
    ""
  ));
  mainCategories.forEach((mainCategory) => mainSelect.add(new Option(mainCategory, mainCategory)));
  const matchingMainCategory = mainCategories.find((mainCategory) =>
    mainCategory.toLocaleLowerCase() === selectedMainCategory.toLocaleLowerCase()
  );
  if (selectedMainCategory && !matchingMainCategory) {
    mainSelect.add(new Option(selectedMainCategory + " (existing)", selectedMainCategory));
  }
  mainSelect.value = matchingMainCategory || selectedMainCategory || "";
  populateExpenseLineItemSelect(mainSelect, lineSelect, selectedLineItem);
  mainSelect.onchange = () => populateExpenseLineItemSelect(mainSelect, lineSelect);
  mainSelect.disabled = false;
  lineSelect.required = true;
}

function resetExpenseCategoryMappingForm() {
  document.getElementById("expense-category-form").reset();
}

function beginEditingExpenseCategoryMapping(index) {
  const mapping = expenseCategoryMappingsDraft[index];
  if (!mapping || !canManageSuppliers()) return;
  editingExpenseCategoryMappingIndex = index;
  const form = document.getElementById("expense-category-edit-form");
  form.elements.mainCategory.value = mapping.mainCategory;
  form.elements.expenseLineItem.value = mapping.expenseLineItem;
  expenseCategoryEditDialog.showModal();
}

function discardExpenseCategoryMapping(index) {
  expenseCategoryMappingsDraft.splice(index, 1);
  if (editingExpenseCategoryMappingIndex === index) {
    expenseCategoryEditDialog.close();
  } else if (editingExpenseCategoryMappingIndex !== null && editingExpenseCategoryMappingIndex > index) {
    editingExpenseCategoryMappingIndex -= 1;
  }
  renderExpenseCategories();
}

function populateExpenseCategorySelect(mainSelect, lineSelect, selectedMainCategory, selectedLineItem) {
  populateExpenseCategorySelects(mainSelect, lineSelect, selectedMainCategory, selectedLineItem);
}

function readCompanyLogoFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      if (typeof reader.result !== "string") {
        reject(new Error("The selected logo could not be read."));
        return;
      }
      resolve(reader.result);
    });
    reader.addEventListener("error", () => reject(reader.error || new Error("The selected logo could not be read.")));
    reader.readAsDataURL(file);
  });
}

function mapDatabasePettyCashTransaction(row) {
  return normalizePettyCashTransaction({
    id: row.id,
    type: row.transaction_type,
    transaction_date: row.transaction_date,
    amount: row.amount,
    currency: row.currency,
    payment_method: row.payment_method,
    supplier_id: row.supplier_id,
    source_invoice_id: row.source_invoice_id,
    source_direct_purchase_id: row.source_direct_purchase_id,
    source_invoice_previous_status: row.source_invoice_previous_status,
    payee: row.payee,
    main_category: row.main_category,
    category: row.category,
    description: row.description,
    reference: row.reference,
    notes: row.notes,
    status: row.status,
    voided_at: row.voided_at,
    created_at: row.created_at
  });
}

function mapDatabasePettyCashReconciliation(row) {
  return normalizePettyCashReconciliation({
    id: row.id,
    reconciliation_date: row.reconciliation_date,
    expected_cash: row.expected_cash,
    counted_cash: row.counted_cash,
    variance: row.variance,
    currency: row.currency,
    denomination_counts: row.denomination_counts,
    notes: row.notes,
    created_at: row.created_at
  });
}

async function loadCloudPettyCashData() {
  const [transactionResult, reconciliationResult] = await Promise.all([
    supabaseClient.from("petty_cash_transactions").select("*")
      .order("transaction_date", { ascending: false }).order("created_at", { ascending: false }),
    supabaseClient.from("petty_cash_reconciliations").select("*")
      .order("reconciliation_date", { ascending: false }).order("created_at", { ascending: false })
  ]);
  if (transactionResult.error) throw transactionResult.error;
  if (reconciliationResult.error) throw reconciliationResult.error;
  return {
    transactions: transactionResult.data.map(mapDatabasePettyCashTransaction),
    reconciliations: reconciliationResult.data.map(mapDatabasePettyCashReconciliation)
  };
}

async function refreshCloudPettyCash() {
  try {
    const data = await loadCloudPettyCashData();
    pettyCashTransactions = data.transactions;
    pettyCashReconciliations = data.reconciliations;
    pettyCashDataReady = true;
  } catch (error) {
    pettyCashDataReady = false;
    pettyCashTransactions = [];
    pettyCashReconciliations = [];
    console.error("Could not load petty cash from the shared database.", error);
    showToast("Could not load Petty Cash. Check the updated Supabase SQL setup and refresh.");
  }
  renderPettyCash();
  renderReports();
  renderDashboard();
  renderManagement();
}

function pettyCashOpeningDate() {
  const opening = pettyCashOpeningBalance();
  return opening ? opening.transactionDate : "";
}

function validatePettyCashTransaction(transaction, editingTransactionId = "") {
  if (!canManageSuppliers()) throw new Error("Only workspace managers can record petty cash transactions.");
  if (!pettyCashDataReady) throw new Error("Petty Cash is unavailable until the shared database setup is updated.");
  const normalized = normalizePettyCashTransaction(transaction);
  if (normalized.transactionDate > localDateValue(new Date())) {
    throw new Error("A petty cash transaction date cannot be in the future.");
  }
  if (normalized.type === "opening_balance") {
    const opening = pettyCashOpeningBalance();
    if (opening && opening.id !== editingTransactionId) {
      throw new Error("An opening cash balance has already been set.");
    }
    if (normalized.supplierId || normalized.payee || normalized.mainCategory
      || normalized.category || normalized.description) {
      throw new Error("An opening cash balance cannot include expense details.");
    }
    return normalized;
  }
  const opening = pettyCashOpeningBalance();
  if (!opening) throw new Error("Set the opening cash balance before recording transactions.");
  if (normalized.transactionDate < opening.transactionDate) {
    throw new Error("Transactions must be dated on or after the opening cash balance.");
  }
  if (normalized.type === "cash_top_up"
    && (normalized.paymentMethod !== "Cash" || normalized.currency !== opening.currency
      || normalized.mainCategory || normalized.category)) {
    throw new Error("Cash top-ups must use the cash fund currency.");
  }
  if (normalized.type === "expense" && normalized.paymentMethod === "Cash"
    && normalized.currency !== opening.currency) {
    throw new Error("Cash expenses must use the cash fund currency.");
  }
  if (normalized.supplierId && !suppliers.some((supplier) => supplier.id === normalized.supplierId)) {
    throw new Error("Choose a valid supplier or leave the supplier field blank.");
  }
  return normalized;
}

async function persistPettyCashTransaction(transaction, editingTransactionId = "") {
  const existing = editingTransactionId
    ? pettyCashTransactions.find((item) => item.id === editingTransactionId)
    : null;
  if (editingTransactionId && (!existing || existing.status !== "Active"
    || existing.type !== transaction.type)) {
    throw new Error("This active petty cash transaction could not be found.");
  }
  if (existing) {
    const restriction = pettyCashTransactionEditRestriction(existing, transaction.transactionDate);
    if (restriction) throw new Error(restriction);
  }
  const normalized = validatePettyCashTransaction(transaction, editingTransactionId);
  if (dataMode === "local") {
    const saved = existing
      ? { ...existing, ...normalized, id: existing.id, createdAt: existing.createdAt, updatedAt: new Date().toISOString() }
      : { ...normalized, createdAt: new Date().toISOString() };
    const updated = existing
      ? pettyCashTransactions.map((item) => item.id === existing.id ? saved : item)
      : [saved].concat(pettyCashTransactions);
    try {
      localStorage.setItem(pettyCashStorageKey, JSON.stringify(updated));
    } catch (error) {
      console.error(existing ? "Could not update petty cash transaction." : "Could not save petty cash transaction.", error);
      throw error;
    }
    pettyCashTransactions = updated;
    return saved;
  }
  const { data, error } = existing
    ? await supabaseClient.rpc("update_petty_cash_transaction", {
      p_transaction_id: existing.id,
      p_date: normalized.transactionDate,
      p_amount: normalized.amount,
      p_currency: normalized.currency,
      p_payment_method: normalized.paymentMethod,
      p_supplier_id: normalized.supplierId || null,
      p_payee: normalized.payee,
      p_main_category: normalized.mainCategory,
      p_category: normalized.category,
      p_description: normalized.description,
      p_reference: normalized.reference,
      p_notes: normalized.notes
    })
    : await supabaseClient.rpc("save_petty_cash_transaction", {
      p_type: normalized.type,
      p_date: normalized.transactionDate,
      p_amount: normalized.amount,
      p_currency: normalized.currency,
      p_payment_method: normalized.paymentMethod,
      p_supplier_id: normalized.supplierId || null,
      p_payee: normalized.payee,
      p_main_category: normalized.mainCategory,
      p_category: normalized.category,
      p_description: normalized.description,
      p_reference: normalized.reference,
      p_notes: normalized.notes
    });
  if (error) throw error;
  const savedId = existing ? existing.id : String(data);
  try {
    const refreshed = await loadCloudPettyCashData();
    pettyCashTransactions = refreshed.transactions;
    pettyCashReconciliations = refreshed.reconciliations;
    pettyCashDataReady = true;
  } catch (refreshError) {
    console.error("Petty cash transaction saved, but the shared ledger could not refresh.", refreshError);
    const savedRefreshError = new Error("The transaction was saved, but the ledger could not refresh. Refresh this page to see it.");
    savedRefreshError.transactionSaved = true;
    throw savedRefreshError;
  }
  const saved = pettyCashTransactions.find((item) => item.id === savedId);
  if (!saved) {
    const savedRefreshError = new Error("The transaction was saved, but the ledger could not refresh. Refresh this page to see it.");
    savedRefreshError.transactionSaved = true;
    throw savedRefreshError;
  }
  return saved;
}

function canDeletePettyCashTransaction(transaction) {
  return Boolean(transaction && ["Active", "Voided"].includes(transaction.status)
    && !transaction.sourceInvoiceId && !transaction.sourceDirectPurchaseId);
}

async function deletePettyCashTransaction(transaction) {
  if (!canManageSuppliers()) throw new Error("Only workspace managers can delete petty cash transactions.");
  if (!canDeletePettyCashTransaction(transaction)) {
    throw new Error("This petty cash transaction cannot be deleted.");
  }
  if (!window.confirm("Delete this transaction? This cannot be undone.")) return false;
  if (dataMode === "local") {
    const updated = pettyCashTransactions.filter((item) => item.id !== transaction.id);
    try {
      localStorage.setItem(pettyCashStorageKey, JSON.stringify(updated));
    } catch (error) {
      console.error("Could not delete the local petty cash transaction.", error);
      throw error;
    }
    pettyCashTransactions = updated;
    return true;
  }

  const { error } = await supabaseClient.rpc("delete_petty_cash_transaction", {
    p_transaction_id: transaction.id
  });
  if (error) throw error;
  pettyCashTransactions = pettyCashTransactions.filter((item) => item.id !== transaction.id);
  try {
    const refreshed = await loadCloudPettyCashData();
    pettyCashTransactions = refreshed.transactions;
    pettyCashReconciliations = refreshed.reconciliations;
    pettyCashDataReady = true;
  } catch (refreshError) {
    console.error("Petty cash transaction deleted, but the ledger could not refresh.", refreshError);
  }
  return true;
}

function openUndoLinkedPettyCashPaymentDialog(transaction) {
  if (!canManageSuppliers() || !pettyCashDataReady) {
    showToast("Your account cannot undo linked petty cash payments right now.");
    return;
  }
  if (!transaction || transaction.status !== "Active"
    || (!transaction.sourceInvoiceId && !transaction.sourceDirectPurchaseId)) {
    showToast("Only active linked petty cash payments can be undone.");
    return;
  }

  const form = document.getElementById("undo-petty-cash-payment-form");
  const statusField = document.getElementById("undo-petty-cash-invoice-status-field");
  const statusSelect = form.elements.invoiceStatus;
  const needsInvoiceStatus = Boolean(
    transaction.sourceInvoiceId && !transaction.sourceInvoicePreviousStatus
  );
  form.reset();
  pendingPettyCashPaymentUndoId = transaction.id;
  form.elements.transactionId.value = transaction.id;
  statusField.hidden = !needsInvoiceStatus;
  statusSelect.required = needsInvoiceStatus;
  statusSelect.disabled = !needsInvoiceStatus;

  const invoice = transaction.sourceInvoiceId
    ? invoices.find((item) => item.id === transaction.sourceInvoiceId)
    : null;
  const statusMessage = needsInvoiceStatus
    ? "This older payment does not have the invoice's previous status saved. Choose the status to restore."
    : transaction.sourceInvoiceId
      ? "The invoice will return to " + transaction.sourceInvoicePreviousStatus + "."
      : "This payment is linked to a direct purchase and has no invoice status to restore.";
  document.getElementById("undo-petty-cash-payment-summary").textContent =
    statusMessage + " The cash entry will be marked Voided and retained in the ledger. You can then record the corrected payment.";
  if (transaction.sourceInvoiceId && !invoice) {
    showToast("The linked invoice could not be found. Refresh the workspace and try again.");
    return;
  }
  document.getElementById("undo-petty-cash-payment-dialog").showModal();
}

async function undoLinkedPettyCashPayment(transaction, requestedInvoiceStatus) {
  if (!canManageSuppliers()) throw new Error("Only workspace managers can undo linked petty cash payments.");
  if (!pettyCashDataReady) throw new Error("Petty Cash is unavailable until the shared database setup is updated.");
  const current = pettyCashTransactions.find((item) => item.id === transaction.id);
  if (!current || current.status !== "Active"
    || (!current.sourceInvoiceId && !current.sourceDirectPurchaseId)) {
    throw new Error("Only active linked petty cash payments can be undone.");
  }
  const invoice = current.sourceInvoiceId
    ? invoices.find((item) => item.id === current.sourceInvoiceId)
    : null;
  if (current.sourceInvoiceId && (!invoice || invoice.status !== "Paid")) {
    throw new Error("The linked invoice is missing or no longer marked paid. Review it before undoing this payment.");
  }
  const restoreStatus = current.sourceInvoicePreviousStatus || String(requestedInvoiceStatus || "");
  if (current.sourceInvoiceId
    && !["Received", "Under review", "Approved"].includes(restoreStatus)) {
    throw new Error("Choose the invoice status to restore before undoing this payment.");
  }
  if (!current.sourceInvoiceId && requestedInvoiceStatus) {
    throw new Error("An invoice status can only be restored for a payment linked to an invoice.");
  }

  if (dataMode === "local") {
    const voidedTransaction = normalizePettyCashTransaction({
      ...current,
      status: "Voided",
      voidedAt: new Date().toISOString()
    });
    const updatedTransactions = pettyCashTransactions.map((item) =>
      item.id === current.id ? voidedTransaction : item
    );
    const updatedInvoices = current.sourceInvoiceId
      ? invoices.map((item) => item.id === current.sourceInvoiceId
        ? { ...item, status: restoreStatus, updatedAt: new Date().toISOString() }
        : item)
      : invoices;
    const previousTransactions = localStorage.getItem(pettyCashStorageKey);
    const previousInvoices = current.sourceInvoiceId ? localStorage.getItem(invoiceStorageKey) : null;
    try {
      localStorage.setItem(pettyCashStorageKey, JSON.stringify(updatedTransactions));
      if (current.sourceInvoiceId) localStorage.setItem(invoiceStorageKey, JSON.stringify(updatedInvoices));
    } catch (error) {
      try {
        if (previousTransactions === null) localStorage.removeItem(pettyCashStorageKey);
        else localStorage.setItem(pettyCashStorageKey, previousTransactions);
        if (current.sourceInvoiceId) {
          if (previousInvoices === null) localStorage.removeItem(invoiceStorageKey);
          else localStorage.setItem(invoiceStorageKey, previousInvoices);
        }
      } catch (restoreError) {
        console.error("Could not restore local data after undoing a petty cash payment.", restoreError);
      }
      throw error;
    }
    pettyCashTransactions = updatedTransactions;
    invoices = updatedInvoices;
    return true;
  }

  const { error } = await supabaseClient.rpc("undo_petty_cash_source_payment", {
    p_transaction_id: current.id,
    p_invoice_status: current.sourceInvoicePreviousStatus || requestedInvoiceStatus || null
  });
  if (error) throw error;
  try {
    const [cashData, savedInvoices] = await Promise.all([
      loadCloudPettyCashData(),
      loadCloudInvoices()
    ]);
    pettyCashTransactions = cashData.transactions;
    pettyCashReconciliations = cashData.reconciliations;
    pettyCashDataReady = true;
    invoices = savedInvoices;
  } catch (refreshError) {
    console.error("Linked payment was undone, but related records could not refresh.", refreshError);
    const savedRefreshError = new Error("The payment was undone, but the ledger could not refresh. Refresh this page to see the update.");
    savedRefreshError.undoSaved = true;
    throw savedRefreshError;
  }
  return true;
}

async function savePettyCashReconciliation(reconciliation) {
  if (!canManageSuppliers()) throw new Error("Only workspace managers can reconcile petty cash.");
  if (!pettyCashDataReady) throw new Error("Petty Cash is unavailable until the shared database setup is updated.");
  const opening = pettyCashOpeningBalance();
  const reconciliationDate = String(reconciliation.reconciliationDate || "");
  const countedCash = Number(reconciliation.countedCash);
  const denominationCounts = reconciliation.denominationCounts || [];
  const notes = String(reconciliation.notes || "").trim();
  if (!opening) throw new Error("Set the opening cash balance before reconciling.");
  if (!isValidDateOnly(reconciliationDate) || reconciliationDate > localDateValue(new Date())
    || reconciliationDate < opening.transactionDate
    || !/^\d+(\.\d{1,2})?$/.test(String(reconciliation.countedCash))
    || !Number.isFinite(countedCash) || countedCash < 0 || countedCash > 999999999999.99
    || notes.length > 1000) {
    throw new Error("Check the count date, physical cash amount, and notes.");
  }
  const expectedCash = calculateExpectedPettyCash(reconciliationDate);
  const normalized = normalizePettyCashReconciliation({
    reconciliationDate,
    expectedCash,
    countedCash,
    variance: roundMoney(countedCash - expectedCash),
    currency: opening.currency,
    denominationCounts,
    notes
  });
  if (dataMode === "local") {
    const saved = { ...normalized, createdAt: new Date().toISOString() };
    const updated = [saved].concat(pettyCashReconciliations);
    try {
      localStorage.setItem(pettyCashReconciliationStorageKey, JSON.stringify(updated));
    } catch (error) {
      console.error("Could not save cash reconciliation.", error);
      throw error;
    }
    pettyCashReconciliations = updated;
    return saved;
  }
  const { error } = await supabaseClient.rpc("create_petty_cash_reconciliation", {
    p_date: normalized.reconciliationDate,
    p_counted_cash: normalized.countedCash,
    p_notes: normalized.notes,
    p_denomination_counts: normalized.denominationCounts
  });
  if (error) throw error;
  const refreshed = await loadCloudPettyCashData();
  pettyCashTransactions = refreshed.transactions;
  pettyCashReconciliations = refreshed.reconciliations;
  pettyCashDataReady = true;
  return true;
}

function resolvePettyCashPaymentSource(sourceType, sourceId) {
  let invoice = null;
  let purchase = null;
  if (sourceType === "invoice") {
    invoice = invoices.find((item) => item.id === sourceId);
    if (!invoice) throw new Error("Supplier invoice not found.");
    purchase = invoice.directPurchaseId
      ? directPurchases.find((item) => item.id === invoice.directPurchaseId)
      : null;
    if (invoice.directPurchaseId && !purchase) {
      throw new Error("The invoice's linked direct purchase could not be found.");
    }
  } else if (sourceType === "direct_purchase") {
    purchase = directPurchases.find((item) => item.id === sourceId);
    if (!purchase) throw new Error("Direct purchase not found.");
    invoice = invoices.find((item) => item.directPurchaseId === purchase.id) || null;
  } else {
    throw new Error("Choose an invoice or direct purchase to pay.");
  }

  const existingPayment = (invoice && pettyCashPaymentForInvoice(invoice))
    || (purchase && pettyCashPaymentForDirectPurchase(purchase))
    || null;
  const currency = invoice ? invoice.currency : purchase.currency;
  const amount = invoice ? invoice.totalAmount : purchase.totalAmount;
  if (existingPayment
    && (existingPayment.amount !== amount || existingPayment.currency !== currency)) {
    throw new Error("The linked petty cash payment amount or currency does not match this record.");
  }
  const sourceDates = [
    invoice ? invoice.invoiceDate : "",
    purchase ? purchase.purchaseDate : ""
  ].filter(Boolean).sort();
  const supplierId = invoice ? invoice.supplierId : purchase.supplierId;
  return {
    sourceType,
    sourceId,
    invoice,
    purchase,
    existingPayment,
    amount,
    currency,
    supplierId,
    sourceDate: sourceDates[sourceDates.length - 1],
    mainCategory: purchase ? purchase.mainCategory : "Invoice",
    category: purchase ? purchase.category : "Invoice",
    description: invoice ? "Invoice " + invoice.invoiceNumber : purchase.description,
    reference: invoice ? invoice.invoiceNumber : purchase.invoiceNumber || purchase.reference
  };
}

function pettyCashPaymentSourceIssue(source) {
  if (!canManageSuppliers()) return "Your account cannot record petty cash payments.";
  if (!pettyCashDataReady) return "Petty Cash is unavailable until the shared database setup is updated.";
  const opening = pettyCashOpeningBalance();
  if (!opening) return "Set the opening cash balance before recording a petty cash payment.";
  if (source.invoice && ["Voided", "Disputed"].includes(source.invoice.status)) {
    return "Voided or disputed invoices cannot be paid from petty cash.";
  }
  if (source.currency !== opening.currency) {
    return "The source currency must match the petty cash fund currency (" + opening.currency + ").";
  }
  if (source.existingPayment) {
    if (source.invoice && source.invoice.status === "Paid"
      && source.existingPayment.sourceInvoiceId !== source.invoice.id) {
      return "This invoice is already marked paid and has no linked petty cash payment.";
    }
    if (source.existingPayment.sourceInvoiceId
      && source.invoice && source.existingPayment.sourceInvoiceId !== source.invoice.id) {
      return "This petty cash payment is already linked to another invoice.";
    }
    if (source.existingPayment.sourceDirectPurchaseId
      && source.purchase && source.existingPayment.sourceDirectPurchaseId !== source.purchase.id) {
      return "This petty cash payment is already linked to another purchase.";
    }
  } else if (source.invoice && !invoiceCanBePaidFromPettyCash(source.invoice)) {
    return source.invoice.status === "Paid"
      ? "This invoice is already marked paid."
      : "Only received, under-review, or approved invoices can be paid from petty cash.";
  }
  const minimumDate = source.existingPayment && source.purchase
    ? source.purchase.purchaseDate
    : source.sourceDate;
  if (!isValidDateOnly(minimumDate) || minimumDate > localDateValue(new Date())) {
    return "The source record must have a valid date that is not in the future.";
  }
  if (minimumDate < opening.transactionDate
    || (source.existingPayment && source.existingPayment.transactionDate < minimumDate)) {
    return "The source date cannot be before the opening cash balance.";
  }
  return "";
}

function pettyCashSourcePaymentActionState(sourceType, sourceId) {
  try {
    const source = resolvePettyCashPaymentSource(sourceType, sourceId);
    return { source, issue: pettyCashPaymentSourceIssue(source) };
  } catch (error) {
    return { source: null, issue: error.message || "Could not prepare this petty cash payment." };
  }
}

function openPettyCashSourcePaymentDialog(sourceType, sourceId) {
  let source;
  try {
    source = resolvePettyCashPaymentSource(sourceType, sourceId);
  } catch (error) {
    showToast(error.message || "Could not prepare this petty cash payment.");
    return;
  }
  const issue = pettyCashPaymentSourceIssue(source);
  if (issue) {
    showToast(issue);
    return;
  }
  const form = document.getElementById("petty-cash-source-payment-form");
  form.reset();
  form.elements.sourceType.value = source.sourceType;
  form.elements.sourceId.value = source.sourceId;
  const useExistingPayment = Boolean(source.existingPayment);
  document.getElementById("petty-cash-source-payment-title").textContent =
    useExistingPayment ? "Link existing petty cash payment" : "Record petty cash payment";
  document.getElementById("petty-cash-source-payment-summary").textContent = useExistingPayment
    ? "This record already has a matching petty cash transaction. Linking it will not create another payment."
    : source.invoice
      ? "This records the full invoice amount as a cash expense and marks the invoice paid. Partial payments are not supported."
      : "This records the full purchase amount as a cash expense linked to this direct purchase.";
  document.getElementById("petty-cash-source-payment-amount").textContent =
    formatOrderMoney(source.amount, source.currency);
  const dateField = document.getElementById("petty-cash-source-payment-date-field");
  const dateInput = form.elements.paymentDate;
  dateField.hidden = useExistingPayment;
  dateInput.value = useExistingPayment
    ? source.existingPayment.transactionDate
    : localDateValue(new Date());
  dateInput.min = useExistingPayment
    ? source.existingPayment.transactionDate
    : source.sourceDate;
  dateInput.max = localDateValue(new Date());
  dateInput.required = !useExistingPayment;
  document.getElementById("save-petty-cash-source-payment").textContent =
    useExistingPayment ? "Link existing payment" : "Record payment";
  document.getElementById("petty-cash-source-payment-dialog").showModal();
}

async function recordPettyCashSourcePayment(sourceType, sourceId, paymentDate) {
  if (!canManageSuppliers()) throw new Error("Only workspace managers can record petty cash payments.");
  if (!pettyCashDataReady) throw new Error("Petty Cash is unavailable until the shared database setup is updated.");
  const source = resolvePettyCashPaymentSource(sourceType, sourceId);
  const issue = pettyCashPaymentSourceIssue(source);
  if (issue) throw new Error(issue);
  const transactionDate = source.existingPayment
    ? source.existingPayment.transactionDate
    : String(paymentDate || "");
  const opening = pettyCashOpeningBalance();
  const minimumDate = source.existingPayment && source.purchase
    ? source.purchase.purchaseDate
    : source.sourceDate;
  if (!isValidDateOnly(transactionDate) || transactionDate > localDateValue(new Date())
    || transactionDate < minimumDate || transactionDate < opening.transactionDate) {
    throw new Error("Choose a valid payment date on or after the source and opening cash dates.");
  }

  if (dataMode === "local") {
    const transaction = source.existingPayment
      ? normalizePettyCashTransaction({
        ...source.existingPayment,
        sourceInvoiceId: source.invoice ? source.invoice.id : source.existingPayment.sourceInvoiceId,
        sourceInvoicePreviousStatus: source.invoice && !source.existingPayment.sourceInvoiceId
          ? source.invoice.status
          : source.existingPayment.sourceInvoicePreviousStatus,
        sourceDirectPurchaseId: source.purchase ? source.purchase.id : source.existingPayment.sourceDirectPurchaseId
      })
      : normalizePettyCashTransaction({
        id: makeLocalId(),
        type: "expense",
        transactionDate,
        amount: source.amount,
        currency: source.currency,
        paymentMethod: "Cash",
        supplierId: source.supplierId,
        sourceInvoiceId: source.invoice ? source.invoice.id : "",
        sourceDirectPurchaseId: source.purchase ? source.purchase.id : "",
        sourceInvoicePreviousStatus: source.invoice ? source.invoice.status : "",
        payee: (suppliers.find((item) => item.id === source.supplierId) || {}).name || "",
        mainCategory: source.mainCategory,
        category: source.category,
        description: source.description,
        reference: source.reference,
        notes: "Recorded from " + source.sourceType,
        status: "Active",
        createdAt: new Date().toISOString()
      });
    const updatedTransactions = source.existingPayment
      ? pettyCashTransactions.map((item) => item.id === transaction.id ? transaction : item)
      : [transaction].concat(pettyCashTransactions);
    const updatedInvoices = source.invoice
      ? invoices.map((item) => item.id === source.invoice.id ? { ...item, status: "Paid" } : item)
      : invoices;
    const previousTransactions = localStorage.getItem(pettyCashStorageKey);
    const previousInvoices = source.invoice ? localStorage.getItem(invoiceStorageKey) : null;
    try {
      localStorage.setItem(pettyCashStorageKey, JSON.stringify(updatedTransactions));
      if (source.invoice) localStorage.setItem(invoiceStorageKey, JSON.stringify(updatedInvoices));
    } catch (error) {
      try {
        if (previousTransactions === null) localStorage.removeItem(pettyCashStorageKey);
        else localStorage.setItem(pettyCashStorageKey, previousTransactions);
        if (source.invoice) {
          if (previousInvoices === null) localStorage.removeItem(invoiceStorageKey);
          else localStorage.setItem(invoiceStorageKey, previousInvoices);
        }
      } catch (restoreError) {
        console.error("Could not restore local data after a failed petty cash payment.", restoreError);
      }
      throw error;
    }
    pettyCashTransactions = updatedTransactions;
    invoices = updatedInvoices;
    return transaction;
  }

  const { data, error } = await supabaseClient.rpc("record_petty_cash_source_payment", {
    p_source_type: source.sourceType,
    p_source_id: source.sourceId,
    p_payment_date: transactionDate
  });
  if (error) throw error;
  try {
    const [cashData, savedInvoices] = await Promise.all([
      loadCloudPettyCashData(),
      loadCloudInvoices()
    ]);
    pettyCashTransactions = cashData.transactions;
    pettyCashReconciliations = cashData.reconciliations;
    pettyCashDataReady = true;
    invoices = savedInvoices;
  } catch (refreshError) {
    console.error("Petty cash payment saved, but related records could not refresh.", refreshError);
    const savedRefreshError = new Error("The payment was saved, but related records could not refresh. Refresh this page to see it.");
    savedRefreshError.paymentSaved = true;
    throw savedRefreshError;
  }
  const saved = pettyCashTransactions.find((item) => item.id === String(data));
  if (!saved) {
    const savedRefreshError = new Error("The payment was saved, but related records could not refresh. Refresh this page to see it.");
    savedRefreshError.paymentSaved = true;
    throw savedRefreshError;
  }
  return saved;
}

async function refreshCloudInvoices() {
  try {
    invoices = await loadCloudInvoices();
    renderInvoices();
  } catch (error) {
    console.error("Could not load invoices from the shared database.", error);
    showToast("Could not load invoices. Check the updated Supabase SQL setup and refresh.");
  }
}

async function persistInvoice(invoice) {
  const normalized = normalizeInvoice(invoice);
  const existingInvoice = invoices.find((item) => item.id === normalized.id);
  const existingLinkedPurchase = existingInvoice && existingInvoice.directPurchaseId
    ? directPurchases.find((item) => item.id === existingInvoice.directPurchaseId)
    : null;
  if (existingInvoice && (pettyCashPaymentForInvoice(existingInvoice)
    || pettyCashPaymentForDirectPurchase(existingLinkedPurchase))) {
    throw new Error("An invoice paid from petty cash cannot be edited.");
  }
  const duplicate = invoices.some((item) =>
    item.id !== normalized.id
    && item.supplierId === normalized.supplierId
    && item.invoiceNumber.toLocaleLowerCase() === normalized.invoiceNumber.toLocaleLowerCase()
  );
  if (duplicate) throw new Error("This supplier already has an invoice with that number.");
  const duplicatePurchaseLink = normalized.directPurchaseId && invoices.some((item) =>
    item.id !== normalized.id && item.directPurchaseId === normalized.directPurchaseId
  );
  if (duplicatePurchaseLink) throw new Error("This direct purchase already has a linked invoice.");

  if (dataMode === "local") {
    const existing = existingInvoice;
    const saved = {
      ...normalized,
      createdAt: existing ? existing.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const updated = existing
      ? invoices.map((item) => item.id === saved.id ? saved : item)
      : [saved].concat(invoices);
    try {
      localStorage.setItem(invoiceStorageKey, JSON.stringify(updated));
    } catch (error) {
      console.error("Could not save invoices.", error);
      throw error;
    }
    invoices = updated;
    return saved;
  }

  const { data, error } = await supabaseClient.rpc("save_supplier_invoice", {
    p_invoice_id: invoices.some((item) => item.id === normalized.id) ? normalized.id : null,
    p_supplier_id: normalized.supplierId,
    p_purchase_order_id: normalized.purchaseOrderId || null,
    p_direct_purchase_id: normalized.directPurchaseId || null,
    p_invoice_number: normalized.invoiceNumber,
    p_invoice_date: normalized.invoiceDate,
    p_due_date: normalized.dueDate || null,
    p_currency: normalized.currency,
    p_subtotal: normalized.subtotal,
    p_vat_amount: normalized.vatAmount,
    p_status: normalized.status,
    p_reference: normalized.reference,
    p_notes: normalized.notes
  });
  if (error) throw error;
  const savedId = String(data);
  try {
    invoices = await loadCloudInvoices();
  } catch (refreshError) {
    console.error("Invoice saved, but the shared list could not be refreshed.", refreshError);
    const savedRefreshError = new Error("The invoice was saved, but the list could not refresh. Refresh this page to see it.");
    savedRefreshError.invoiceSaved = true;
    throw savedRefreshError;
  }
  const saved = invoices.find((item) => item.id === savedId);
  if (!saved) {
    const savedRefreshError = new Error("The invoice was saved, but the list could not refresh. Refresh this page to see it.");
    savedRefreshError.invoiceSaved = true;
    throw savedRefreshError;
  }
  return saved;
}

function loadLocalPurchaseOrders() {
  try {
    const saved = localStorage.getItem(purchaseOrderStorageKey);
    if (saved === null) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error("Saved purchase order data has an invalid format.");
    return parsed.map(normalizePurchaseOrder);
  } catch (error) {
    console.error("Could not load saved purchase orders.", error);
    showToast("Saved purchase orders could not be loaded. Check this browser's saved data.");
    return [];
  }
}

function loadLocalContracts() {
  try {
    const saved = localStorage.getItem(contractStorageKey);
    if (saved === null) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error("Saved contract data has an invalid format.");
    return parsed.map(normalizeContract);
  } catch (error) {
    console.error("Could not load saved contracts.", error);
    showToast("Saved contracts could not be loaded. Check this browser's saved data.");
    return [];
  }
}

function mapDatabaseContract(row) {
  return normalizeContract({
    id: row.id,
    supplier_id: row.supplier_id,
    contract_reference: row.contract_reference,
    start_date: row.start_date,
    end_date: row.end_date,
    contract_value: row.contract_value,
    currency: row.currency,
    status: row.status,
    notes: row.notes,
    created_at: row.created_at,
    updated_at: row.updated_at
  });
}

async function loadCloudContracts() {
  const { data, error } = await supabaseClient
    .from("supplier_contracts")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data.map(mapDatabaseContract);
}

async function refreshCloudContracts() {
  try {
    contracts = await loadCloudContracts();
    contractsDataReady = true;
  } catch (error) {
    console.error("Could not load contracts from the shared database.", error);
    contracts = [];
    contractsDataReady = false;
    showToast("Could not load contracts. Run the updated Supabase SQL setup and refresh.");
  }
  renderContracts();
}

async function persistContract(contract) {
  const normalized = normalizeContract(contract);
  if (dataMode === "local") {
    const existing = contracts.find((item) => item.id === normalized.id);
    const saved = normalizeContract({
      ...normalized,
      createdAt: existing ? existing.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    const updated = existing
      ? contracts.map((item) => item.id === saved.id ? saved : item)
      : [saved].concat(contracts);
    try {
      localStorage.setItem(contractStorageKey, JSON.stringify(updated));
    } catch (error) {
      console.error("Could not save contracts.", error);
      throw error;
    }
    contracts = updated;
    return saved;
  }

  const existing = contracts.find((item) => item.id === normalized.id);
  const record = {
    supplier_id: normalized.supplierId,
    contract_reference: normalized.contractReference,
    start_date: normalized.startDate,
    end_date: normalized.endDate || null,
    contract_value: normalized.contractValue,
    currency: normalized.currency,
    status: normalized.status,
    notes: normalized.notes
  };
  if (existing) record.id = existing.id;
  const { data, error } = await supabaseClient
    .from("supplier_contracts")
    .upsert(record)
    .select("*")
    .single();
  if (error) throw error;
  const saved = mapDatabaseContract(data);
  contracts = existing
    ? contracts.map((item) => item.id === saved.id ? saved : item)
    : [saved].concat(contracts);
  contractsDataReady = true;
  return saved;
}

async function deleteContract(contract) {
  if (!canManageSuppliers()) throw new Error("Only workspace managers can delete contracts.");
  if (!window.confirm("Delete this contract record? This cannot be undone.")) return false;

  const updated = contracts.filter((item) => item.id !== contract.id);
  if (dataMode === "local") {
    try {
      localStorage.setItem(contractStorageKey, JSON.stringify(updated));
    } catch (error) {
      console.error("Could not delete the local contract.", error);
      throw error;
    }
  } else {
    const { error } = await supabaseClient
      .from("supplier_contracts")
      .delete()
      .eq("id", contract.id);
    if (error) throw error;
  }
  contracts = updated;
  return true;
}

function mapDatabasePurchaseOrder(row, items) {
  return normalizePurchaseOrder({
    id: row.id,
    po_number: row.po_number,
    supplier_id: row.supplier_id,
    order_date: row.order_date,
    expected_delivery_date: row.expected_delivery_date,
    currency: row.currency,
    status: row.status,
    notes: row.notes,
    total_amount: row.total_amount,
    created_at: row.created_at,
    items
  });
}

async function loadCloudPurchaseOrders() {
  const { data, error } = await supabaseClient
    .from("purchase_orders")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  if (data.length === 0) return [];
  const { data: itemRows, error: itemError } = await supabaseClient
    .from("purchase_order_items")
    .select("*")
    .in("purchase_order_id", data.map((order) => order.id))
    .order("line_number", { ascending: true });
  if (itemError) throw itemError;
  const itemsByOrder = new Map();
  itemRows.forEach((item) => {
    const items = itemsByOrder.get(item.purchase_order_id) || [];
    items.push(item);
    itemsByOrder.set(item.purchase_order_id, items);
  });
  return data.map((order) => mapDatabasePurchaseOrder(order, itemsByOrder.get(order.id) || []));
}

async function refreshCloudPurchaseOrders() {
  try {
    purchaseOrders = await loadCloudPurchaseOrders();
    renderPurchaseOrders();
    renderInvoices();
  } catch (error) {
    console.error("Could not load purchase orders from the shared database.", error);
    showToast("Could not load purchase orders. Check the updated Supabase SQL setup and refresh.");
  }
}

async function persistPurchaseOrder(order) {
  if (dataMode === "local") {
    const existing = purchaseOrders.find((item) => item.id === order.id);
    const saved = normalizePurchaseOrder({
      ...order,
      id: order.id || makeLocalId(),
      poNumber: order.poNumber || nextLocalPurchaseOrderNumber(order.orderDate),
      createdAt: existing ? existing.createdAt : new Date().toISOString()
    });
    const updated = existing
      ? purchaseOrders.map((item) => item.id === saved.id ? saved : item)
      : [saved].concat(purchaseOrders);
    try {
      localStorage.setItem(purchaseOrderStorageKey, JSON.stringify(updated));
    } catch (error) {
      console.error("Could not save purchase orders.", error);
      throw error;
    }
    purchaseOrders = updated;
    return saved;
  }

  const { data, error } = await supabaseClient.rpc("save_purchase_order", {
    p_order_id: order.id || null,
    p_supplier_id: order.supplierId,
    p_order_date: order.orderDate,
    p_expected_delivery_date: order.expectedDeliveryDate || null,
    p_currency: order.currency,
    p_status: order.status,
    p_notes: order.notes,
    p_items: order.items.map((item) => ({
      main_category: item.mainCategory,
      category: item.category,
      description: item.description,
      quantity: item.quantity,
      unit_price: item.unitPrice
    }))
  });
  if (error) throw error;
  const savedId = String(data);
  try {
    purchaseOrders = await loadCloudPurchaseOrders();
  } catch (refreshError) {
    console.error("Purchase order saved, but the shared list could not be refreshed.", refreshError);
    const savedRefreshError = new Error("The order was saved, but the list could not refresh. Refresh this page to see it.");
    savedRefreshError.purchaseOrderSaved = true;
    throw savedRefreshError;
  }
  const saved = purchaseOrders.find((item) => item.id === savedId);
  if (!saved) {
    const savedRefreshError = new Error("The order was saved, but the list could not refresh. Refresh this page to see it.");
    savedRefreshError.purchaseOrderSaved = true;
    throw savedRefreshError;
  }
  return saved;
}

function toDatabaseSupplier(supplier) {
  return {
    supplier_code: supplier.supplierCode,
    company_name: supplier.name,
    trade_name: supplier.tradeName,
    category: supplier.category,
    industry_type: supplier.industryType,
    contact_person: supplier.contactPerson,
    email: supplier.email,
    phone: supplier.phone,
    mobile: supplier.mobile,
    street_address: supplier.streetAddress,
    city: supplier.city,
    country: supplier.country,
    vat_registration_number: supplier.vatRegistrationNumber,
    payment_terms: supplier.paymentTerms,
    currency: supplier.currency,
    internal_notes: supplier.internalNotes,
    status: supplier.status,
    spend: supplier.spend,
    risk_level: supplier.risk,
    updated_at: new Date().toISOString()
  };
}

function supplierTotal() {
  return suppliers.length;
}

function nextSupplierCode() {
  let number = suppliers.length + 1;
  let code = "SUP-" + String(number).padStart(4, "0");
  const existingCodes = new Set(suppliers.map((supplier) => supplier.supplierCode.toLowerCase()));
  while (existingCodes.has(code.toLowerCase())) {
    number += 1;
    code = "SUP-" + String(number).padStart(4, "0");
  }
  return code;
}

const supplierCategories = [
  "Manufacturer", "Trading Company", "Distributor", "Service Provider",
  "Technology", "Logistics", "Raw materials", "Operations",
  "Professional services", "Facilities", "Other"
];

function setCategoryOptions(selectedCategory) {
  const select = document.getElementById("supplier-category-input");
  select.replaceChildren();
  const categories = supplierCategories.slice();
  if (selectedCategory && !categories.includes(selectedCategory)) categories.push(selectedCategory);
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    select.appendChild(option);
  });
  select.value = selectedCategory || "Manufacturer";
  updateIndustryTypeField();
}

function updateIndustryTypeField() {
  const isOther = document.getElementById("supplier-category-input").value === "Other";
  const industryType = document.getElementById("supplier-industry-type-input");
  document.getElementById("other-category-field").hidden = !isOther;
  industryType.required = isOther;
}

function canManageSuppliers() {
  return dataMode === "local" || currentRole === "admin" || currentRole === "manager";
}

function canRestoreCloudWorkspace() {
  return Boolean(supabaseClient) && dataMode === "cloud" && currentRole === "admin";
}

function setSelectedSupplier(id) {
  selectedSupplierId = id;
  renderManagement();
}

function renderDashboard() {
  const query = searchInput.value.trim().toLowerCase();
  const status = statusFilter.value;
  const matches = suppliers.filter((supplier) => {
    const values = [supplier.name, supplier.category, supplier.industryType, supplier.status, supplier.risk, supplier.email, supplier.supplierCode];
    const matchesQuery = values.some((value) => value.toLowerCase().includes(query));
    return matchesQuery && (status === "all" || supplier.status === status);
  });
  rows.replaceChildren();
  if (matches.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = '<td colspan="7"><div class="empty-state">No suppliers match your search. Try a different name or filter.</div></td>';
    rows.appendChild(row);
  } else {
    matches.forEach((supplier) => {
      const row = document.createElement("tr");
      row.innerHTML = '<td><div class="supplier-cell"><span class="supplier-logo" aria-hidden="true"></span><span class="supplier-name"><strong></strong><span></span></span></div></td><td></td><td></td><td><span class="status"></span></td><td><span class="risk"><span class="risk-dot"></span><span></span></span></td><td></td><td><button class="row-menu" type="button" aria-label="More supplier actions">···</button></td>';
      row.querySelector(".supplier-logo").textContent = supplier.code;
      row.querySelector(".supplier-name strong").textContent = supplier.name;
      row.querySelector(".supplier-name span").textContent = supplier.email || "Supplier";
      row.children[1].textContent = supplierCategoryName(supplier);
      row.children[2].textContent = supplierAnnualSpend(supplier);
      const badge = row.querySelector(".status");
      badge.textContent = supplier.status;
      badge.classList.add(supplier.status === "In review" ? "review" : supplier.status.toLowerCase());
      row.querySelector(".risk").classList.add(supplier.risk.toLowerCase());
      row.querySelector(".risk span:last-child").textContent = supplier.risk;
      row.children[5].textContent = supplier.updated;
      rows.appendChild(row);
    });
  }
  resultCount.textContent = "Showing " + matches.length + " of " + supplierTotal() + " suppliers";
  document.getElementById("supplier-total").textContent = supplierTotal();
  document.getElementById("sidebar-supplier-count").textContent = supplierTotal();
  document.getElementById("sidebar-risk-count").textContent = String(
    suppliers.filter((supplier) => supplier.risk === "Medium" || supplier.risk === "High").length
  );

  const activeCount = suppliers.filter((supplier) => supplier.status === "Active").length;
  const inReviewCount = suppliers.filter((supplier) => supplier.status === "In review").length;
  const pendingCount = suppliers.filter((supplier) => supplier.status === "Pending").length;
  document.getElementById("active-supplier-count").textContent = String(activeCount);
  document.getElementById("active-supplier-percent").textContent = suppliers.length
    ? Math.round((activeCount / suppliers.length) * 100) + "%"
    : "0%";
  document.getElementById("attention-supplier-count").textContent = String(inReviewCount + pendingCount);

  const annualMonths = new Set(monthRange(12));
  const annualEntries = allSpendEntries().filter((entry) => annualMonths.has(entry.month));
  const annualSpendTotal = document.getElementById("annual-spend-total");
  const annualSpendNote = document.getElementById("annual-spend-note");
  annualSpendTotal.textContent = formatSpendTotals(annualEntries, "AED");
  annualSpendNote.textContent = annualEntries.length === 0
    ? "No spend recorded yet"
    : new Set(annualEntries.map((entry) => entry.currency)).size > 1
      ? "Currencies are kept separate"
      : "Recorded in the last 12 months";
  renderSpendDashboard();
}

function renderManagement() {
  const query = managementSearch.value.trim().toLowerCase();
  const matches = suppliers.filter((supplier) => [
    supplier.supplierCode, supplier.name, supplier.category, supplier.industryType, supplier.contactPerson,
    supplier.email, supplier.phone, supplier.city, supplier.status
  ].some((value) => value.toLowerCase().includes(query)));
  managementRows.replaceChildren();
  if (matches.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = '<td colspan="10"><div class="empty-state">No suppliers match your search.</div></td>';
    managementRows.appendChild(row);
  } else {
    matches.forEach((supplier) => {
      const row = document.createElement("tr");
      row.dataset.id = supplier.id;
      if (supplier.id === selectedSupplierId) row.classList.add("selected");
      const selectCell = document.createElement("td");
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "selected-supplier";
      radio.value = supplier.id;
      radio.checked = supplier.id === selectedSupplierId;
      radio.setAttribute("aria-label", "Select " + supplier.name);
      selectCell.appendChild(radio);
      row.appendChild(selectCell);
      [
        supplier.id.startsWith("sample-") ? supplier.id.slice(7) : supplier.id,
        supplier.supplierCode,
        supplier.name,
        supplierCategoryName(supplier),
        supplier.contactPerson,
        supplier.email,
        supplier.phone,
        supplier.city
      ].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      const statusCell = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = "status " + (supplier.status === "In review" ? "review" : supplier.status.toLowerCase());
      badge.textContent = supplier.status;
      statusCell.appendChild(badge);
      row.appendChild(statusCell);
      managementRows.appendChild(row);
    });
  }
  managementResultCount.textContent = "Showing " + matches.length + " of " + supplierTotal() + " suppliers";
  const selected = suppliers.find((supplier) => supplier.id === selectedSupplierId);
  document.getElementById("edit-supplier").disabled = !selected || !canManageSuppliers();
  document.getElementById("view-supplier").disabled = !selected;
  document.getElementById("record-spend").disabled = !selected || !canManageSuppliers();
  document.getElementById("record-direct-purchase").disabled = !selected || !canManageSuppliers();
  document.getElementById("toggle-supplier").disabled = !selected || !canManageSuppliers();
  document.getElementById("toggle-supplier").textContent = selected && selected.status === "Active" ? "Deactivate" : "Activate";
  document.getElementById("add-new-supplier").disabled = !canManageSuppliers();
  document.getElementById("import-suppliers").disabled = !canManageSuppliers();
  document.querySelector('label[for="import-suppliers"]').hidden = !canManageSuppliers();
  document.getElementById("open-supplier").disabled = !canManageSuppliers();
  renderNotifications();
}

function purchaseOrderStatusClass(status) {
  if (status === "Pending approval") return "review";
  if (["Approved", "Ordered", "Partially received", "Received"].includes(status)) return "active";
  if (status === "Cancelled") return "inactive";
  return "pending";
}

function purchaseOrderDateLabel(value) {
  if (!value) return "—";
  const date = new Date(value + "T00:00:00");
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(date);
}

function invoiceStatusClass(status) {
  if (status === "Paid" || status === "Approved") return "active";
  if (status === "Under review" || status === "Disputed") return "review";
  if (status === "Voided") return "inactive";
  return "pending";
}

function renderInvoices() {
  if (!invoiceRows) return;
  const query = invoiceSearch.value.trim().toLowerCase();
  const status = invoiceStatusFilter.value;
  const matches = invoices.filter((invoice) => {
    const supplier = suppliers.find((item) => item.id === invoice.supplierId);
    const purchaseOrder = purchaseOrders.find((item) => item.id === invoice.purchaseOrderId);
    const directPurchase = directPurchases.find((item) => item.id === invoice.directPurchaseId);
    const searchValues = [
      invoice.invoiceNumber,
      supplier ? supplier.name : "",
      purchaseOrder ? purchaseOrder.poNumber : "",
      directPurchase ? directPurchase.reference : "",
      invoice.reference,
      invoice.notes,
      invoice.status,
      invoice.currency
    ];
    return (status === "all"
      || (status === "Overdue" ? invoiceIsOverdue(invoice) : invoice.status === status))
      && searchValues.some((value) => value.toLowerCase().includes(query));
  });
  invoiceRows.replaceChildren();
  if (matches.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 8;
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = invoices.length
      ? "No invoices match your search or status filter."
      : suppliers.length
        ? "No invoices yet. Record one to track supplier bills."
        : "Add a supplier before recording an invoice.";
    cell.appendChild(empty);
    row.appendChild(cell);
    invoiceRows.appendChild(row);
  } else {
    matches.forEach((invoice) => {
      const supplier = suppliers.find((item) => item.id === invoice.supplierId);
      const purchaseOrder = purchaseOrders.find((item) => item.id === invoice.purchaseOrderId);
      const directPurchase = directPurchases.find((item) => item.id === invoice.directPurchaseId);
      const row = document.createElement("tr");
      [
        invoice.invoiceNumber,
        supplier ? supplier.name : "Supplier not found",
        purchaseOrderDateLabel(invoice.invoiceDate)
      ].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      const dueDateCell = document.createElement("td");
      dueDateCell.textContent = purchaseOrderDateLabel(invoice.dueDate);
      if (invoiceIsOverdue(invoice)) {
        const overdue = document.createElement("span");
        overdue.className = "invoice-overdue";
        overdue.textContent = "Overdue";
        dueDateCell.appendChild(overdue);
      }
      row.appendChild(dueDateCell);
      const orderCell = document.createElement("td");
      orderCell.textContent = purchaseOrder
        ? purchaseOrder.poNumber
        : directPurchase
          ? "Direct purchase · " + purchaseOrderDateLabel(directPurchase.purchaseDate)
          : "—";
      row.appendChild(orderCell);
      const totalCell = document.createElement("td");
      totalCell.textContent = formatOrderMoney(invoice.totalAmount, invoice.currency);
      row.appendChild(totalCell);
      const linkedPurchasePayment = directPurchase
        ? pettyCashPaymentForDirectPurchase(directPurchase)
        : null;
      const statusCell = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = "status " + invoiceStatusClass(invoice.status);
      const pettyCashPayment = pettyCashPaymentForInvoice(invoice);
      badge.textContent = pettyCashPayment ? "Paid · Petty Cash" : invoice.status;
      statusCell.appendChild(badge);
      row.appendChild(statusCell);
      const actionCell = document.createElement("td");
      const actions = document.createElement("div");
      actions.className = "invoice-actions";
      const openButton = document.createElement("button");
      openButton.className = "secondary-button";
      openButton.type = "button";
      openButton.dataset.invoiceId = invoice.id;
      openButton.textContent = canManageSuppliers() ? "Open" : "View";
      actions.appendChild(openButton);
      const canLinkPurchasePayment = Boolean(linkedPurchasePayment)
        && !["Voided", "Disputed"].includes(invoice.status);
      if (canManageSuppliers() && !pettyCashPayment
        && (invoiceCanBePaidFromPettyCash(invoice) || canLinkPurchasePayment)) {
        const paymentState = pettyCashSourcePaymentActionState("invoice", invoice.id);
        const paymentButton = document.createElement("button");
        paymentButton.className = "secondary-button";
        paymentButton.type = "button";
        paymentButton.dataset.payInvoiceId = invoice.id;
        paymentButton.textContent = linkedPurchasePayment
          ? "Link cash payment"
          : "Record petty cash";
        paymentButton.disabled = Boolean(paymentState.issue);
        paymentButton.title = paymentState.issue || "Record or link the full cash payment";
        actions.appendChild(paymentButton);
      }
      if (invoice.status !== "Voided" && !pettyCashPayment && !linkedPurchasePayment) {
        const voidButton = document.createElement("button");
        voidButton.className = "secondary-button danger-button";
        voidButton.type = "button";
        voidButton.dataset.voidInvoiceId = invoice.id;
        voidButton.textContent = "Void";
        voidButton.disabled = !canManageSuppliers();
        actions.appendChild(voidButton);
      }
      actionCell.appendChild(actions);
      row.appendChild(actionCell);
      invoiceRows.appendChild(row);
    });
  }
  document.getElementById("invoice-result-count").textContent =
    "Showing " + matches.length + " of " + invoices.length + " invoices";
  const outstanding = matches.filter((invoice) =>
    invoice.status !== "Paid" && invoice.status !== "Voided"
  );
  document.getElementById("invoice-outstanding-total").textContent =
    "Outstanding in results: " + formatSpendTotals(outstanding.map((invoice) => ({
      amount: invoice.totalAmount,
      currency: invoice.currency
    })), "AED");
  document.getElementById("create-invoice").disabled = !canManageSuppliers() || suppliers.length === 0;
  renderNotifications();
}

function renderDirectPurchases() {
  if (!directPurchaseRows) return;
  const query = directPurchaseSearch.value.trim().toLowerCase();
  const matches = directPurchases.filter((purchase) => {
    const supplier = suppliers.find((item) => item.id === purchase.supplierId);
    const linkedInvoice = invoices.find((invoice) => invoice.directPurchaseId === purchase.id);
    const items = purchase.items.map((item) =>
      [item.mainCategory, item.category, item.description, item.quantity, item.unitPrice].join(" ")
    ).join(" ");
    return [
      supplier ? supplier.name : "",
      items,
      purchase.invoiceNumber,
      linkedInvoice ? linkedInvoice.invoiceNumber : "",
      purchase.reference,
      purchase.notes,
      purchase.currency
    ].some((value) => value.toLowerCase().includes(query));
  });
  directPurchaseRows.replaceChildren();
  if (matches.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 10;
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = directPurchases.length
      ? "No direct purchases match your search."
      : suppliers.length
        ? "No direct purchases yet. Record one to get started."
        : "Add a supplier before recording a direct purchase.";
    cell.appendChild(empty);
    row.appendChild(cell);
    directPurchaseRows.appendChild(row);
  } else {
    matches.forEach((purchase) => {
      const supplier = suppliers.find((item) => item.id === purchase.supplierId);
      const linkedInvoice = invoices.find((invoice) => invoice.directPurchaseId === purchase.id);
      const row = document.createElement("tr");
      const itemSummary = purchase.items.map((item) =>
        item.description + " × " + item.quantity
      ).join(", ");
      const categories = Array.from(new Set(purchase.items.map((item) =>
        expenseCategoryLabel(item.mainCategory, item.category)
      ))).join(", ");
      [
        purchaseOrderDateLabel(purchase.purchaseDate),
        supplier ? supplier.name : "Supplier not found",
        itemSummary,
        categories,
        linkedInvoice ? linkedInvoice.invoiceNumber : purchase.invoiceNumber || "—",
        linkedInvoice ? formatOrderMoney(linkedInvoice.vatAmount, linkedInvoice.currency) : "—",
        purchase.reference || "—",
        formatOrderMoney(purchase.totalAmount, purchase.currency)
      ].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      const paymentCell = document.createElement("td");
      const purchasePayment = pettyCashPaymentForDirectPurchase(purchase);
      const paymentBadge = document.createElement("span");
      paymentBadge.className = "status " + (purchasePayment ? "active" : "pending");
      paymentBadge.textContent = purchasePayment
        ? "Paid from petty cash"
        : linkedInvoice && linkedInvoice.status === "Paid"
          ? "Invoice paid"
          : "No petty cash payment";
      paymentCell.appendChild(paymentBadge);
      row.appendChild(paymentCell);
      const actionCell = document.createElement("td");
      const editButton = document.createElement("button");
      editButton.className = "secondary-button";
      editButton.type = "button";
      editButton.dataset.directPurchaseId = purchase.id;
      editButton.textContent = purchasePayment ? "View" : "Edit";
      editButton.disabled = !canManageSuppliers();
      const invoiceButton = document.createElement("button");
      invoiceButton.className = "secondary-button";
      invoiceButton.type = "button";
      invoiceButton.dataset.trackInvoiceId = purchase.id;
      invoiceButton.textContent = linkedInvoice ? "Open invoice" : "Track invoice";
      invoiceButton.disabled = !linkedInvoice && !canManageSuppliers();
      const actions = document.createElement("div");
      actions.className = "direct-purchase-actions";
      actions.append(editButton, invoiceButton);
      if (canManageSuppliers() && !purchasePayment
        && !(linkedInvoice && linkedInvoice.status === "Paid")) {
        const paymentState = pettyCashSourcePaymentActionState("direct_purchase", purchase.id);
        const paymentButton = document.createElement("button");
        paymentButton.className = "secondary-button";
        paymentButton.type = "button";
        paymentButton.dataset.payDirectPurchaseId = purchase.id;
        paymentButton.textContent = paymentState.source && paymentState.source.existingPayment
          ? "Link cash payment"
          : "Record petty cash";
        paymentButton.disabled = Boolean(paymentState.issue);
        paymentButton.title = paymentState.issue || "Record or link the full cash payment";
        actions.appendChild(paymentButton);
      }
      const deleteButton = document.createElement("button");
      deleteButton.className = "secondary-button danger-button";
      deleteButton.type = "button";
      deleteButton.dataset.deleteDirectPurchaseId = purchase.id;
      deleteButton.textContent = "Delete";
      deleteButton.disabled = !canManageSuppliers() || Boolean(purchasePayment);
      deleteButton.title = purchasePayment
        ? "A purchase linked to petty cash cannot be deleted."
        : "Delete this direct purchase";
      actions.appendChild(deleteButton);
      actionCell.appendChild(actions);
      row.appendChild(actionCell);
      directPurchaseRows.appendChild(row);
    });
  }
  document.getElementById("direct-purchase-result-count").textContent =
    "Showing " + matches.length + " of " + directPurchases.length + " purchases";
  document.getElementById("direct-purchase-period-total").textContent =
    "Total of results: " + formatSpendTotals(matches.map((purchase) => ({
      amount: purchase.totalAmount,
      currency: purchase.currency
    })), "AED");
  document.getElementById("create-direct-purchase").disabled = !canManageSuppliers() || suppliers.length === 0;
}

function renderPurchaseOrders() {
  if (!purchaseOrderRows) return;
  const query = purchaseOrderSearch.value.trim().toLowerCase();
  const status = purchaseOrderStatusFilter.value;
  const matches = purchaseOrders.filter((order) => {
    const supplier = suppliers.find((item) => item.id === order.supplierId);
    const itemDescriptions = order.items.map((item) =>
      [item.mainCategory, item.category, item.description].join(" ")
    ).join(" ");
    const values = [order.poNumber, supplier ? supplier.name : "", order.status, order.notes, itemDescriptions];
    return (status === "all" || order.status === status)
      && values.some((value) => value.toLowerCase().includes(query));
  });
  purchaseOrderRows.replaceChildren();
  if (matches.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 7;
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = purchaseOrders.length
      ? "No purchase orders match your search or status filter."
      : suppliers.length
        ? "No purchase orders yet. Create one to get started."
        : "Add a supplier before creating your first purchase order.";
    cell.appendChild(empty);
    row.appendChild(cell);
    purchaseOrderRows.appendChild(row);
  } else {
    matches.forEach((order) => {
      const supplier = suppliers.find((item) => item.id === order.supplierId);
      const row = document.createElement("tr");
      [
        order.poNumber,
        supplier ? supplier.name : "Supplier not found",
        purchaseOrderDateLabel(order.orderDate),
        purchaseOrderDateLabel(order.expectedDeliveryDate),
        formatOrderMoney(order.totalAmount, order.currency)
      ].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      const statusCell = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = "status " + purchaseOrderStatusClass(order.status);
      badge.textContent = order.status;
      statusCell.appendChild(badge);
      row.appendChild(statusCell);
      const actionCell = document.createElement("td");
      const openButton = document.createElement("button");
      openButton.className = "secondary-button";
      openButton.type = "button";
      openButton.dataset.orderId = order.id;
      openButton.textContent = "Open";
      actionCell.appendChild(openButton);
      row.appendChild(actionCell);
      purchaseOrderRows.appendChild(row);
    });
  }
  document.getElementById("purchase-order-result-count").textContent =
    "Showing " + matches.length + " of " + purchaseOrders.length + " purchase orders";
  document.getElementById("create-purchase-order").disabled = !canManageSuppliers() || suppliers.length === 0;
  renderNotifications();
}

function notificationCountLabel(count, singular, plural) {
  return count + " " + (count === 1 ? singular : plural);
}

function renderNotifications() {
  const today = localDateValue(new Date());
  const pendingSuppliers = suppliers.filter((supplier) =>
    supplier.status === "Pending" || supplier.status === "In review"
  ).length;
  const highRiskSuppliers = suppliers.filter((supplier) => supplier.risk === "High").length;
  const pendingApprovalOrders = purchaseOrders.filter((order) => order.status === "Pending approval").length;
  const overdueOrders = purchaseOrders.filter((order) =>
    ["Approved", "Ordered", "Partially received"].includes(order.status)
      && order.expectedDeliveryDate && order.expectedDeliveryDate < today
  ).length;
  const overdueInvoices = invoices.filter(invoiceIsOverdue).length;
  const alerts = [];

  if (overdueInvoices) {
    alerts.push({
      count: overdueInvoices,
      title: notificationCountLabel(overdueInvoices, "overdue invoice", "overdue invoices"),
      detail: "The due date has passed and the invoice is not marked Paid or Voided.",
      action: "Review overdue invoices",
      page: "invoices",
      filter: "Overdue"
    });
  }
  if (pendingApprovalOrders) {
    alerts.push({
      count: pendingApprovalOrders,
      title: notificationCountLabel(pendingApprovalOrders, "purchase order awaiting approval", "purchase orders awaiting approval"),
      detail: "These submitted orders are waiting for an administrator's decision.",
      action: "Review purchase orders",
      page: "orders",
      filter: "Pending approval"
    });
  }
  if (overdueOrders) {
    alerts.push({
      count: overdueOrders,
      title: notificationCountLabel(overdueOrders, "purchase order past expected delivery", "purchase orders past expected delivery"),
      detail: "The expected delivery date has passed and the order is not marked Received or Cancelled.",
      action: "Review purchase orders",
      page: "orders",
      filter: "all"
    });
  }
  if (pendingSuppliers) {
    alerts.push({
      count: pendingSuppliers,
      title: notificationCountLabel(pendingSuppliers, "supplier pending review", "suppliers pending review"),
      detail: "These suppliers are marked Pending or In review.",
      action: "Review supplier status",
      page: "risk"
    });
  }
  if (highRiskSuppliers) {
    alerts.push({
      count: highRiskSuppliers,
      title: notificationCountLabel(highRiskSuppliers, "high-risk supplier", "high-risk suppliers"),
      detail: "These suppliers have a High risk rating.",
      action: "Review supplier risk",
      page: "risk"
    });
  }

  const list = document.getElementById("notification-list");
  list.replaceChildren();
  if (alerts.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "You're all caught up.";
    list.appendChild(empty);
  } else {
    alerts.forEach((alert) => {
      const button = document.createElement("button");
      button.className = "notification-item";
      button.type = "button";
      button.dataset.notificationPage = alert.page;
      if (alert.filter) button.dataset.notificationFilter = alert.filter;
      const title = document.createElement("strong");
      title.textContent = alert.title;
      const detail = document.createElement("span");
      detail.textContent = alert.detail;
      const action = document.createElement("small");
      action.textContent = alert.action + " →";
      button.append(title, detail, action);
      list.appendChild(button);
    });
  }

  const count = alerts.reduce((total, alert) => total + alert.count, 0);
  const badge = document.getElementById("notification-count");
  badge.hidden = count === 0;
  badge.textContent = count > 99 ? "99+" : String(count);
  document.getElementById("open-notifications").setAttribute(
    "aria-label",
    count ? "Notifications, " + count + " current alerts" : "Notifications, no current alerts"
  );
}

function contractEffectiveStatus(contract) {
  return contract.status === "Active" && contract.endDate
    && contract.endDate < localDateValue(new Date())
    ? "Expired"
    : contract.status;
}

function renderRiskCompliance() {
  if (!riskComplianceRows) return;
  const highRisk = suppliers.filter((supplier) => supplier.risk === "High").length;
  const mediumRisk = suppliers.filter((supplier) => supplier.risk === "Medium").length;
  const attention = suppliers.filter((supplier) =>
    supplier.status === "Pending" || supplier.status === "In review"
  ).length;
  document.getElementById("risk-high-count").textContent = String(highRisk);
  document.getElementById("risk-medium-count").textContent = String(mediumRisk);
  document.getElementById("risk-review-count").textContent = String(attention);

  const riskOrder = { High: 0, Medium: 1, Low: 2 };
  const sortedSuppliers = suppliers.slice().sort((left, right) =>
    riskOrder[left.risk] - riskOrder[right.risk] || left.name.localeCompare(right.name)
  );
  riskComplianceRows.replaceChildren();
  if (sortedSuppliers.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = '<td colspan="5"><div class="empty-state">Add suppliers to review their risk and status.</div></td>';
    riskComplianceRows.appendChild(row);
    return;
  }
  sortedSuppliers.forEach((supplier) => {
    const row = document.createElement("tr");
    const nameCell = document.createElement("td");
    nameCell.textContent = supplier.name;
    const categoryCell = document.createElement("td");
    categoryCell.textContent = supplierCategoryName(supplier);
    const riskCell = document.createElement("td");
    const riskBadge = document.createElement("span");
    riskBadge.className = "risk " + supplier.risk.toLowerCase();
    riskBadge.innerHTML = '<span class="risk-dot"></span><span></span>';
    riskBadge.querySelector("span:last-child").textContent = supplier.risk;
    riskCell.appendChild(riskBadge);
    const statusCell = document.createElement("td");
    const statusBadge = document.createElement("span");
    statusBadge.className = "status " + (supplier.status === "In review" ? "review" : supplier.status.toLowerCase());
    statusBadge.textContent = supplier.status;
    statusCell.appendChild(statusBadge);
    const updatedCell = document.createElement("td");
    updatedCell.textContent = supplier.updated;
    [nameCell, categoryCell, riskCell, statusCell, updatedCell].forEach((cell) => row.appendChild(cell));
    riskComplianceRows.appendChild(row);
  });
}

function renderContracts() {
  if (!contractRows) return;
  const query = contractSearch.value.trim().toLowerCase();
  const selectedStatus = contractStatusFilter.value;
  const matches = contracts.filter((contract) => {
    const supplier = suppliers.find((item) => item.id === contract.supplierId);
    const status = contractEffectiveStatus(contract);
    const values = [
      contract.contractReference,
      supplier ? supplier.name : "",
      contract.status,
      status,
      contract.notes
    ];
    return (selectedStatus === "all" || status === selectedStatus)
      && values.some((value) => value.toLowerCase().includes(query));
  });
  contractRows.replaceChildren();
  if (!contractsDataReady) {
    const row = document.createElement("tr");
    row.innerHTML = '<td colspan="8"><div class="empty-state">Contracts are unavailable. Run the updated Supabase SQL setup, then refresh.</div></td>';
    contractRows.appendChild(row);
  } else if (matches.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = '<td colspan="8"><div class="empty-state"></div></td>';
    row.querySelector(".empty-state").textContent = contracts.length
      ? "No contracts match your search or status filter."
      : suppliers.length ? "No contracts yet. Add one to get started." : "Add a supplier before creating a contract.";
    contractRows.appendChild(row);
  } else {
    matches.forEach((contract) => {
      const supplier = suppliers.find((item) => item.id === contract.supplierId);
      const row = document.createElement("tr");
      [
        supplier ? supplier.name : "Supplier not found",
        contract.contractReference,
        purchaseOrderDateLabel(contract.startDate),
        purchaseOrderDateLabel(contract.endDate),
        contract.contractValue === null ? "Not specified" : formatOrderMoney(contract.contractValue, contract.currency),
        contract.notes || "—"
      ].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      const statusCell = document.createElement("td");
      const status = contractEffectiveStatus(contract);
      const statusBadge = document.createElement("span");
      statusBadge.className = "status " + status.toLowerCase();
      statusBadge.textContent = status;
      statusCell.appendChild(statusBadge);
      row.insertBefore(statusCell, row.children[4]);

      const actionCell = document.createElement("td");
      const actions = document.createElement("div");
      actions.className = "contract-actions";
      const openButton = document.createElement("button");
      openButton.className = "secondary-button";
      openButton.type = "button";
      openButton.dataset.contractAction = canManageSuppliers() ? "edit" : "view";
      openButton.dataset.contractId = contract.id;
      openButton.textContent = canManageSuppliers() ? "Edit" : "View";
      actions.appendChild(openButton);
      if (canManageSuppliers()) {
        const deleteButton = document.createElement("button");
        deleteButton.className = "secondary-button danger-button";
        deleteButton.type = "button";
        deleteButton.dataset.contractAction = "delete";
        deleteButton.dataset.contractId = contract.id;
        deleteButton.textContent = "Delete";
        actions.appendChild(deleteButton);
      }
      actionCell.appendChild(actions);
      row.appendChild(actionCell);
      contractRows.appendChild(row);
    });
  }
  document.getElementById("contract-result-count").textContent =
    "Showing " + matches.length + " of " + contracts.length + " contracts";
  document.getElementById("create-contract").disabled =
    !contractsDataReady || !canManageSuppliers() || suppliers.length === 0;
}

function openContractDialog(mode, contract) {
  if (mode !== "view" && !canManageSuppliers()) {
    showToast("Your account can view contracts but cannot edit them.");
    return;
  }
  const form = document.getElementById("contract-form");
  form.reset();
  editingContractId = mode === "edit" && contract ? contract.id : null;
  const supplierSelect = form.elements.supplierId;
  supplierSelect.replaceChildren(new Option("Select a supplier", ""));
  suppliers.forEach((supplier) => {
    supplierSelect.add(new Option(supplier.name, supplier.id));
  });
  form.elements.supplierId.value = contract ? contract.supplierId : "";
  const selectedSupplier = suppliers.find((supplier) => supplier.id === form.elements.supplierId.value);
  form.elements.contractReference.value = contract ? contract.contractReference : "";
  form.elements.startDate.value = contract ? contract.startDate : localDateValue(new Date());
  form.elements.endDate.value = contract ? contract.endDate : "";
  form.elements.contractValue.value = contract && contract.contractValue !== null ? contract.contractValue : "";
  form.elements.currency.value = contract ? contract.currency : selectedSupplier ? selectedSupplier.currency : "AED";
  form.elements.status.value = contract ? contract.status : "Draft";
  form.elements.notes.value = contract ? contract.notes : "";

  const canEdit = canManageSuppliers() && mode !== "view";
  form.querySelectorAll(".form-input").forEach((input) => {
    input.disabled = !canEdit;
  });
  document.getElementById("contract-dialog-title").textContent =
    mode === "add" ? "Add contract" : mode === "edit" ? "Edit contract" : "Contract details";
  document.getElementById("save-contract").hidden = !canEdit;
  document.getElementById("cancel-contract").textContent = canEdit ? "Cancel" : "Close";
  contractDialog.showModal();
}

function pettyCashOpeningBalance() {
  return pettyCashTransactions.find((transaction) =>
    transaction.type === "opening_balance" && transaction.status === "Active"
  ) || null;
}

function calculateExpectedPettyCash(asOfDate) {
  const opening = pettyCashOpeningBalance();
  if (!opening) return null;
  return roundMoney(pettyCashTransactions.reduce((balance, transaction) => {
    if (transaction.status !== "Active" || transaction.transactionDate < opening.transactionDate
      || transaction.transactionDate > asOfDate) return balance;
    if (transaction.type === "opening_balance" || transaction.type === "cash_top_up") {
      return balance + transaction.amount;
    }
    if (transaction.type === "expense" && transaction.paymentMethod === "Cash"
      && transaction.currency === opening.currency) {
      return balance - transaction.amount;
    }
    return balance;
  }, 0));
}

function pettyCashVarianceLabel(variance, currency) {
  if (Math.abs(variance) < 0.005) return "Matched";
  return (variance < 0 ? "Short by " : "Excess by ")
    + formatOrderMoney(Math.abs(variance), currency);
}

function formatPettyCashDenomination(value) {
  return Number.isInteger(value)
    ? value.toLocaleString("en")
    : value.toFixed(2);
}

function pettyCashDenominationSummary(denominationCounts) {
  if (!denominationCounts || denominationCounts.length === 0) return "Manual count";
  const counted = denominationCounts.filter((entry) => entry.quantity > 0);
  if (!counted.length) return "None";
  return counted.map((entry) =>
    formatPettyCashDenomination(entry.denomination) + " × " + entry.quantity
  ).join(", ");
}

function renderPettyCashDenominationInputs() {
  const rows = document.getElementById("petty-cash-denomination-rows");
  rows.replaceChildren();
  pettyCashAedDenominations.forEach((denomination) => {
    const row = document.createElement("tr");
    const denominationCell = document.createElement("td");
    denominationCell.textContent = formatPettyCashDenomination(denomination);
    const quantityCell = document.createElement("td");
    const quantityInput = document.createElement("input");
    quantityInput.className = "form-input";
    quantityInput.type = "number";
    quantityInput.min = "0";
    quantityInput.max = String(Math.floor(99999999999999 / Math.round(denomination * 100)));
    quantityInput.step = "1";
    quantityInput.inputMode = "numeric";
    quantityInput.dataset.denomination = String(denomination);
    quantityInput.setAttribute("aria-label", "Quantity of AED " + formatPettyCashDenomination(denomination));
    quantityCell.appendChild(quantityInput);
    const totalCell = document.createElement("td");
    totalCell.dataset.denominationTotal = String(denomination);
    totalCell.textContent = formatOrderMoney(0, "AED");
    row.append(denominationCell, quantityCell, totalCell);
    rows.appendChild(row);
  });
}

function readPettyCashDenominationCounts() {
  const inputs = Array.from(document.querySelectorAll("#petty-cash-denomination-rows input"));
  const counts = inputs.map((input) => ({
    denomination: Number(input.dataset.denomination),
    quantity: input.value === "" ? 0 : Number(input.value)
  }));
  if (counts.length !== pettyCashAedDenominations.length
    || !inputs.some((input) => input.value !== "")
    || counts.some((entry) => !Number.isSafeInteger(entry.quantity) || entry.quantity < 0)) {
    return null;
  }
  return counts;
}

function updatePettyCashDenominationTotals() {
  const counts = readPettyCashDenominationCounts();
  const totalCell = document.getElementById("petty-cash-denomination-total");
  const countedInput = document.getElementById("petty-cash-counted-amount");
  if (!counts) {
    totalCell.textContent = "Check quantities";
    countedInput.value = "";
    return null;
  }
  const totalCents = counts.reduce((total, entry) =>
    total + Math.round(entry.denomination * 100) * entry.quantity, 0);
  if (!Number.isSafeInteger(totalCents) || totalCents > 99999999999999) {
    totalCell.textContent = "Amount too large";
    countedInput.value = "";
    return null;
  }
  counts.forEach((entry) => {
    const totalCellForDenomination = document.querySelector(
      '[data-denomination-total="' + entry.denomination + '"]'
    );
    totalCellForDenomination.textContent = formatOrderMoney(
      entry.denomination * entry.quantity,
      "AED"
    );
  });
  const total = totalCents / 100;
  totalCell.textContent = formatOrderMoney(total, "AED");
  countedInput.value = total.toFixed(2);
  return counts;
}

function pettyCashTransactionTypeLabel(type) {
  if (type === "opening_balance") return "Opening balance";
  if (type === "cash_top_up") return "Cash top-up";
  return "Expense";
}

function canVoidPettyCashOpening(transaction) {
  return transaction.type !== "opening_balance"
    || (!pettyCashTransactions.some((item) =>
      item.id !== transaction.id && item.status === "Active" && item.type !== "opening_balance"
    )
      && pettyCashReconciliations.length === 0);
}

function pettyCashTransactionEditRestriction(transaction, proposedDate = transaction.transactionDate) {
  if (!transaction || transaction.status !== "Active"
    || !["opening_balance", "cash_top_up", "expense"].includes(transaction.type)) {
    return "Only active petty cash transactions can be edited.";
  }
  if (transaction.sourceInvoiceId || transaction.sourceDirectPurchaseId) {
    return "A linked petty cash payment cannot be edited separately.";
  }
  return "";
}

function renderPettyCash() {
  if (!pettyCashTransactionRows) return;
  const opening = pettyCashOpeningBalance();
  const canManage = canManageSuppliers() && pettyCashDataReady;
  const setupNote = document.getElementById("petty-cash-setup-note");
  const loadWarning = document.getElementById("petty-cash-load-warning");
  loadWarning.hidden = pettyCashDataReady;
  loadWarning.textContent = pettyCashDataReady
    ? ""
    : "Petty Cash could not load from the shared database. Ask an administrator to run the updated Supabase SQL, then refresh this page.";
  setupNote.hidden = Boolean(opening) || !pettyCashDataReady;
  setupNote.textContent = "Set an opening cash balance to start. The opening date is the first day in this cash ledger.";
  document.getElementById("set-petty-cash-opening").hidden = Boolean(opening);
  document.getElementById("set-petty-cash-opening").disabled = !canManage || Boolean(opening);
  document.getElementById("add-petty-cash-top-up").disabled = !canManage || !opening;
  document.getElementById("add-petty-cash-expense").disabled = !canManage || !opening;
  document.getElementById("reconcile-petty-cash").disabled = !canManage || !opening;

  const currency = opening ? opening.currency : "AED";
  const balance = opening ? calculateExpectedPettyCash(localDateValue(new Date())) : null;
  document.getElementById("petty-cash-balance").textContent = opening
    ? formatOrderMoney(balance, currency)
    : "Not set";
  document.getElementById("petty-cash-fund-currency").textContent = opening
    ? "Cash fund currency: " + currency
    : "Set an opening cash balance to begin";

  const currentMonth = monthKey(new Date());
  const monthExpenses = pettyCashTransactions.filter((transaction) =>
    transaction.type === "expense" && transaction.status === "Active"
    && transaction.transactionDate.slice(0, 7) === currentMonth
  );
  document.getElementById("petty-cash-month-expenses").textContent =
    formatSpendTotals(monthExpenses.map((transaction) => ({
      amount: transaction.amount,
      currency: transaction.currency
    })), currency);

  const reconciliations = pettyCashReconciliations.slice().sort((left, right) =>
    right.reconciliationDate.localeCompare(left.reconciliationDate)
    || right.createdAt.localeCompare(left.createdAt)
  );
  const latestReconciliation = reconciliations[0];
  document.getElementById("petty-cash-last-variance").textContent = latestReconciliation
    ? pettyCashVarianceLabel(latestReconciliation.variance, latestReconciliation.currency)
    : "Not reconciled";
  document.getElementById("petty-cash-last-reconciliation").textContent = latestReconciliation
    ? purchaseOrderDateLabel(latestReconciliation.reconciliationDate)
    : "";

  pettyCashReconciliationRows.replaceChildren();
  if (!reconciliations.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 6;
    cell.className = "empty-state";
    cell.textContent = opening ? "No cash counts yet. Reconcile your cash to compare the physical count." : "Set an opening cash balance to start reconciliation.";
    row.appendChild(cell);
    pettyCashReconciliationRows.appendChild(row);
  } else {
    reconciliations.forEach((reconciliation) => {
      const row = document.createElement("tr");
      [
        purchaseOrderDateLabel(reconciliation.reconciliationDate),
        formatOrderMoney(reconciliation.expectedCash, reconciliation.currency),
        formatOrderMoney(reconciliation.countedCash, reconciliation.currency),
        pettyCashVarianceLabel(reconciliation.variance, reconciliation.currency),
        pettyCashDenominationSummary(reconciliation.denominationCounts),
        reconciliation.notes || "—"
      ].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      pettyCashReconciliationRows.appendChild(row);
    });
  }
  document.getElementById("petty-cash-reconciliation-count").textContent =
    "Showing " + reconciliations.length + " reconciliations";

  const transactions = pettyCashTransactions.slice().sort((left, right) =>
    right.transactionDate.localeCompare(left.transactionDate)
    || right.createdAt.localeCompare(left.createdAt)
  );
  pettyCashTransactionRows.replaceChildren();
  if (!transactions.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 9;
    cell.className = "empty-state";
    cell.textContent = opening ? "No transactions yet. Record an expense or cash top-up to get started." : "Set an opening cash balance to start the ledger.";
    row.appendChild(cell);
    pettyCashTransactionRows.appendChild(row);
  } else {
    transactions.forEach((transaction) => {
      const row = document.createElement("tr");
      const details = transaction.type === "expense"
        ? transaction.payee + " · " + transaction.description
          + (transaction.sourceInvoiceId || transaction.sourceDirectPurchaseId ? " · Linked purchase" : "")
        : transaction.type === "opening_balance"
          ? "Starting cash balance"
          : "Cash added to fund";
      [
        purchaseOrderDateLabel(transaction.transactionDate),
        pettyCashTransactionTypeLabel(transaction.type),
        details,
        transaction.type === "expense"
          ? expenseCategoryLabel(transaction.mainCategory, transaction.category)
          : "",
        transaction.paymentMethod,
        formatOrderMoney(transaction.amount, transaction.currency),
        [transaction.reference, transaction.notes].filter(Boolean).join(" · ") || "—"
      ].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      const statusCell = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = "status " + (transaction.status === "Active" ? "active" : "voided");
      badge.textContent = transaction.status;
      statusCell.appendChild(badge);
      row.appendChild(statusCell);
      const actionsCell = document.createElement("td");
      actionsCell.className = "petty-cash-row-actions";
      const linkedPurchasePayment = Boolean(transaction.sourceInvoiceId || transaction.sourceDirectPurchaseId);
      if (linkedPurchasePayment) {
        const linkedLabel = document.createElement("span");
        linkedLabel.className = "status " + (transaction.status === "Active" ? "active" : "voided");
        linkedLabel.textContent = transaction.status === "Active" ? "Linked" : "Voided link";
        linkedLabel.title = transaction.status === "Active"
          ? "Undo this payment to void it and restore the linked invoice status."
          : "This voided linked transaction is retained for the audit trail.";
        actionsCell.appendChild(linkedLabel);
        if (canManage && transaction.status === "Active") {
          const undoButton = document.createElement("button");
          undoButton.className = "secondary-button danger-button";
          undoButton.type = "button";
          undoButton.dataset.undoLinkedPettyCashId = transaction.id;
          undoButton.textContent = "Undo payment";
          undoButton.title = "Void this payment and restore the linked invoice status";
          actionsCell.appendChild(undoButton);
        }
      } else if (transaction.status === "Active") {
        if (["opening_balance", "cash_top_up", "expense"].includes(transaction.type)) {
          const editButton = document.createElement("button");
          editButton.className = "secondary-button";
          editButton.type = "button";
          editButton.dataset.editPettyCashId = transaction.id;
          editButton.textContent = "Edit";
          const editRestriction = pettyCashTransactionEditRestriction(transaction);
          editButton.disabled = Boolean(editRestriction);
          editButton.title = editRestriction || "Edit this petty cash transaction";
          actionsCell.appendChild(editButton);
        }
      }
      if (!linkedPurchasePayment) {
        const deleteButton = document.createElement("button");
        deleteButton.className = "secondary-button danger-button";
        deleteButton.type = "button";
        deleteButton.dataset.deletePettyCashId = transaction.id;
        deleteButton.textContent = "Delete";
        deleteButton.disabled = false;
        deleteButton.title = "Delete this petty cash transaction";
        actionsCell.appendChild(deleteButton);
      }
      row.appendChild(actionsCell);
      if (transaction.status === "Voided") row.classList.add("voided-row");
      pettyCashTransactionRows.appendChild(row);
    });
  }
  document.getElementById("petty-cash-transaction-count").textContent =
    "Showing " + transactions.length + " transactions";
  document.getElementById("petty-cash-ledger-description").textContent = opening
    ? "Cash fund currency: " + opening.currency + ". Card and bank-transfer expenses are tracked separately from physical cash."
    : "Opening balance, cash top-ups, and expenses are listed here.";
  renderPettyCashReport();
}

function updatePettyCashExpenseCurrency() {
  const opening = pettyCashOpeningBalance();
  const method = document.getElementById("petty-cash-payment-method").value;
  const currencySelect = document.getElementById("petty-cash-expense-currency");
  const usesCash = method === "Cash";
  document.getElementById("petty-cash-expense-currency-field").hidden = usesCash;
  document.getElementById("petty-cash-fixed-currency-field").hidden = !usesCash;
  currencySelect.required = !usesCash;
  currencySelect.disabled = usesCash;
  if (usesCash && opening) currencySelect.value = opening.currency;
  if (opening) document.getElementById("petty-cash-fixed-currency").textContent = opening.currency;
}

function openPettyCashTransactionDialog(type, transaction = null) {
  if (!canManageSuppliers() || !pettyCashDataReady) {
    showToast("Your account cannot record petty cash transactions right now.");
    return;
  }
  if (transaction) {
    const restriction = pettyCashTransactionEditRestriction(transaction);
    if (restriction) {
      showToast(restriction);
      return;
    }
  }
  const opening = pettyCashOpeningBalance();
  if (!transaction && type !== "opening_balance" && !opening) {
    showToast("Set the opening cash balance before recording transactions.");
    return;
  }
  if (!transaction && type === "opening_balance" && opening) {
    showToast("The opening cash balance has already been set.");
    return;
  }
  const form = document.getElementById("petty-cash-transaction-form");
  form.reset();
  editingPettyCashTransactionId = transaction ? transaction.id : null;
  form.elements.transactionType.value = type;
  form.elements.transactionDate.value = transaction ? transaction.transactionDate : localDateValue(new Date());
  form.elements.transactionDate.max = localDateValue(new Date());
  form.elements.amount.value = transaction ? String(transaction.amount) : type === "opening_balance" ? "0" : "";
  form.elements.amount.min = type === "opening_balance" ? "0" : "0.01";
  form.elements.paymentMethod.value = "Cash";
  form.elements.openingCurrency.value = transaction && type === "opening_balance" ? transaction.currency : "AED";
  form.elements.expenseCurrency.required = false;
  form.elements.expenseCurrency.disabled = false;
  if (opening) {
    form.elements.expenseCurrency.value = opening.currency;
    document.getElementById("petty-cash-fixed-currency").textContent = opening.currency;
  }
  form.elements.reference.value = transaction ? transaction.reference : "";
  form.elements.notes.value = transaction ? transaction.notes : "";
  const isExpense = type === "expense";
  const isOpening = type === "opening_balance";
  document.getElementById("petty-cash-expense-fields").hidden = !isExpense;
  document.getElementById("petty-cash-opening-currency-field").hidden = !isOpening;
  document.getElementById("petty-cash-fixed-currency-field").hidden = isOpening;
  document.getElementById("petty-cash-expense-currency-field").hidden = true;
  form.elements.openingCurrency.required = isOpening;
  document.getElementById("petty-cash-transaction-title").textContent = transaction
    ? "Edit " + (isOpening ? "opening cash balance" : isExpense ? "expense" : "cash top-up")
    : isOpening ? "Set opening cash balance" : isExpense ? "Record expense" : "Add cash top-up";
  document.getElementById("petty-cash-transaction-help").textContent = isOpening
    ? "Enter how much cash you are starting with and the date you begin tracking."
    : isExpense
      ? "Cash expenses reduce the cash fund. Card and bank-transfer expenses are recorded without changing physical cash."
      : "Record cash added to your fund. Top-ups increase the expected cash balance.";
  document.getElementById("petty-cash-amount-label").textContent = isOpening
    ? "Opening balance *"
    : type === "cash_top_up" ? "Cash top-up amount *" : "Expense amount *";
  const supplierSelect = form.elements.supplierId;
  supplierSelect.replaceChildren(new Option("No linked supplier", ""));
  suppliers.slice().sort((left, right) => left.name.localeCompare(right.name)).forEach((supplier) =>
    supplierSelect.add(new Option(supplier.name, supplier.id))
  );
  populateExpenseCategorySelect(
    form.elements.mainCategory,
    form.elements.category,
    transaction && isExpense ? transaction.mainCategory : "",
    transaction && isExpense ? transaction.category : ""
  );
  if (transaction && isExpense) {
    supplierSelect.value = transaction.supplierId || "";
    form.elements.payee.value = transaction.payee;
    form.elements.description.value = transaction.description;
    form.elements.paymentMethod.value = transaction.paymentMethod;
  }
  form.elements.payee.required = isExpense;
  form.elements.mainCategory.required = isExpense;
  form.elements.category.required = isExpense;
  form.elements.description.required = isExpense;
  form.elements.paymentMethod.required = isExpense;
  document.getElementById("save-petty-cash-transaction").textContent = transaction ? "Save changes" : "Save transaction";
  if (isExpense) updatePettyCashExpenseCurrency();
  document.getElementById("petty-cash-transaction-dialog").showModal();
}

function updatePettyCashReconciliationPreview() {
  const opening = pettyCashOpeningBalance();
  const date = document.getElementById("petty-cash-reconciliation-date").value;
  const countedInput = document.getElementById("petty-cash-counted-amount");
  const denominationFields = document.getElementById("petty-cash-denomination-fields");
  const preview = document.getElementById("petty-cash-reconciliation-preview");
  const denominationCounts = denominationFields.hidden ? [] : updatePettyCashDenominationTotals();
  const countedText = countedInput.value;
  if (!opening || !isValidDateOnly(date) || date < opening.transactionDate
    || date > localDateValue(new Date())) {
    preview.textContent = "Choose a valid count date on or after the opening balance.";
    return;
  }
  if (!denominationFields.hidden && !denominationCounts) {
    preview.textContent = "Enter at least one whole, non-negative AED denomination quantity.";
    return;
  }
  const expected = calculateExpectedPettyCash(date);
  if (!/^\d+(\.\d{1,2})?$/.test(countedText) || !Number.isFinite(Number(countedText))) {
    preview.textContent = "Expected cash: " + formatOrderMoney(expected, opening.currency)
      + ". Enter the physical count to see the difference.";
    return;
  }
  const variance = roundMoney(Number(countedText) - expected);
  preview.textContent = "Expected cash: " + formatOrderMoney(expected, opening.currency)
    + " · " + pettyCashVarianceLabel(variance, opening.currency);
}

function allowedPurchaseOrderStatuses(order) {
  const canApprove = dataMode === "local" || currentRole === "admin";
  const transitions = {
    "Draft": ["Draft", "Pending approval", "Cancelled"],
    "Pending approval": canApprove
      ? ["Pending approval", "Draft", "Approved", "Cancelled"]
      : ["Pending approval", "Draft", "Cancelled"],
    "Approved": ["Approved", "Ordered", "Cancelled"],
    "Ordered": ["Ordered", "Partially received", "Received", "Cancelled"],
    "Partially received": ["Partially received", "Received", "Cancelled"],
    "Received": ["Received"],
    "Cancelled": ["Cancelled"]
  };
  return transitions[order.status] || [order.status];
}

function isPurchaseOrderDetailsEditable(order, nextStatus) {
  if (!canManageSuppliers()) return false;
  if (!order) return true;
  return (order.status === "Draft" && nextStatus !== "Cancelled")
    || (order.status === "Pending approval" && nextStatus === "Draft");
}

function purchaseOrderWorkflowNote(order, nextStatus) {
  if (!canManageSuppliers()) return "You have view-only access to purchase orders.";
  if (!order) return "New orders start as drafts. Add line items, then submit the order for approval when it is ready.";
  if (order.status === "Draft") {
    return nextStatus === "Pending approval"
      ? "Submitting the order locks its details until it is returned to Draft. LPO printing is available after approval."
      : "Draft details can be changed before you submit the order for approval. LPO printing is available after approval.";
  }
  if (order.status === "Pending approval") {
    if (nextStatus === "Approved") return "Approving locks the order details. The next step is to mark it Ordered.";
    if (nextStatus === "Draft") return "Returning the order to Draft lets you make changes before resubmitting.";
    return currentRole === "admin" || dataMode === "local"
      ? "Review the order, then approve it or return it to Draft. LPO printing is available after approval."
      : "Waiting for administrator approval. You can return the order to Draft or cancel it. LPO printing is available after approval.";
  }
  if (order.status === "Approved") return "The order is approved. Mark it Ordered when the supplier confirms.";
  if (order.status === "Ordered") return "Update the receiving status as items arrive.";
  if (order.status === "Partially received") return "Mark the order Received once all items have arrived.";
  return "This purchase order is closed and can no longer be changed.";
}

function purchaseOrderSaveLabel(order, nextStatus) {
  if (!order) return "Save as draft";
  if (nextStatus === order.status) return order.status === "Draft" ? "Save draft" : "Save status";
  const labels = {
    "Draft": "Return to Draft",
    "Pending approval": "Submit for approval",
    "Approved": "Approve purchase order",
    "Ordered": "Mark as ordered",
    "Partially received": "Mark partially received",
    "Received": "Mark as received",
    "Cancelled": "Cancel purchase order"
  };
  return labels[nextStatus] || "Save purchase order";
}

function updatePurchaseOrderFormState() {
  const order = purchaseOrders.find((item) => item.id === editingPurchaseOrderId);
  const statusSelect = document.getElementById("purchase-order-status");
  const nextStatus = order ? statusSelect.value : "Draft";
  const canEditDetails = isPurchaseOrderDetailsEditable(order, nextStatus);
  [
    "purchase-order-supplier", "purchase-order-date", "purchase-order-delivery-date",
    "purchase-order-currency", "purchase-order-notes"
  ].forEach((id) => {
    document.getElementById(id).disabled = !canEditDetails;
  });
  document.querySelectorAll("#purchase-order-items input, #purchase-order-items select, #purchase-order-items button").forEach((input) => {
    input.disabled = !canEditDetails;
  });
  document.getElementById("add-purchase-order-item").disabled =
    !canEditDetails || document.querySelectorAll("#purchase-order-items .po-item-row").length >= 100;
  const canChangeStatus = !!order && canManageSuppliers()
    && allowedPurchaseOrderStatuses(order).length > 1;
  statusSelect.disabled = !canChangeStatus;
  const saveButton = document.getElementById("save-purchase-order");
  saveButton.hidden =
    !canManageSuppliers() || (!!order && !canEditDetails && !canChangeStatus);
  saveButton.textContent = purchaseOrderSaveLabel(order, nextStatus);
  const printLpoButton = document.getElementById("print-purchase-order-lpo");
  const canPrintLpo = !!order
    && ["Approved", "Ordered", "Partially received", "Received"].includes(order.status);
  printLpoButton.hidden = !order;
  printLpoButton.disabled = !!order && !canPrintLpo;
  printLpoButton.title = canPrintLpo ? "" : "Approve this purchase order before printing an LPO.";
  document.getElementById("purchase-order-workflow-note").textContent =
    purchaseOrderWorkflowNote(order, nextStatus);
}

function updatePurchaseOrderTotals() {
  const currency = document.getElementById("purchase-order-currency").value || "AED";
  const rows = Array.from(document.querySelectorAll("#purchase-order-items .po-item-row"));
  let total = 0;
  rows.forEach((row) => {
    const quantity = Number(row.querySelector('[data-item-field="quantity"]').value);
    const unitPrice = Number(row.querySelector('[data-item-field="unitPrice"]').value);
    const lineTotal = Number.isFinite(quantity) && quantity > 0 && Number.isFinite(unitPrice) && unitPrice >= 0
      ? roundMoney(quantity * unitPrice)
      : 0;
    total += lineTotal;
    row.querySelector(".po-line-total").textContent = formatOrderMoney(lineTotal, currency);
  });
  document.getElementById("purchase-order-total").textContent = formatOrderMoney(roundMoney(total), currency);
}

function addPurchaseOrderItem(item) {
  const container = document.getElementById("purchase-order-items");
  if (container.querySelectorAll(".po-item-row").length >= 100) {
    showToast("A purchase order can have up to 100 line items.");
    return;
  }
  const row = document.createElement("div");
  row.className = "po-item-row";
  const mainCategory = document.createElement("select");
  mainCategory.className = "form-input";
  mainCategory.required = true;
  mainCategory.setAttribute("aria-label", "Main category");
  mainCategory.dataset.itemField = "mainCategory";
  const category = document.createElement("select");
  category.className = "form-input";
  category.required = true;
  category.setAttribute("aria-label", "Expense line item");
  category.dataset.itemField = "category";
  populateExpenseCategorySelect(
    mainCategory,
    category,
    item && item.mainCategory ? item.mainCategory : "",
    item && item.category ? item.category : ""
  );
  const description = document.createElement("input");
  description.className = "form-input";
  description.type = "text";
  description.maxLength = 200;
  description.required = true;
  description.placeholder = "Item or service";
  description.setAttribute("aria-label", "Item or service description");
  description.dataset.itemField = "description";
  description.value = item && item.description !== undefined ? item.description : "";
  const quantity = document.createElement("input");
  quantity.className = "form-input";
  quantity.type = "number";
  quantity.min = "0.001";
  quantity.max = "99999999999.999";
  quantity.step = "0.001";
  quantity.required = true;
  quantity.value = item && item.quantity !== undefined ? String(item.quantity) : "1";
  quantity.setAttribute("aria-label", "Quantity");
  quantity.dataset.itemField = "quantity";
  const unitPrice = document.createElement("input");
  unitPrice.className = "form-input";
  unitPrice.type = "number";
  unitPrice.min = "0";
  unitPrice.max = "999999999999.99";
  unitPrice.step = "0.01";
  unitPrice.required = true;
  unitPrice.value = item && item.unitPrice !== undefined ? String(item.unitPrice) : "0";
  unitPrice.setAttribute("aria-label", "Unit price");
  unitPrice.dataset.itemField = "unitPrice";
  const lineTotal = document.createElement("span");
  lineTotal.className = "po-line-total";
  lineTotal.textContent = formatOrderMoney(
    item && item.lineTotal !== undefined ? item.lineTotal : 0,
    document.getElementById("purchase-order-currency").value
  );
  const remove = document.createElement("button");
  remove.className = "po-remove-item";
  remove.type = "button";
  remove.textContent = "×";
  remove.setAttribute("aria-label", "Remove line item");
  row.append(mainCategory, category, description, quantity, unitPrice, lineTotal, remove);
  container.appendChild(row);
  updatePurchaseOrderFormState();
}

function setPurchaseOrderCurrency(currency) {
  const select = document.getElementById("purchase-order-currency");
  const code = String(currency || "AED").toUpperCase();
  if (!Array.from(select.options).some((option) => option.value === code)) {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = code;
    select.appendChild(option);
  }
  select.value = code;
}

function openPurchaseOrderDialog(order) {
  if (!order && !canManageSuppliers()) {
    showToast("Your account can view purchase orders but cannot create them.");
    return;
  }
  if (!order && suppliers.length === 0) {
    showToast("Add a supplier before creating a purchase order.");
    return;
  }
  const form = document.getElementById("purchase-order-form");
  form.reset();
  editingPurchaseOrderId = order ? order.id : null;
  document.getElementById("purchase-order-dialog-title").textContent =
    order ? order.poNumber : "Create purchase order";
  document.getElementById("purchase-order-number-field").hidden = !order;
  document.getElementById("purchase-order-status-field").hidden = !order;
  document.getElementById("purchase-order-number").value = order ? order.poNumber : "";
  const supplierSelect = document.getElementById("purchase-order-supplier");
  supplierSelect.replaceChildren();
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Select a supplier";
  supplierSelect.appendChild(placeholder);
  suppliers.forEach((supplier) => {
    const option = document.createElement("option");
    option.value = supplier.id;
    option.textContent = supplier.name + " (" + supplier.supplierCode + ")";
    supplierSelect.appendChild(option);
  });
  supplierSelect.value = order ? order.supplierId : "";
  document.getElementById("purchase-order-date").value = order
    ? order.orderDate
    : localDateValue(new Date());
  document.getElementById("purchase-order-delivery-date").value = order
    ? order.expectedDeliveryDate
    : "";
  document.getElementById("purchase-order-notes").value = order ? order.notes : "";
  setPurchaseOrderCurrency(order ? order.currency : "AED");
  const statusSelect = document.getElementById("purchase-order-status");
  statusSelect.replaceChildren();
  if (order) {
    allowedPurchaseOrderStatuses(order).forEach((status) => {
      const option = document.createElement("option");
      option.value = status;
      option.textContent = status;
      statusSelect.appendChild(option);
    });
    statusSelect.value = order.status;
  }
  const itemContainer = document.getElementById("purchase-order-items");
  itemContainer.replaceChildren();
  (order ? order.items : [{}]).forEach((item) => addPurchaseOrderItem(item));
  if (order && !suppliers.some((supplier) => supplier.id === order.supplierId)) {
    const missingSupplier = document.createElement("option");
    missingSupplier.value = order.supplierId;
    missingSupplier.textContent = "Supplier not found";
    supplierSelect.appendChild(missingSupplier);
    supplierSelect.value = order.supplierId;
  }
  updatePurchaseOrderTotals();
  updatePurchaseOrderFormState();
  purchaseOrderDialog.showModal();
}

function purchaseOrderLpoDate(value) {
  if (!value) return "—";
  const date = new Date(value + "T00:00:00");
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    }).format(date);
}

function purchaseOrderLpoAmount(value) {
  return new Intl.NumberFormat("en", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(Number(value));
}

function appendLpoAddressLines(element, address, fallback) {
  const lines = String(address || "").split(/\r?\n|,\s*/).map((line) => line.trim()).filter(Boolean);
  element.replaceChildren();
  (lines.length ? lines : [fallback]).forEach((value) => {
    const line = document.createElement("div");
    line.textContent = value;
    element.appendChild(line);
  });
}

function printPurchaseOrderLpo(orderId) {
  const order = purchaseOrders.find((item) => item.id === orderId);
  if (!order || !["Approved", "Ordered", "Partially received", "Received"].includes(order.status)) {
    showToast("Only approved purchase orders can be printed as an LPO.");
    return;
  }
  const supplier = suppliers.find((item) => item.id === order.supplierId);
  if (!supplier) {
    showToast("The supplier for this purchase order could not be found.");
    return;
  }

  document.getElementById("lpo-company-name").textContent = companySettings.companyName;
  appendLpoAddressLines(
    document.getElementById("lpo-company-address"),
    companySettings.address,
    "Company address not provided"
  );
  const logo = document.getElementById("lpo-company-logo");
  logo.hidden = !companySettings.logoDataUrl;
  logo.src = companySettings.logoDataUrl || "";
  document.getElementById("lpo-number").textContent = order.poNumber;
  document.getElementById("lpo-supplier-name").textContent = supplier.name;
  appendLpoAddressLines(
    document.getElementById("lpo-supplier-address"),
    [supplier.streetAddress, supplier.city, supplier.country].filter(Boolean).join(", "),
    "Supplier address not provided"
  );
  document.getElementById("lpo-supplier-vat").textContent =
    supplier.vatRegistrationNumber ? "VAT: " + supplier.vatRegistrationNumber : "";
  document.getElementById("lpo-company-vat").textContent =
    companySettings.vatTrn ? "VAT: " + companySettings.vatTrn : "";
  document.getElementById("lpo-ship-to-name").textContent = companySettings.companyName;
  appendLpoAddressLines(
    document.getElementById("lpo-ship-to-address"),
    companySettings.address,
    "Company address not provided"
  );
  document.getElementById("lpo-order-date").textContent = purchaseOrderLpoDate(order.orderDate);
  document.getElementById("lpo-delivery-date").textContent =
    order.expectedDeliveryDate ? purchaseOrderLpoDate(order.expectedDeliveryDate) : "To be agreed";
  document.getElementById("lpo-authorized-company").textContent = companySettings.companyName;
  const itemRows = document.getElementById("lpo-item-rows");
  itemRows.replaceChildren();
  document.querySelector(".lpo-table").classList.toggle("lpo-table--single-item", order.items.length === 1);
  order.items.forEach((item, index) => {
    const row = document.createElement("tr");
    [
      String(index + 1),
      item.description,
      expenseCategoryLabel(item.mainCategory, item.category),
      Number(item.quantity).toLocaleString("en", { maximumFractionDigits: 3 }),
      purchaseOrderLpoAmount(item.unitPrice),
      purchaseOrderLpoAmount(purchaseOrderItemTotal(item))
    ].forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });
    itemRows.appendChild(row);
  });
  document.getElementById("lpo-total").textContent = formatOrderMoney(order.totalAmount, order.currency);
  document.getElementById("lpo-notes").textContent = order.notes;
  document.getElementById("lpo-notes-section").hidden = !order.notes;

  document.body.classList.add("printing-lpo");
  window.addEventListener("afterprint", () => document.body.classList.remove("printing-lpo"), { once: true });
  window.print();
}

function setDirectPurchaseCurrency(currency) {
  const select = document.getElementById("direct-purchase-currency");
  const code = String(currency || "AED").toUpperCase();
  if (!Array.from(select.options).some((option) => option.value === code)) {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = code;
    select.appendChild(option);
  }
  select.value = code;
}

function updateDirectPurchaseTotals() {
  const currency = document.getElementById("direct-purchase-currency").value || "AED";
  const rows = Array.from(document.querySelectorAll("#direct-purchase-items .direct-purchase-item-row"));
  let total = 0;
  rows.forEach((row) => {
    const quantity = Number(row.querySelector('[data-direct-item-field="quantity"]').value);
    const unitPrice = Number(row.querySelector('[data-direct-item-field="unitPrice"]').value);
    const lineTotal = Number.isFinite(quantity) && quantity > 0
      && Number.isFinite(unitPrice) && unitPrice >= 0
      ? roundMoney(quantity * unitPrice)
      : 0;
    total += lineTotal;
    row.querySelector(".po-line-total").textContent = formatOrderMoney(lineTotal, currency);
  });
  document.getElementById("direct-purchase-total").textContent =
    formatOrderMoney(roundMoney(total), currency);
}

function addDirectPurchaseItem(item) {
  const container = document.getElementById("direct-purchase-items");
  if (container.querySelectorAll(".direct-purchase-item-row").length >= 100) {
    showToast("A direct purchase can have up to 100 line items.");
    return;
  }
  const row = document.createElement("div");
  row.className = "direct-purchase-item-row";
  const mainCategory = document.createElement("select");
  mainCategory.className = "form-input";
  mainCategory.required = true;
  mainCategory.setAttribute("aria-label", "Main category");
  mainCategory.dataset.directItemField = "mainCategory";
  const category = document.createElement("select");
  category.className = "form-input";
  category.required = true;
  category.setAttribute("aria-label", "Expense line item");
  category.dataset.directItemField = "category";
  populateExpenseCategorySelect(
    mainCategory,
    category,
    item && item.mainCategory ? item.mainCategory : "",
    item && item.category ? item.category : ""
  );
  const description = document.createElement("input");
  description.className = "form-input";
  description.type = "text";
  description.maxLength = 200;
  description.required = true;
  description.placeholder = "Item or service";
  description.setAttribute("aria-label", "Line item description");
  description.dataset.directItemField = "description";
  description.value = item && item.description !== undefined ? item.description : "";
  const quantity = document.createElement("input");
  quantity.className = "form-input";
  quantity.type = "number";
  quantity.min = "0.001";
  quantity.max = "99999999999.999";
  quantity.step = "0.001";
  quantity.required = true;
  quantity.value = item && item.quantity !== undefined ? String(item.quantity) : "1";
  quantity.setAttribute("aria-label", "Quantity");
  quantity.dataset.directItemField = "quantity";
  const unitPrice = document.createElement("input");
  unitPrice.className = "form-input";
  unitPrice.type = "number";
  unitPrice.min = "0";
  unitPrice.max = "999999999999.99";
  unitPrice.step = "0.01";
  unitPrice.required = true;
  unitPrice.value = item && item.unitPrice !== undefined ? String(item.unitPrice) : "0";
  unitPrice.setAttribute("aria-label", "Rate");
  unitPrice.dataset.directItemField = "unitPrice";
  const lineTotal = document.createElement("span");
  lineTotal.className = "po-line-total";
  lineTotal.textContent = formatOrderMoney(
    item && item.lineTotal !== undefined ? item.lineTotal : 0,
    document.getElementById("direct-purchase-currency").value
  );
  const remove = document.createElement("button");
  remove.className = "po-remove-item";
  remove.type = "button";
  remove.textContent = "×";
  remove.setAttribute("aria-label", "Remove line item");
  row.append(mainCategory, category, description, quantity, unitPrice, lineTotal, remove);
  container.appendChild(row);
}

function openDirectPurchaseDialog(purchase, supplierId) {
  if (!canManageSuppliers()) {
    showToast("Your account can view direct purchases but cannot record or edit them.");
    return;
  }
  if (suppliers.length === 0) {
    showToast("Add a supplier before recording a direct purchase.");
    return;
  }
  const form = document.getElementById("direct-purchase-form");
  form.reset();
  form.querySelectorAll("input, select, textarea, button")
    .forEach((control) => { control.disabled = false; });
  document.getElementById("save-direct-purchase").hidden = false;
  document.getElementById("cancel-direct-purchase").textContent = "Cancel";
  editingDirectPurchaseId = purchase ? purchase.id : null;
  const linkedInvoice = purchase
    ? invoices.find((invoice) => invoice.directPurchaseId === purchase.id)
    : null;
  const cashPayment = purchase ? pettyCashPaymentForDirectPurchase(purchase) : null;
  document.getElementById("direct-purchase-dialog-title").textContent =
    purchase ? cashPayment ? "Direct purchase" : "Edit direct purchase" : "Record direct purchase";
  document.getElementById("direct-purchase-help").textContent = cashPayment
    ? "This purchase is linked to a petty cash payment dated " + purchaseOrderDateLabel(cashPayment.transactionDate) + ". Its details are read-only."
    : linkedInvoice
      ? "This purchase has a linked invoice. Supplier and currency are locked to keep the records matched."
      : "Use this for a purchase made without a PO. Avoid recording the same purchase again in monthly spend.";
  const supplierSelect = document.getElementById("direct-purchase-supplier");
  supplierSelect.replaceChildren();
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Select a supplier";
  supplierSelect.appendChild(placeholder);
  suppliers.forEach((supplier) => {
    const option = document.createElement("option");
    option.value = supplier.id;
    option.textContent = supplier.name + " (" + supplier.supplierCode + ")";
    supplierSelect.appendChild(option);
  });
  const selectedSupplierId = purchase ? purchase.supplierId : supplierId || "";
  supplierSelect.value = selectedSupplierId;
  supplierSelect.disabled = !!linkedInvoice;
  if (selectedSupplierId && !suppliers.some((supplier) => supplier.id === selectedSupplierId)) {
    const missingSupplier = document.createElement("option");
    missingSupplier.value = selectedSupplierId;
    missingSupplier.textContent = "Supplier not found";
    supplierSelect.appendChild(missingSupplier);
    supplierSelect.value = selectedSupplierId;
  }
  const today = localDateValue(new Date());
  const dateInput = document.getElementById("direct-purchase-date");
  dateInput.max = today;
  dateInput.value = purchase ? purchase.purchaseDate : today;
  document.getElementById("direct-purchase-invoice-number").value =
    linkedInvoice ? linkedInvoice.invoiceNumber : purchase ? purchase.invoiceNumber : "";
  document.getElementById("direct-purchase-invoice-number").disabled = !!linkedInvoice;
  document.getElementById("direct-purchase-reference").value = purchase ? purchase.reference : "";
  document.getElementById("direct-purchase-notes").value = purchase ? purchase.notes : "";
  const supplier = suppliers.find((item) => item.id === selectedSupplierId);
  setDirectPurchaseCurrency(purchase ? purchase.currency : supplier ? supplier.currency : "AED");
  document.getElementById("direct-purchase-currency").disabled = !!linkedInvoice;
  const itemContainer = document.getElementById("direct-purchase-items");
  itemContainer.replaceChildren();
  (purchase ? purchase.items : [{}]).forEach(addDirectPurchaseItem);
  updateDirectPurchaseTotals();
  if (cashPayment) {
    form.querySelectorAll("input, select, textarea, #add-direct-purchase-item, .po-remove-item")
      .forEach((control) => { control.disabled = true; });
    document.getElementById("save-direct-purchase").hidden = true;
    document.getElementById("cancel-direct-purchase").textContent = "Close";
  } else {
    document.getElementById("save-direct-purchase").hidden = false;
    document.getElementById("cancel-direct-purchase").textContent = "Cancel";
  }
  directPurchaseDialog.showModal();
}

function setInvoiceCurrency(currency) {
  const select = document.getElementById("invoice-currency");
  const code = String(currency || "AED").toUpperCase();
  if (!Array.from(select.options).some((option) => option.value === code)) {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = code;
    select.appendChild(option);
  }
  select.value = code;
}

function refreshInvoicePurchaseOrders(supplierId, selectedOrderId) {
  const select = document.getElementById("invoice-purchase-order");
  select.replaceChildren();
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Not linked to a PO";
  select.appendChild(placeholder);
  purchaseOrders.filter((order) =>
    order.supplierId === supplierId
    && (order.status !== "Cancelled" || order.id === selectedOrderId)
  ).forEach((order) => {
    const option = document.createElement("option");
    option.value = order.id;
    option.textContent = order.poNumber + (order.status === "Cancelled" ? " (Cancelled)" : "");
    select.appendChild(option);
  });
  select.value = selectedOrderId || "";
}

function splitVatInclusiveTotal(total) {
  const subtotal = roundMoney(total / 1.05);
  return { subtotal, vatAmount: roundMoney(total - subtotal) };
}

function updateInvoiceTotals() {
  const currency = document.getElementById("invoice-currency").value || "AED";
  const amount = Number(document.getElementById("invoice-subtotal").value);
  const vatInput = document.getElementById("invoice-vat-amount");
  let total;
  if (document.getElementById("invoice-vat-treatment").value === "included_5") {
    const gross = Number.isFinite(amount) && amount >= 0 ? amount : 0;
    const amounts = splitVatInclusiveTotal(gross);
    vatInput.value = amounts.vatAmount.toFixed(2);
    total = roundMoney(gross);
  } else {
    const vatAmount = Number(vatInput.value);
    total = roundMoney(
      (Number.isFinite(amount) && amount >= 0 ? amount : 0)
      + (Number.isFinite(vatAmount) && vatAmount >= 0 ? vatAmount : 0)
    );
  }
  document.getElementById("invoice-total").textContent = formatOrderMoney(total, currency);
}

function updateInvoiceVatTreatment(previousMode) {
  const treatment = document.getElementById("invoice-vat-treatment");
  const mode = treatment.value;
  const amountInput = document.getElementById("invoice-subtotal");
  const vatInput = document.getElementById("invoice-vat-amount");
  if (previousMode !== mode) {
    const amount = Number(amountInput.value);
    const vatAmount = Number(vatInput.value);
    if (mode === "included_5" && Number.isFinite(amount) && amount >= 0
      && Number.isFinite(vatAmount) && vatAmount >= 0) {
      amountInput.value = roundMoney(amount + vatAmount).toFixed(2);
    } else if (mode === "separate" && previousMode === "included_5"
      && Number.isFinite(amount) && amount >= 0) {
      const amounts = splitVatInclusiveTotal(amount);
      amountInput.value = amounts.subtotal.toFixed(2);
      vatInput.value = amounts.vatAmount.toFixed(2);
    }
  }
  document.getElementById("invoice-subtotal-label").textContent =
    mode === "included_5" ? "Invoice total including VAT *" : "Amount before VAT *";
  vatInput.readOnly = mode === "included_5";
  document.getElementById("invoice-vat-treatment-help").textContent =
    mode === "included_5"
      ? "Enter the invoice total with 5% VAT already included; the VAT amount is separated automatically."
      : "Enter the amount before VAT and the VAT amount shown on the invoice.";
  treatment.dataset.previousMode = mode;
  updateInvoiceTotals();
}

function openInvoiceDialog(invoice, directPurchase) {
  if (!invoice && !canManageSuppliers()) {
    showToast("Your account can view invoices but cannot record them.");
    return;
  }
  if (!invoice && suppliers.length === 0) {
    showToast("Add a supplier before recording an invoice.");
    return;
  }
  const form = document.getElementById("invoice-form");
  form.reset();
  editingInvoiceId = invoice ? invoice.id : null;
  const linkedPurchase = directPurchase || (invoice && invoice.directPurchaseId
    ? directPurchases.find((item) => item.id === invoice.directPurchaseId)
    : null);
  const pettyCashPayment = invoice
    ? pettyCashPaymentForInvoice(invoice)
      || (linkedPurchase && pettyCashPaymentForDirectPurchase(linkedPurchase))
    : null;
  const directPurchaseId = invoice
    ? invoice.directPurchaseId
    : linkedPurchase ? linkedPurchase.id : "";
  document.getElementById("invoice-dialog-title").textContent =
    invoice
      ? "Invoice " + invoice.invoiceNumber
      : linkedPurchase ? "Track direct purchase invoice" : "Record supplier invoice";
  document.getElementById("invoice-direct-purchase-id").value = directPurchaseId;
  const supplierSelect = document.getElementById("invoice-supplier");
  supplierSelect.replaceChildren();
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Select a supplier";
  supplierSelect.appendChild(placeholder);
  suppliers.forEach((supplier) => {
    const option = document.createElement("option");
    option.value = supplier.id;
    option.textContent = supplier.name + " (" + supplier.supplierCode + ")";
    supplierSelect.appendChild(option);
  });
  supplierSelect.value = invoice
    ? invoice.supplierId
    : linkedPurchase ? linkedPurchase.supplierId : "";
  document.getElementById("invoice-number").value =
    invoice ? invoice.invoiceNumber : linkedPurchase ? linkedPurchase.invoiceNumber : "";
  document.getElementById("invoice-date").value = invoice
    ? invoice.invoiceDate
    : linkedPurchase ? linkedPurchase.purchaseDate : localDateValue(new Date());
  document.getElementById("invoice-due-date").value = invoice ? invoice.dueDate : "";
  document.getElementById("invoice-subtotal").value = invoice
    ? invoice.subtotal.toFixed(2)
    : linkedPurchase ? linkedPurchase.totalAmount.toFixed(2) : "0.00";
  document.getElementById("invoice-vat-amount").value = invoice ? invoice.vatAmount.toFixed(2) : "0.00";
  const vatTreatment = document.getElementById("invoice-vat-treatment");
  vatTreatment.value = "separate";
  vatTreatment.dataset.previousMode = "separate";
  updateInvoiceVatTreatment("separate");
  const linkedPurchaseSummary = document.getElementById("invoice-linked-purchase-summary");
  const linkedPurchaseItems = document.getElementById("invoice-linked-purchase-items");
  linkedPurchaseItems.replaceChildren();
  if (linkedPurchase) {
    linkedPurchase.items.forEach((item) => {
      const line = document.createElement("div");
      line.className = "invoice-linked-purchase-item";
      const description = document.createElement("span");
      description.textContent = item.description + " × " + item.quantity + " · "
        + expenseCategoryLabel(item.mainCategory, item.category);
      const amount = document.createElement("span");
      amount.textContent = formatOrderMoney(item.lineTotal, linkedPurchase.currency);
      line.append(description, amount);
      linkedPurchaseItems.appendChild(line);
    });
  }
  linkedPurchaseSummary.hidden = !linkedPurchase;
  document.getElementById("invoice-reference").value = invoice
    ? invoice.reference
    : linkedPurchase ? linkedPurchase.reference : "";
  document.getElementById("invoice-notes").value = invoice ? invoice.notes : "";
  setInvoiceCurrency(invoice
    ? invoice.currency
    : linkedPurchase
      ? linkedPurchase.currency
      : (suppliers.find((item) => item.id === supplierSelect.value) || {}).currency || "AED");
  refreshInvoicePurchaseOrders(supplierSelect.value, invoice ? invoice.purchaseOrderId : "");
  const purchaseOrderSelect = document.getElementById("invoice-purchase-order");
  purchaseOrderSelect.disabled = !!directPurchaseId;
  document.getElementById("invoice-status-field").hidden = !invoice;
  document.getElementById("invoice-status").value = invoice ? invoice.status : "Received";
  document.getElementById("invoice-help").textContent = pettyCashPayment
    ? invoice && pettyCashPayment.sourceInvoiceId === invoice.id
      ? "Paid from petty cash on " + purchaseOrderDateLabel(pettyCashPayment.transactionDate)
        + ". This invoice is linked to the cash transaction and is read-only."
      : "The linked direct purchase has a petty cash payment dated "
        + purchaseOrderDateLabel(pettyCashPayment.transactionDate)
        + ". Link that payment to this invoice; the invoice is read-only until linked."
    : linkedPurchase
    ? "Linked to the direct purchase dated " + purchaseOrderDateLabel(linkedPurchase.purchaseDate)
      + ". Purchase details are shown below and the amount is prefilled as a starting point. Confirm the amount against the invoice, then enter its invoice number, due date, and actual VAT. The linked invoice will not add to spending again."
    : "Enter the invoice amounts as shown. Choose whether VAT is separate or already included in the total.";
  const canEdit = canManageSuppliers() && !pettyCashPayment;
  document.querySelectorAll("#invoice-form .form-input").forEach((input) => {
    input.disabled = !canEdit;
  });
  supplierSelect.disabled = !canEdit || !!directPurchaseId;
  document.getElementById("invoice-currency").disabled = !canEdit || !!directPurchaseId;
  purchaseOrderSelect.disabled = !canEdit || !!directPurchaseId;
  document.getElementById("save-invoice").hidden = !canEdit;
  document.getElementById("cancel-invoice").textContent = canEdit ? "Cancel" : "Close";
  updateInvoiceTotals();
  invoiceDialog.showModal();
}

function renderAll() {
  applyCompanyBranding();
  renderDashboard();
  renderManagement();
  renderPurchaseOrders();
  renderRiskCompliance();
  renderContracts();
  renderDirectPurchases();
  renderInvoices();
  renderPettyCash();
  renderReports();
  document.getElementById("download-workspace-backup").disabled = !canManageSuppliers();
  document.getElementById("download-settings-backup").disabled = !canManageSuppliers();
}

function pageFromLocationHash() {
  const pageByHash = {
    "#supplier-management": "suppliers",
    "#performance": "performance",
    "#risk": "risk",
    "#contracts": "contracts",
    "#orders": "orders",
    "#direct-purchases": "direct-purchases",
    "#invoices": "invoices",
    "#petty-cash": "petty-cash",
    "#reports": "reports",
    "#settings": "settings"
  };
  return pageByHash[window.location.hash] || "overview";
}

function openSupplierDialog(mode, supplier) {
  if (mode !== "view" && !canManageSuppliers()) {
    showToast("Your account can view supplier records but cannot edit them.");
    return;
  }
  const form = document.getElementById("supplier-form");
  form.reset();
  editingSupplierId = mode === "edit" ? supplier.id : null;
  document.getElementById("dialog-title").textContent = mode === "edit" ? "Edit Supplier" : "Add New Supplier";
  document.getElementById("save-supplier-button").textContent = mode === "edit" ? "Save Changes" : "Save Supplier";
  setCategoryOptions(supplier ? supplier.category : "");
  if (supplier) {
    form.elements.name.value = supplier.name;
    form.elements.category.value = supplier.category;
    form.elements.industryType.value = supplier.industryType;
    form.elements.tradeName.value = supplier.tradeName;
    form.elements.contactPerson.value = supplier.contactPerson;
    form.elements.email.value = supplier.email;
    form.elements.phone.value = supplier.phone;
    form.elements.mobile.value = supplier.mobile;
    form.elements.streetAddress.value = supplier.streetAddress;
    form.elements.city.value = supplier.city;
    form.elements.country.value = supplier.country;
    form.elements.vatRegistrationNumber.value = supplier.vatRegistrationNumber;
    form.elements.paymentTerms.value = supplier.paymentTerms;
    form.elements.currency.value = supplier.currency;
    form.elements.internalNotes.value = supplier.internalNotes;
  }
  dialog.showModal();
}

function openMonthlySpendDialog() {
  const supplier = suppliers.find((item) => item.id === selectedSupplierId);
  if (!supplier) {
    showToast("Select a supplier before recording spend.");
    return;
  }
  if (!canManageSuppliers()) {
    showToast("Your account can view supplier records but cannot record spend.");
    return;
  }
  const form = document.getElementById("spend-form");
  form.reset();
  document.getElementById("spend-supplier-name").textContent = supplier.name;
  const selectedMonth = monthKey(new Date());
  form.elements.month.value = selectedMonth;
  form.elements.month.max = selectedMonth;
  const existing = monthlySpendEntries.find((entry) =>
    entry.supplierId === supplier.id && entry.month === selectedMonth
  );
  const entryCurrency = existing ? existing.currency : supplier.currency;
  document.getElementById("spend-amount-label").textContent = "Amount (" + entryCurrency + ") *";
  form.elements.amount.dataset.currency = entryCurrency;
  if (existing) form.elements.amount.value = String(existing.amount);
  spendDialog.showModal();
}

function showSupplierProfile(supplier) {
  const details = document.getElementById("profile-details");
  details.replaceChildren();
  [
    ["Supplier code", supplier.supplierCode],
    ["Company name", supplier.name],
    ["Trade name", supplier.tradeName],
    ["Category", supplier.category],
    ["Industry / type name", supplier.industryType],
    ["Contact person", supplier.contactPerson],
    ["Email", supplier.email],
    ["Telephone", supplier.phone],
    ["Mobile number", supplier.mobile],
    ["Street address", supplier.streetAddress],
    ["City", supplier.city],
    ["Country", supplier.country],
    ["VAT registration number", supplier.vatRegistrationNumber],
    ["Payment terms", supplier.paymentTerms],
    ["Currency", supplier.currency],
    ["Internal notes", supplier.internalNotes],
    ["Status", supplier.status],
    ["Annual spend", supplierAnnualSpend(supplier)],
    ["Risk level", supplier.risk]
  ].forEach(([label, value]) => {
    const item = document.createElement("div");
    item.className = "profile-item";
    const term = document.createElement("dt");
    term.textContent = label;
    const description = document.createElement("dd");
    description.textContent = value || "Not provided";
    item.append(term, description);
    details.appendChild(item);
  });
  profileDialog.showModal();
}

async function persistSupplier(supplier, isNew) {
  if (dataMode === "local") {
    if (isNew) suppliers.unshift(supplier);
    else suppliers = suppliers.map((item) => item.id === supplier.id ? supplier : item);
    return saveLocalSuppliers();
  }
  const request = isNew
    ? supabaseClient.from("suppliers").insert(toDatabaseSupplier(supplier)).select().single()
    : supabaseClient.from("suppliers").update(toDatabaseSupplier(supplier)).eq("id", supplier.id).select().single();
  const { data, error } = await request;
  if (error) throw error;
  const saved = mapDatabaseSupplier(data, 0);
  if (isNew) suppliers.unshift(saved);
  else suppliers = suppliers.map((item) => item.id === saved.id ? saved : item);
  return true;
}

function csvCell(value) {
  return '"' + String(value == null ? "" : value).replace(/"/g, '""') + '"';
}

async function importSuppliers(file) {
  if (!window.XLSX) throw new Error("The Excel import tool could not load. Check your internet connection and try again.");
  const workbook = window.XLSX.read(await file.arrayBuffer(), { type: "array" });
  const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
  if (!firstSheet) throw new Error("The selected file does not contain a worksheet.");
  const sourceRows = window.XLSX.utils.sheet_to_json(firstSheet, { defval: "" });
  const normalizeHeader = (value) => String(value).toLowerCase().replace(/[^a-z0-9]/g, "");
  const imported = [];
  let invalidRows = 0;
  sourceRows.forEach((source, index) => {
    const values = {};
    Object.keys(source).forEach((key) => { values[normalizeHeader(key)] = source[key]; });
    const read = (...keys) => {
      const key = keys.find((candidate) => values[candidate] !== undefined);
      return key === undefined ? "" : String(values[key]).trim();
    };
    const name = read("companyname", "name", "suppliername");
    const industryType = read("industrytypename", "industrytype");
    const category = read("suppliercategory", "category") || (industryType ? "Other" : "");
    if (!name || !category) {
      invalidRows += 1;
      return;
    }
    if (category === "Other" && !industryType) {
      invalidRows += 1;
      return;
    }
    const status = read("status") || "Active";
    if (!["Active", "Inactive", "In review", "Pending"].includes(status)) {
      invalidRows += 1;
      return;
    }
    const supplierCode = read("suppliercode", "code") || "SUP-" + String(suppliers.length + imported.length + 1).padStart(4, "0");
    imported.push(normalizeSupplier({
      id: makeLocalId(),
      supplierCode,
      name,
      tradeName: read("tradename"),
      category,
      industryType,
      contactPerson: read("contactperson", "contact"),
      email: read("businessemailaddress", "businessemail", "email"),
      phone: read("telephone", "phone"),
      mobile: read("mobilenumber", "mobile"),
      streetAddress: read("streetaddress", "address"),
      city: read("city"),
      country: read("country") || "Qatar",
      vatRegistrationNumber: read("vatregistrationnumber", "vatnumber"),
      paymentTerms: read("paymentterms") || "30 Days",
      currency: read("currency") || "AED",
      internalNotes: read("internalnotes", "notes"),
      status,
      spend: 0,
      risk: "Low",
      updated: "Just now"
    }, index));
  });
  if (imported.length === 0) throw new Error("No valid rows found. Each row needs a company name and either a supplier category or an industry/type name. If the category is Other, include the industry/type name.");
  const existingCodes = new Set(suppliers.map((supplier) => supplier.supplierCode.toLowerCase()));
  const unique = imported.filter((supplier) => {
    const key = supplier.supplierCode.toLowerCase();
    if (existingCodes.has(key)) return false;
    existingCodes.add(key);
    return true;
  });
  if (unique.length === 0) throw new Error("All supplier codes in this file already exist.");
  if (dataMode === "cloud") {
    const { data, error } = await supabaseClient.from("suppliers").insert(unique.map(toDatabaseSupplier)).select();
    if (error) throw error;
    suppliers = data.map(mapDatabaseSupplier);
  } else {
    suppliers = unique.concat(suppliers);
    if (!saveLocalSuppliers()) return;
  }
  renderAll();
  const invalidMessage = invalidRows ? " " + invalidRows + " invalid row" + (invalidRows === 1 ? " was" : "s were") + " skipped." : "";
  showToast(unique.length + " supplier" + (unique.length === 1 ? "" : "s") + " imported. Existing supplier codes were skipped." + invalidMessage);
}

function downloadExcelTemplate() {
  if (!window.XLSX) {
    showToast("The Excel template tool could not load. Check your internet connection and try again.");
    return;
  }
  const headings = [
    "Supplier Code", "Company Name", "Trade Name", "Supplier Category", "Industry / Type Name",
    "Contact Person", "Business Email Address", "Telephone", "Mobile Number",
    "Street Address", "City", "Country", "VAT Registration Number",
    "Payment Terms", "Currency", "Internal Notes", "Status"
  ];
  const sheet = window.XLSX.utils.aoa_to_sheet([headings]);
  const workbook = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(workbook, sheet, "Suppliers");
  window.XLSX.writeFile(workbook, "supplier-template.xlsx");
  showToast("Excel template downloaded.");
}

function reportDownloadDate() {
  return localDateValue(new Date());
}

function initializePettyCashReportRange() {
  const fromInput = document.getElementById("petty-cash-report-from");
  const toInput = document.getElementById("petty-cash-report-to");
  if (fromInput.value && toInput.value) return;
  const today = new Date();
  const firstOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  if (!fromInput.value) fromInput.value = localDateValue(firstOfMonth);
  if (!toInput.value) toInput.value = localDateValue(today);
  toInput.max = localDateValue(today);
}

function pettyCashReportRange() {
  const fromDate = document.getElementById("petty-cash-report-from").value;
  const toDate = document.getElementById("petty-cash-report-to").value;
  if (!isValidDateOnly(fromDate) || !isValidDateOnly(toDate)) {
    throw new Error("Choose both a from date and a to date.");
  }
  if (fromDate > toDate) {
    throw new Error("The from date cannot be after the to date.");
  }
  return { fromDate, toDate };
}

function buildPettyCashReportData(period, toDate) {
  let startDate;
  let endDate;
  if (typeof period === "string" && typeof toDate === "string") {
    startDate = period;
    endDate = toDate;
  } else {
    const months = monthRange(period);
    startDate = months[0] + "-01";
    const lastMonth = months[months.length - 1];
    const [year, month] = lastMonth.split("-").map(Number);
    endDate = localDateValue(new Date(year, month, 0));
  }
  const transactions = pettyCashTransactions.filter((transaction) =>
    transaction.transactionDate >= startDate && transaction.transactionDate <= endDate
  ).sort((left, right) =>
    left.transactionDate.localeCompare(right.transactionDate)
    || pettyCashTransactionTypeLabel(left.type).localeCompare(pettyCashTransactionTypeLabel(right.type))
  );
  const transactionRows = transactions.map((transaction) => [
    transaction.transactionDate,
    pettyCashTransactionTypeLabel(transaction.type),
    transaction.type === "expense" ? transaction.payee : "",
    transaction.type === "expense"
      ? transaction.description
      : transaction.type === "opening_balance" ? "Starting cash balance" : "Cash added to fund",
    transaction.type === "expense"
      ? expenseCategoryLabel(transaction.mainCategory, transaction.category)
      : "",
    transaction.paymentMethod,
    transaction.currency,
    transaction.amount,
    transaction.status,
    transaction.reference,
    transaction.notes
  ]);
  const reconciliationRows = pettyCashReconciliations.filter((reconciliation) =>
    reconciliation.reconciliationDate >= startDate && reconciliation.reconciliationDate <= endDate
  ).sort((left, right) =>
    left.reconciliationDate.localeCompare(right.reconciliationDate)
  ).map((reconciliation) => [
    reconciliation.reconciliationDate,
    reconciliation.currency,
    reconciliation.expectedCash,
    reconciliation.countedCash,
    reconciliation.variance,
    pettyCashVarianceLabel(reconciliation.variance, reconciliation.currency),
    pettyCashDenominationSummary(reconciliation.denominationCounts),
    reconciliation.notes
  ]);
  return { transactions, transactionRows, reconciliationRows };
}

function renderPettyCashReport() {
  initializePettyCashReportRange();
  let range;
  try {
    range = pettyCashReportRange();
  } catch (error) {
    showToast(error.message);
    return;
  }
  const reportData = buildPettyCashReportData(range.fromDate, range.toDate);
  renderReportRows("petty-cash-report-rows", "petty-cash-report-count",
    reportData.transactionRows.slice().reverse(), 11, "transactions", [
      (value) => purchaseOrderDateLabel(value), null, null, null, null, null, null,
      (value, row) => formatOrderMoney(Number(value), row[6]), null, null, null
    ]);
  renderReportRows("petty-cash-report-reconciliation-rows", "petty-cash-report-reconciliation-count",
    reportData.reconciliationRows.slice().reverse(), 8, "reconciliations", [
      (value) => purchaseOrderDateLabel(value), null,
      (value, row) => formatOrderMoney(Number(value), row[1]),
      (value, row) => formatOrderMoney(Number(value), row[1]),
      (value, row) => formatOrderMoney(Number(value), row[1]), null, null, null
    ]);
  document.getElementById("download-petty-cash-report").disabled = !pettyCashDataReady;
}

function downloadPettyCashReport() {
  if (!pettyCashDataReady) {
    showToast("Petty Cash data is unavailable. Refresh after the shared database setup is checked.");
    return;
  }
  let range;
  try {
    range = pettyCashReportRange();
  } catch (error) {
    showToast(error.message);
    return;
  }
  if (!window.XLSX) {
    showToast("The Excel report tool could not load. Check your internet connection and try again.");
    return;
  }
  const data = buildPettyCashReportData(range.fromDate, range.toDate);
  const workbook = window.XLSX.utils.book_new();
  appendReportSheet(workbook, window.XLSX, "Petty Cash",
    ["Date", "Type", "Payee", "Description", "Main Category / Expense Line Item", "Payment method", "Currency", "Amount", "Status", "Reference", "Notes"],
    data.transactionRows);
  appendReportSheet(workbook, window.XLSX, "Cash Reconciliations",
    ["Date", "Currency", "Expected cash", "Cash counted", "Variance", "Result", "Denomination count", "Notes"],
    data.reconciliationRows);
  window.XLSX.writeFile(
    workbook,
    "vendora-petty-cash-report-" + range.fromDate + "-to-" + range.toDate + ".xlsx"
  );
  showToast("Petty Cash Excel report downloaded.");
}

function buildReportsData(period) {
  const months = monthRange(period);
  const monthSet = new Set(months);
  const monthlyRows = monthlySpendEntries.filter((entry) => monthSet.has(entry.month)).map((entry) => {
    const supplier = suppliers.find((item) => item.id === entry.supplierId);
    return [
      entry.month,
      supplier ? supplier.name : "Supplier not found",
      supplier ? supplierCategoryName(supplier) : "Uncategorized",
      "Monthly spend",
      entry.currency,
      entry.amount,
      ""
    ];
  });
  const periodPurchases = directPurchases.filter((purchase) => monthSet.has(purchase.purchaseDate.slice(0, 7)));
  const directSpendRows = periodPurchases.flatMap((purchase) => {
    const supplier = suppliers.find((item) => item.id === purchase.supplierId);
    return purchase.items.map((item) => [
      purchase.purchaseDate.slice(0, 7),
      supplier ? supplier.name : "Supplier not found",
      expenseCategoryLabel(item.mainCategory, item.category),
      "Direct purchase",
      purchase.currency,
      item.lineTotal,
      pettyCashPaymentForDirectPurchase(purchase) ? "Cash · Petty Cash" : ""
    ]);
  });
  const pettyCashReport = buildPettyCashReportData(period);
  const periodPettyCashTransactions = pettyCashReport.transactions;
  const activePettyCashExpenses = periodPettyCashTransactions.filter((transaction) =>
    transaction.type === "expense" && transaction.status === "Active"
      && !transaction.sourceDirectPurchaseId
  );
  const pettySpendRows = activePettyCashExpenses.map((transaction) => {
    const supplier = suppliers.find((item) => item.id === transaction.supplierId);
    return [
      transaction.transactionDate.slice(0, 7),
      supplier ? supplier.name : transaction.payee || "Unassigned payee",
      expenseCategoryLabel(transaction.mainCategory, transaction.category),
      "Petty cash",
      transaction.currency,
      transaction.amount,
      transaction.paymentMethod
    ];
  });
  const spendRows = monthlyRows.concat(directSpendRows, pettySpendRows).sort((left, right) =>
    left[0].localeCompare(right[0])
    || left[1].localeCompare(right[1])
    || left[2].localeCompare(right[2])
    || left[3].localeCompare(right[3])
  );
  const directRows = periodPurchases.map((purchase) => {
    const supplier = suppliers.find((item) => item.id === purchase.supplierId);
    const linkedInvoice = invoices.find((invoice) => invoice.directPurchaseId === purchase.id);
    return [
      purchase.purchaseDate,
      supplier ? supplier.name : "Supplier not found",
      purchase.items.map((item) => item.description).join("; "),
      Array.from(new Set(purchase.items.map((item) =>
        expenseCategoryLabel(item.mainCategory, item.category)
      ))).join(", "),
      linkedInvoice ? linkedInvoice.invoiceNumber : purchase.invoiceNumber,
      linkedInvoice ? linkedInvoice.vatAmount : null,
      purchase.reference,
      purchase.currency,
      purchase.totalAmount,
      pettyCashPaymentForDirectPurchase(purchase) ? "Paid from petty cash" : "—"
    ];
  }).sort((left, right) => left[0].localeCompare(right[0]) || left[1].localeCompare(right[1]));
  const periodInvoices = invoices.filter((invoice) => monthSet.has(invoice.invoiceDate.slice(0, 7)));
  const invoiceRows = periodInvoices.map((invoice) => {
    const supplier = suppliers.find((item) => item.id === invoice.supplierId);
    const purchase = directPurchases.find((item) => item.id === invoice.directPurchaseId);
    const order = purchaseOrders.find((item) => item.id === invoice.purchaseOrderId);
    const reference = invoice.reference || (purchase && (purchase.reference || purchase.invoiceNumber))
      || (order && order.poNumber) || "";
    return [
      invoice.invoiceNumber,
      supplier ? supplier.name : "Supplier not found",
      invoice.invoiceDate,
      invoice.dueDate,
      reference,
      pettyCashPaymentForInvoice(invoice)
        ? "Paid · Petty Cash"
        : invoiceIsOverdue(invoice) ? "Overdue" : invoice.status,
      invoice.subtotal,
      invoice.vatAmount,
      invoice.currency,
      invoice.totalAmount
    ];
  }).sort((left, right) => left[2].localeCompare(right[2]) || left[0].localeCompare(right[0]));
  const periodOrders = purchaseOrders.filter((order) => monthSet.has(order.orderDate.slice(0, 7)));
  const orderRows = periodOrders.map((order) => {
    const supplier = suppliers.find((item) => item.id === order.supplierId);
    return [
      order.poNumber,
      supplier ? supplier.name : "Supplier not found",
      order.orderDate,
      order.expectedDeliveryDate,
      order.status,
      order.currency,
      order.totalAmount
    ];
  }).sort((left, right) => left[2].localeCompare(right[2]) || left[0].localeCompare(right[0]));
  const pettyCashRows = pettyCashReport.transactionRows;
  const reconciliationRows = pettyCashReport.reconciliationRows;
  const supplierSpend = new Map();
  monthlySpendEntries.filter((entry) => monthSet.has(entry.month)).forEach((entry) => {
    const key = entry.supplierId + "\u0000" + entry.currency;
    supplierSpend.set(key, (supplierSpend.get(key) || 0) + entry.amount);
  });
  periodPurchases.forEach((purchase) => purchase.items.forEach((item) => {
    const key = purchase.supplierId + "\u0000" + purchase.currency;
    supplierSpend.set(key, (supplierSpend.get(key) || 0) + item.lineTotal);
  }));
  activePettyCashExpenses.filter((transaction) =>
    transaction.supplierId && !transaction.sourceDirectPurchaseId
  ).forEach((transaction) => {
    const key = transaction.supplierId + "\u0000" + transaction.currency;
    supplierSpend.set(key, (supplierSpend.get(key) || 0) + transaction.amount);
  });
  const supplierRows = suppliers.flatMap((supplier) => {
    const prefix = supplier.id + "\u0000";
    const totals = Array.from(supplierSpend.entries())
      .filter(([key]) => key.startsWith(prefix))
      .map(([key, amount]) => [key.slice(prefix.length), roundMoney(amount)]);
    if (!totals.length) {
      return [[supplier.supplierCode, supplier.name, supplierCategoryName(supplier), supplier.status, supplier.risk, supplier.currency, 0]];
    }
    return totals.map(([currency, amount]) => [
      supplier.supplierCode, supplier.name, supplierCategoryName(supplier),
      supplier.status, supplier.risk, currency, amount
    ]);
  }).sort((left, right) => left[1].localeCompare(right[1]) || left[5].localeCompare(right[5]));
  const openInvoices = periodInvoices.filter((invoice) => !["Paid", "Voided"].includes(invoice.status));
  const startDate = new Intl.DateTimeFormat("en", { month: "short", year: "numeric" })
    .format(new Date(months[0] + "-01T00:00:00"));
  const endDate = new Intl.DateTimeFormat("en", { month: "short", year: "numeric" })
    .format(new Date(months[months.length - 1] + "-01T00:00:00"));
  return {
    label: startDate + " – " + endDate,
    spendRows,
    directRows,
    invoiceRows,
    orderRows,
    supplierRows,
    pettyCashRows,
    reconciliationRows,
    spendTotal: formatSpendTotals(spendRows.map((row) => ({ amount: row[5], currency: row[4] })), "AED"),
    openInvoiceTotal: formatSpendTotals(openInvoices.map((invoice) => ({
      amount: invoice.totalAmount,
      currency: invoice.currency
    })), "AED"),
    openInvoiceCount: openInvoices.length,
    directCount: periodPurchases.length,
    orderCount: periodOrders.length
  };
}

function renderReportRows(tbodyId, countId, rows, columnCount, label, formatters) {
  const tbody = document.getElementById(tbodyId);
  tbody.replaceChildren();
  if (!rows.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = columnCount;
    cell.className = "empty-state";
    cell.textContent = "No records for this period.";
    row.appendChild(cell);
    tbody.appendChild(row);
  } else {
    rows.forEach((values) => {
      const row = document.createElement("tr");
      values.forEach((value, index) => {
        const cell = document.createElement("td");
        const displayValue = value === null || value === undefined || value === "" ? "—" : value;
        cell.textContent = formatters[index]
          ? formatters[index](displayValue, values)
          : String(displayValue);
        row.appendChild(cell);
      });
      tbody.appendChild(row);
    });
  }
  document.getElementById(countId).textContent = "Showing " + rows.length + " " + label;
}

function renderReports() {
  const period = Number(document.getElementById("reports-period").value) === 12 ? 12 : 6;
  const data = buildReportsData(period);
  renderReportRows("report-spend-rows", "report-spend-count", data.spendRows, 7, "spend entries", [
    (value) => monthLabel(value) + " " + value.slice(0, 4), null, null, null, null,
    (value, row) => formatOrderMoney(Number(value), row[4]), null
  ]);
  renderReportRows("report-direct-rows", "report-direct-table-count", data.directRows, 10, "purchases", [
    null, null, null, null, null,
    (value, row) => value === "—" ? value : formatOrderMoney(Number(value), row[7]),
    null, null,
    (value, row) => formatOrderMoney(Number(value), row[7]), null
  ]);
  renderReportRows("report-invoice-rows", "report-invoice-count", data.invoiceRows, 10, "invoices", [
    null, null, null, null, null, null,
    (value, row) => formatOrderMoney(Number(value), row[8]),
    (value, row) => formatOrderMoney(Number(value), row[8]),
    null,
    (value, row) => formatOrderMoney(Number(value), row[8])
  ]);
  renderReportRows("report-order-rows", "report-order-table-count", data.orderRows, 7, "orders", [
    null, null, null, null, null, null,
    (value, row) => formatOrderMoney(Number(value), row[5])
  ]);
  renderReportRows("report-supplier-rows", "report-supplier-count", data.supplierRows, 7, "supplier rows", [
    null, null, null, null, null, null,
    (value, row) => formatOrderMoney(Number(value), row[5])
  ]);
  document.getElementById("report-spend-total").textContent = data.spendTotal;
  document.getElementById("report-direct-count").textContent = String(data.directCount);
  document.getElementById("report-open-invoices").textContent =
    data.openInvoiceTotal + (data.openInvoiceCount ? " · " + data.openInvoiceCount : "");
  document.getElementById("report-order-count").textContent = String(data.orderCount);
  document.getElementById("reports-print-period").textContent = "Reporting period: " + data.label;
  document.getElementById("reports-print-generated").textContent = "Generated: " + reportDownloadDate();
}

function appendReportSheet(workbook, XLSX, name, headers, rows) {
  const emptyRow = ["No records for this period", ...Array(headers.length - 1).fill("")];
  const sheet = XLSX.utils.aoa_to_sheet([headers, ...(rows.length ? rows : [emptyRow])]);
  XLSX.utils.book_append_sheet(workbook, sheet, name);
}

function downloadReportsWorkbook() {
  if (!window.XLSX) {
    showToast("The Excel report tool could not load. Check your internet connection and try again.");
    return;
  }
  const period = Number(document.getElementById("reports-period").value) === 12 ? 12 : 6;
  const data = buildReportsData(period);
  const workbook = window.XLSX.utils.book_new();
  appendReportSheet(workbook, window.XLSX, "Monthly Spend",
    ["Month", "Supplier / payee", "Main Category / Expense Line Item", "Source", "Currency", "Amount", "Payment method"], data.spendRows);
  appendReportSheet(workbook, window.XLSX, "Direct Purchases",
    ["Date", "Supplier", "Items", "Main Category / Expense Line Item", "Invoice number", "Invoice VAT", "Reference", "Currency", "Total", "Petty cash payment"], data.directRows);
  appendReportSheet(workbook, window.XLSX, "Invoices",
    ["Invoice number", "Supplier", "Invoice date", "Due date", "Purchase reference", "Status", "Subtotal", "VAT", "Currency", "Total"], data.invoiceRows);
  appendReportSheet(workbook, window.XLSX, "Purchase Orders",
    ["PO number", "Supplier", "Order date", "Expected delivery", "Status", "Currency", "Total"], data.orderRows);
  appendReportSheet(workbook, window.XLSX, "Supplier Summary",
    ["Supplier code", "Supplier", "Category", "Status", "Risk", "Currency", "Period spend"], data.supplierRows);
  appendReportSheet(workbook, window.XLSX, "Petty Cash",
    ["Date", "Type", "Payee", "Description", "Main Category / Expense Line Item", "Payment method", "Currency", "Amount", "Status", "Reference", "Notes"], data.pettyCashRows);
  appendReportSheet(workbook, window.XLSX, "Cash Reconciliations",
    ["Date", "Currency", "Expected cash", "Cash counted", "Variance", "Result", "Denomination count", "Notes"],
    data.reconciliationRows);
  window.XLSX.writeFile(
    workbook,
    "vendora-procurement-reports-last-" + period + "-months-" + reportDownloadDate() + ".xlsx"
  );
  showToast("Procurement reports Excel workbook downloaded.");
}

function printReports() {
  renderReports();
  window.print();
  showToast("In the print dialog, choose Save as PDF.");
}

function downloadMonthlySpendReport() {
  if (!window.XLSX) {
    showToast("The Excel report tool could not load. Check your internet connection and try again.");
    return;
  }
  const month = dashboardSpendMonth();
  const months = [month];
  const monthSet = new Set(months);
  const detailRows = monthlySpendEntries.map((entry) => {
    const supplier = suppliers.find((item) => item.id === entry.supplierId);
    return {
      month: entry.month,
      date: entry.month + "-01",
      supplier: supplier ? supplier.name : "Supplier not found",
      category: supplier ? supplierCategoryName(supplier) : "Uncategorized",
      source: "Monthly spend",
      description: "Combined monthly total",
      reference: "",
      currency: entry.currency,
      amount: entry.amount,
      paymentMethod: ""
    };
  }).concat(directPurchases.flatMap((purchase) => {
    const supplier = suppliers.find((item) => item.id === purchase.supplierId);
    return purchase.items.map((item) => ({
      month: purchase.purchaseDate.slice(0, 7),
      date: purchase.purchaseDate,
      supplier: supplier ? supplier.name : "Supplier not found",
      category: expenseCategoryLabel(item.mainCategory, item.category),
      source: "Direct purchase",
      description: item.description,
      reference: purchase.reference,
      currency: purchase.currency,
      amount: item.lineTotal,
      paymentMethod: ""
    }));
  })).concat(pettyCashTransactions.filter((transaction) =>
    transaction.type === "expense" && transaction.status === "Active"
  ).map((transaction) => {
    const supplier = suppliers.find((item) => item.id === transaction.supplierId);
    return {
      month: transaction.transactionDate.slice(0, 7),
      date: transaction.transactionDate,
      supplier: supplier ? supplier.name : transaction.payee || "Unassigned payee",
      category: expenseCategoryLabel(transaction.mainCategory, transaction.category),
      source: "Petty cash",
      description: transaction.description,
      reference: transaction.reference,
      currency: transaction.currency,
      amount: transaction.amount,
      paymentMethod: transaction.paymentMethod
    };
  })).filter((entry) => monthSet.has(entry.month)).sort((left, right) =>
    left.month.localeCompare(right.month)
    || left.date.localeCompare(right.date)
    || left.supplier.localeCompare(right.supplier)
    || left.description.localeCompare(right.description)
  );
  const currencies = Array.from(new Set(detailRows.map((entry) => entry.currency))).sort();
  const totals = new Map();
  detailRows.forEach((entry) => {
    const key = entry.month + "\u0000" + entry.currency;
    totals.set(key, (totals.get(key) || 0) + entry.amount);
  });
  const summaryRows = currencies.flatMap((currency) => months.map((month) => [
    month,
    currency,
    roundMoney(totals.get(month + "\u0000" + currency) || 0)
  ]));
  const summarySheet = window.XLSX.utils.aoa_to_sheet([
    ["Month", "Currency", "Total spend"],
    ...(summaryRows.length ? summaryRows : [["No spend recorded for this period", "", ""]])
  ]);
  const detailSheet = window.XLSX.utils.aoa_to_sheet([
    ["Month", "Date", "Supplier / payee", "Main Category / Expense Line Item", "Source", "Description", "Reference", "Currency", "Amount", "Payment method"],
    ...(detailRows.length ? detailRows.map((entry) => [
      entry.month, entry.date, entry.supplier, entry.category, entry.source,
      entry.description, entry.reference, entry.currency, entry.amount, entry.paymentMethod
    ]) : [["", "", "", "", "", "No spend recorded for this period", "", "", "", ""]])
  ]);
  summarySheet["!cols"] = [{ wch: 14 }, { wch: 12 }, { wch: 18 }];
  detailSheet["!cols"] = [
    { wch: 12 }, { wch: 12 }, { wch: 28 }, { wch: 24 }, { wch: 18 },
    { wch: 32 }, { wch: 20 }, { wch: 12 }, { wch: 16 }, { wch: 18 }
  ];
  const workbook = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(workbook, summarySheet, "Monthly Summary");
  window.XLSX.utils.book_append_sheet(workbook, detailSheet, "Spend Details");
  window.XLSX.writeFile(
    workbook,
    "vendora-monthly-spend-" + month + "-" + reportDownloadDate() + ".xlsx"
  );
  showToast("Monthly spend Excel report downloaded.");
}

async function loadAllCloudRows(tableName) {
  const pageSize = 1000;
  const allRows = [];
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await supabaseClient
      .from(tableName)
      .select("*")
      .order("id", { ascending: true })
      .range(offset, offset + pageSize - 1);
    if (error) throw error;
    allRows.push(...data);
    if (data.length < pageSize) return allRows;
  }
}

async function loadCloudWorkspaceBackup() {
  const [
    supplierRows,
    contractRecords,
    monthlySpendRows,
    purchaseRows,
    purchaseItemRows,
    orderRows,
    orderItemRows,
    invoiceRows,
    pettyCashRows,
    pettyCashReconciliationRows,
    savedCompanySettings
  ] = await Promise.all([
    loadAllCloudRows("suppliers"),
    loadAllCloudRows("supplier_contracts"),
    loadAllCloudRows("supplier_monthly_spend"),
    loadAllCloudRows("direct_purchases"),
    loadAllCloudRows("direct_purchase_items"),
    loadAllCloudRows("purchase_orders"),
    loadAllCloudRows("purchase_order_items"),
    loadAllCloudRows("supplier_invoices"),
    loadAllCloudRows("petty_cash_transactions"),
    loadAllCloudRows("petty_cash_reconciliations"),
    loadCloudCompanySettings()
  ]);
  const directItemsByPurchase = new Map();
  purchaseItemRows.forEach((item) => {
    const items = directItemsByPurchase.get(item.direct_purchase_id) || [];
    items.push(item);
    directItemsByPurchase.set(item.direct_purchase_id, items);
  });
  const orderItemsByOrder = new Map();
  orderItemRows.forEach((item) => {
    const items = orderItemsByOrder.get(item.purchase_order_id) || [];
    items.push(item);
    orderItemsByOrder.set(item.purchase_order_id, items);
  });
  directItemsByPurchase.forEach((items) => items.sort((left, right) => left.line_number - right.line_number));
  orderItemsByOrder.forEach((items) => items.sort((left, right) => left.line_number - right.line_number));
  return {
    suppliers: supplierRows.map(mapDatabaseSupplier),
    contracts: contractRecords.map(mapDatabaseContract),
    monthlySpend: monthlySpendRows.map(mapDatabaseMonthlySpend),
    directPurchases: purchaseRows.map((purchase) =>
      mapDatabaseDirectPurchase(purchase, directItemsByPurchase.get(purchase.id) || [])
    ),
    purchaseOrders: orderRows.map((order) =>
      mapDatabasePurchaseOrder(order, orderItemsByOrder.get(order.id) || [])
    ),
    invoices: invoiceRows.map(mapDatabaseInvoice),
    pettyCashTransactions: pettyCashRows.map(mapDatabasePettyCashTransaction),
    pettyCashReconciliations: pettyCashReconciliationRows.map(mapDatabasePettyCashReconciliation),
    companySettings: savedCompanySettings
  };
}

async function downloadWorkspaceBackup() {
  if (!canManageSuppliers()) {
    showToast("Only workspace managers and admins can download a full backup.");
    return;
  }
  try {
    const data = dataMode === "cloud"
      ? await loadCloudWorkspaceBackup()
      : {
        suppliers,
        contracts,
        monthlySpend: monthlySpendEntries,
        directPurchases,
        purchaseOrders,
        invoices,
        pettyCashTransactions,
        pettyCashReconciliations,
        companySettings
      };
    const backup = {
      application: "Vendora",
      formatVersion: 2,
      exportedAt: new Date().toISOString(),
      dataMode,
      data
    };
    const file = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "vendora-workspace-backup-" + reportDownloadDate() + ".json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Workspace backup downloaded. Store it somewhere secure.");
  } catch (error) {
    console.error("Could not download the workspace backup.", error);
    showToast(dataMode === "cloud"
      ? "Could not create a complete backup. Check your connection and workspace permissions."
      : "Could not create a backup. Check available storage and try again.");
  }
}

function validateCloudWorkspaceBackup(backup) {
  const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const collections = [
    "suppliers",
    "monthlySpend",
    "directPurchases",
    "purchaseOrders",
    "invoices",
    "pettyCashTransactions",
    "pettyCashReconciliations"
  ];
  if (!backup || typeof backup !== "object" || Array.isArray(backup)
    || !["Vendora", "Sourcewise"].includes(backup.application) || backup.formatVersion !== 2
    || backup.dataMode !== "cloud" || !backup.data || typeof backup.data !== "object") {
    throw new Error("Choose a supported cloud backup file (Vendora format version 2).");
  }
  const data = backup.data;
  const contractRecords = data.contracts === undefined ? [] : data.contracts;
  if (collections.some((key) => !Array.isArray(data[key]))) {
    throw new Error("This backup is incomplete. It must contain every workspace data section.");
  }
  if (!Array.isArray(contractRecords)) {
    throw new Error("This backup has an invalid contracts section.");
  }
  if (!data.companySettings || typeof data.companySettings !== "object" || Array.isArray(data.companySettings)) {
    throw new Error("This backup is missing valid company settings.");
  }
  const rowLimit = 25000;
  if (collections.some((key) => data[key].length > rowLimit) || contractRecords.length > rowLimit) {
    throw new Error("This backup contains more records than the restore limit allows.");
  }
  data.monthlySpend.forEach(normalizeMonthlySpend);
  contractRecords.forEach(normalizeContract);
  data.directPurchases.forEach(normalizeDirectPurchase);
  data.purchaseOrders.forEach(normalizePurchaseOrder);
  data.invoices.forEach(normalizeInvoice);
  data.pettyCashTransactions.forEach(normalizePettyCashTransaction);
  data.pettyCashReconciliations.forEach(normalizePettyCashReconciliation);
  const ids = (rows, label) => {
    const seen = new Set();
    rows.forEach((row) => {
      if (!row || typeof row !== "object" || !uuidPattern.test(String(row.id || "")) || seen.has(row.id)) {
        throw new Error("This backup has an invalid or duplicate " + label + " ID.");
      }
      seen.add(row.id);
    });
    return seen;
  };
  const supplierIds = ids(data.suppliers, "supplier");
  const purchaseIds = ids(data.directPurchases, "direct purchase");
  const orderIds = ids(data.purchaseOrders, "purchase order");
  const contractIds = ids(contractRecords, "contract");
  const invoiceIds = ids(data.invoices, "invoice");
  ids(data.pettyCashTransactions, "petty cash transaction");
  ids(data.pettyCashReconciliations, "cash reconciliation");
  const requireSupplier = (supplierId, label) => {
    if (!supplierIds.has(String(supplierId || ""))) {
      throw new Error("A " + label + " in this backup refers to a missing supplier.");
    }
  };
  data.monthlySpend.forEach((entry) => requireSupplier(entry && entry.supplierId, "monthly spend entry"));
  const contractReferences = new Set();
  contractRecords.forEach((contract) => {
    const normalized = normalizeContract(contract);
    requireSupplier(normalized.supplierId, "contract");
    const referenceKey = normalized.supplierId + "\u0000" + normalized.contractReference.toLowerCase();
    if (contractReferences.has(referenceKey)) {
      throw new Error("This backup contains duplicate contract references for a supplier.");
    }
    contractReferences.add(referenceKey);
  });
  data.directPurchases.forEach((purchase) => {
    requireSupplier(purchase && purchase.supplierId, "direct purchase");
    if (!Array.isArray(purchase.items) || purchase.items.length < 1 || purchase.items.length > 100) {
      throw new Error("A direct purchase in this backup has an invalid item list.");
    }
    ids(purchase.items, "direct purchase item");
  });
  data.purchaseOrders.forEach((order) => {
    requireSupplier(order && order.supplierId, "purchase order");
    if (!Array.isArray(order.items) || order.items.length < 1 || order.items.length > 100) {
      throw new Error("A purchase order in this backup has an invalid item list.");
    }
    ids(order.items, "purchase order item");
  });
  data.invoices.forEach((invoice) => {
    requireSupplier(invoice && invoice.supplierId, "invoice");
    if (invoice.purchaseOrderId && !orderIds.has(invoice.purchaseOrderId)) {
      throw new Error("An invoice in this backup refers to a missing purchase order.");
    }
    if (invoice.directPurchaseId && !purchaseIds.has(invoice.directPurchaseId)) {
      throw new Error("An invoice in this backup refers to a missing direct purchase.");
    }
    if (invoice.purchaseOrderId && invoice.directPurchaseId) {
      throw new Error("An invoice cannot be linked to both a purchase order and a direct purchase.");
    }
  });
  data.pettyCashTransactions.forEach((transaction) => {
    if (transaction && transaction.supplierId) requireSupplier(transaction.supplierId, "petty cash transaction");
    if (transaction && transaction.sourceInvoiceId && !invoiceIds.has(transaction.sourceInvoiceId)) {
      throw new Error("A petty cash payment in this backup refers to a missing invoice.");
    }
    if (transaction && transaction.sourceDirectPurchaseId
      && !purchaseIds.has(transaction.sourceDirectPurchaseId)) {
      throw new Error("A petty cash payment in this backup refers to a missing direct purchase.");
    }
    if (transaction && transaction.sourceInvoiceId && transaction.sourceDirectPurchaseId) {
      const invoice = data.invoices.find((item) => item.id === transaction.sourceInvoiceId);
      if (!invoice || invoice.directPurchaseId !== transaction.sourceDirectPurchaseId) {
        throw new Error("A petty cash payment in this backup links an invoice to the wrong direct purchase.");
      }
    }
  });
  normalizeCompanySettings(data.companySettings);
  return {
    suppliers: data.suppliers.length,
    contracts: contractIds.size,
    monthlySpend: data.monthlySpend.length,
    directPurchases: data.directPurchases.length,
    purchaseOrders: data.purchaseOrders.length,
    invoices: data.invoices.length,
    pettyCashTransactions: data.pettyCashTransactions.length,
    pettyCashReconciliations: data.pettyCashReconciliations.length
  };
}

function updateRestoreConfirmationState() {
  const confirmButton = document.getElementById("confirm-restore-workspace");
  confirmButton.disabled = !pendingWorkspaceBackup
    || !canRestoreCloudWorkspace()
    || !document.getElementById("restore-workspace-backup-confirm").checked
    || document.getElementById("restore-workspace-confirmation").value.trim() !== "RESTORE";
}

async function restoreCloudWorkspaceBackup(backup) {
  if (!canRestoreCloudWorkspace()) {
    throw new Error("Only a workspace administrator can restore a shared cloud backup.");
  }
  const { error } = await supabaseClient.rpc("restore_workspace_backup", { p_backup: backup });
  if (error) throw error;
  try {
    const restoredData = await loadCloudWorkspaceBackup();
    suppliers = restoredData.suppliers;
    contracts = restoredData.contracts;
    monthlySpendEntries = restoredData.monthlySpend;
    directPurchases = restoredData.directPurchases;
    purchaseOrders = restoredData.purchaseOrders;
    invoices = restoredData.invoices;
    pettyCashTransactions = restoredData.pettyCashTransactions;
    pettyCashReconciliations = restoredData.pettyCashReconciliations;
    companySettings = restoredData.companySettings;
    renderAll();
    renderCompanySettings();
  } catch (error) {
    const refreshError = new Error("The backup was restored, but the app could not reload the updated workspace. Refresh the page to see the restored data.");
    refreshError.restoreCompleted = true;
    refreshError.cause = error;
    throw refreshError;
  }
}

const restoreWorkspaceDialog = document.getElementById("restore-workspace-dialog");
const restoreWorkspaceFile = document.getElementById("restore-workspace-backup-file");
const restoreWorkspaceForm = document.getElementById("restore-workspace-form");
const restoreWorkspaceConfirmButton = document.getElementById("confirm-restore-workspace");
document.getElementById("restore-workspace-backup").addEventListener("click", () => {
  if (!canRestoreCloudWorkspace()) {
    showToast("Cloud restore is available only to workspace administrators.");
    return;
  }
  restoreWorkspaceFile.click();
});
restoreWorkspaceFile.addEventListener("change", async () => {
  const file = restoreWorkspaceFile.files[0];
  restoreWorkspaceFile.value = "";
  if (!file) return;
  if (file.size > 25 * 1024 * 1024) {
    showToast("The selected backup is too large. Choose a file no larger than 25 MB.");
    return;
  }
  try {
    const parsedBackup = JSON.parse(await file.text());
    const counts = validateCloudWorkspaceBackup(parsedBackup);
    pendingWorkspaceBackup = parsedBackup;
    document.getElementById("restore-workspace-summary").textContent =
      file.name + " — " + counts.suppliers + " suppliers, " + counts.monthlySpend + " monthly spend entries, "
      + counts.contracts + " contracts, " + counts.directPurchases + " direct purchases, "
      + counts.purchaseOrders + " purchase orders, "
      + counts.invoices + " invoices, " + counts.pettyCashTransactions + " petty cash transactions, and "
      + counts.pettyCashReconciliations + " reconciliations.";
    document.getElementById("restore-workspace-backup-confirm").checked = false;
    document.getElementById("restore-workspace-confirmation").value = "";
    updateRestoreConfirmationState();
    restoreWorkspaceDialog.showModal();
  } catch (error) {
    console.error("Could not read the selected workspace backup.", error);
    showToast(error instanceof SyntaxError
      ? "The selected file is not valid JSON."
      : error.message || "Could not read this backup file.");
  }
});
document.getElementById("close-restore-workspace").addEventListener("click", () => restoreWorkspaceDialog.close());
document.getElementById("cancel-restore-workspace").addEventListener("click", () => restoreWorkspaceDialog.close());
document.getElementById("restore-workspace-backup-confirm").addEventListener("change", updateRestoreConfirmationState);
document.getElementById("restore-workspace-confirmation").addEventListener("input", updateRestoreConfirmationState);
restoreWorkspaceDialog.addEventListener("close", () => {
  pendingWorkspaceBackup = null;
  restoreWorkspaceForm.reset();
  document.getElementById("restore-workspace-summary").textContent = "";
  restoreWorkspaceConfirmButton.disabled = true;
  restoreWorkspaceConfirmButton.textContent = "Replace cloud data";
});
restoreWorkspaceForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!pendingWorkspaceBackup || !canRestoreCloudWorkspace()
    || !document.getElementById("restore-workspace-backup-confirm").checked
    || document.getElementById("restore-workspace-confirmation").value.trim() !== "RESTORE") {
    showToast("Confirm the replacement and type RESTORE to continue.");
    return;
  }
  restoreWorkspaceConfirmButton.disabled = true;
  restoreWorkspaceConfirmButton.textContent = "Restoring...";
  try {
    await restoreCloudWorkspaceBackup(pendingWorkspaceBackup);
    restoreWorkspaceDialog.close();
    showToast("Cloud workspace restored from the selected backup.");
  } catch (error) {
    console.error("Could not restore the cloud workspace backup.", error);
    if (error.restoreCompleted) {
      restoreWorkspaceDialog.close();
      showToast(error.message);
    } else {
      showToast(error.message || "Could not restore this backup. No workspace data was replaced.");
      restoreWorkspaceConfirmButton.textContent = "Replace cloud data";
      updateRestoreConfirmationState();
    }
  }
});

function setPage(page) {
  const isSuppliers = page === "suppliers";
  const isPerformance = page === "performance";
  const isRiskCompliance = page === "risk";
  const isContracts = page === "contracts";
  const isPurchaseOrders = page === "orders";
  const isDirectPurchases = page === "direct-purchases";
  const isInvoices = page === "invoices";
  const isPettyCash = page === "petty-cash";
  const isReports = page === "reports";
  const isSettings = page === "settings";
  document.getElementById("dashboard-page").hidden =
    isSuppliers || isRiskCompliance || isContracts || isPurchaseOrders
      || isDirectPurchases || isInvoices || isPettyCash || isReports || isSettings;
  document.getElementById("supplier-management").hidden = !isSuppliers;
  document.getElementById("risk-compliance-page").hidden = !isRiskCompliance;
  document.getElementById("contracts-page").hidden = !isContracts;
  document.getElementById("purchase-order-management").hidden = !isPurchaseOrders;
  document.getElementById("direct-purchase-management").hidden = !isDirectPurchases;
  document.getElementById("invoice-management").hidden = !isInvoices;
  document.getElementById("petty-cash-management").hidden = !isPettyCash;
  document.getElementById("reports-page").hidden = !isReports;
  document.getElementById("company-settings-page").hidden = !isSettings;
  document.querySelector("#page-breadcrumb strong").textContent = isSuppliers
    ? "Supplier Management"
    : isPerformance ? "Performance"
      : isRiskCompliance ? "Risk & Compliance"
        : isContracts ? "Contracts"
          : isPurchaseOrders ? "Purchase Orders"
      : isDirectPurchases ? "Direct Purchases"
        : isInvoices ? "Invoice Management"
          : isPettyCash ? "Petty Cash" : isReports ? "Reports & Analytics" : isSettings ? "Settings" : "Dashboard";
  document.querySelectorAll(".nav a[data-page]").forEach((link) => {
    const active = link.dataset.page === page;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (isSuppliers) renderManagement();
  if (isRiskCompliance) renderRiskCompliance();
  if (isContracts) renderContracts();
  if (isPerformance) document.getElementById("performance").scrollIntoView({ block: "start" });
  if (isPurchaseOrders) renderPurchaseOrders();
  if (isDirectPurchases) renderDirectPurchases();
  if (isInvoices) renderInvoices();
  if (isPettyCash) renderPettyCash();
  if (isReports) renderReports();
  if (isSettings) renderCompanySettings();
}

function showLogin(message) {
  appShell.hidden = true;
  loginGate.hidden = false;
  document.getElementById("login-message").textContent = message || "";
}

function getUserDisplayName(user) {
  const metadata = user.user_metadata || {};
  const metadataName = [metadata.full_name, metadata.name, metadata.display_name]
    .find((value) => typeof value === "string" && value.trim());
  if (metadataName) return metadataName.trim();

  const firstName = typeof metadata.first_name === "string" ? metadata.first_name.trim() : "";
  const lastName = typeof metadata.last_name === "string" ? metadata.last_name.trim() : "";
  if (firstName || lastName) return [firstName, lastName].filter(Boolean).join(" ");

  const emailName = typeof user.email === "string" ? user.email.split("@")[0] : "";
  const readableName = emailName.replace(/[._+-]+/g, " ").trim();
  return readableName
    ? readableName.replace(/\b\w/g, (letter) => letter.toUpperCase())
    : "Workspace user";
}

function updateDashboardGreeting(displayName) {
  const hour = new Date().getHours();
  const greeting = hour >= 17 || hour < 5
    ? "Good evening"
    : hour < 12 ? "Good morning" : "Good afternoon";
  const nameParts = displayName.trim().split(/\s+/).filter(Boolean);
  const initials = nameParts.slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join("");
  document.getElementById("greeting-time").textContent = greeting;
  document.getElementById("greeting-name").textContent = nameParts[0] || "there";
  document.getElementById("profile-avatar").textContent = initials || "WU";
}

function displayCloudApp(user, role) {
  currentUser = user;
  currentRole = role;
  dataMode = "cloud";
  document.getElementById("data-mode-status").textContent = "Shared workspace · " + role;
  document.getElementById("sign-out").hidden = false;
  const displayName = getUserDisplayName(user);
  document.getElementById("profile-name").textContent = displayName;
  document.getElementById("open-account").setAttribute("aria-label", "Open account details for " + displayName);
  updateDashboardGreeting(displayName);
  const profileRole = document.getElementById("profile-role");
  profileRole.textContent = role.charAt(0).toUpperCase() + role.slice(1);
  appShell.hidden = false;
  loginGate.hidden = true;
  setPage(pageFromLocationHash());
  renderAll();
}

function showAccountDialog() {
  document.getElementById("account-name").textContent =
    document.getElementById("profile-name").textContent;
  document.getElementById("account-email").textContent =
    currentUser && typeof currentUser.email === "string" && currentUser.email.trim()
      ? currentUser.email
      : dataMode === "local" ? "Not signed in (local demo)" : "Not provided";
  document.getElementById("account-role").textContent =
    document.getElementById("profile-role").textContent;
  document.getElementById("account-workspace").textContent = companySettings.companyName;
  document.getElementById("account-mode").textContent =
    dataMode === "cloud" ? "Shared workspace" : "Local demo — this browser only";
  document.getElementById("account-sign-out").hidden = dataMode !== "cloud";
  accountDialog.showModal();
}

function showHelpDialog() {
  helpDialog.showModal();
}

function showWorkspaceDialog() {
  document.getElementById("workspace-company").textContent = companySettings.companyName || "Not provided";
  document.getElementById("workspace-email").textContent = companySettings.contactEmail || "Not provided";
  document.getElementById("workspace-phone").textContent = companySettings.phone || "Not provided";
  document.getElementById("workspace-website").textContent = companySettings.website || "Not provided";
  document.getElementById("workspace-address").textContent = companySettings.address || "Not provided";
  document.getElementById("workspace-mode").textContent =
    dataMode === "cloud" ? "Shared workspace" : "Local demo — this browser only";
  workspaceDialog.showModal();
}

async function loadCloudSuppliers() {
  const { data, error } = await supabaseClient.from("suppliers").select("*").order("created_at", { ascending: false });
  if (error) {
    console.error("Could not load suppliers from the shared database.", error);
    showToast("Could not load suppliers from the shared database.");
    return;
  }
  suppliers = data.map(mapDatabaseSupplier);
  try {
    monthlySpendEntries = await loadCloudMonthlySpend();
  } catch (spendError) {
    console.error("Could not load monthly supplier spend.", spendError);
    monthlySpendEntries = [];
    showToast("Could not load monthly spend. Run the updated Supabase SQL setup and refresh.");
  }
  try {
    directPurchases = await loadCloudDirectPurchases();
  } catch (purchaseError) {
    console.error("Could not load direct purchases.", purchaseError);
    directPurchases = [];
    showToast("Could not load direct purchases. Run the updated Supabase SQL setup and refresh.");
  }
  renderAll();
}

async function connectSignedInUser(session) {
  const { data: roleRecord, error: roleError } = await supabaseClient
    .from("user_roles").select("role").eq("user_id", session.user.id).maybeSingle();
  if (roleError || !roleRecord) {
    if (roleError) console.error("Could not load this user's permissions.", roleError);
    const { error: signOutError } = await supabaseClient.auth.signOut();
    if (signOutError) console.error("Could not end the session for an account without a role.", signOutError);
    showLogin("This account has no workspace role yet. Ask an administrator to assign one.");
    return;
  }
  if (!["admin", "manager", "viewer"].includes(roleRecord.role)) {
    const { error: signOutError } = await supabaseClient.auth.signOut();
    if (signOutError) console.error("Could not end the session for an account with an invalid role.", signOutError);
    showLogin("This account has an unrecognized role. Ask an administrator for help.");
    return;
  }
  currentRole = roleRecord.role;
  dataMode = "cloud";
  pettyCashDataReady = false;
  await refreshCloudCompanySettings();
  await loadCloudSuppliers();
  await refreshCloudPurchaseOrders();
  await refreshCloudContracts();
  await refreshCloudInvoices();
  await refreshCloudPettyCash();
  displayCloudApp(session.user, currentRole);
  if (!realtimeChannel) {
    realtimeChannel = supabaseClient.channel("workspace-data-changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "suppliers" }, loadCloudSuppliers)
      .on("postgres_changes", { event: "*", schema: "public", table: "supplier_monthly_spend" }, loadCloudSuppliers)
      .on("postgres_changes", { event: "*", schema: "public", table: "purchase_orders" }, refreshCloudPurchaseOrders)
      .on("postgres_changes", { event: "*", schema: "public", table: "purchase_order_items" }, refreshCloudPurchaseOrders)
      .on("postgres_changes", { event: "*", schema: "public", table: "supplier_invoices" }, refreshCloudInvoices)
      .on("postgres_changes", { event: "*", schema: "public", table: "direct_purchases" }, loadCloudSuppliers)
      .on("postgres_changes", { event: "*", schema: "public", table: "direct_purchase_items" }, loadCloudSuppliers)
      .on("postgres_changes", { event: "*", schema: "public", table: "petty_cash_transactions" }, refreshCloudPettyCash)
      .on("postgres_changes", { event: "*", schema: "public", table: "petty_cash_reconciliations" }, refreshCloudPettyCash)
      .on("postgres_changes", { event: "*", schema: "public", table: "company_settings" }, refreshCloudCompanySettings)
      .on("postgres_changes", { event: "*", schema: "public", table: "supplier_contracts" }, refreshCloudContracts)
      .subscribe();
  }
}

async function startCloudMode(config) {
  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    showLogin("The shared database library did not load. Check your internet connection and refresh.");
    return;
  }
  supabaseClient = window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey);
  showLogin();
  supabaseClient.auth.onAuthStateChange((event) => {
    if (event === "SIGNED_OUT") {
      if (realtimeChannel) {
        supabaseClient.removeChannel(realtimeChannel);
        realtimeChannel = null;
      }
      showLogin();
    }
  });
  const { data, error } = await supabaseClient.auth.getSession();
  if (error) {
    console.error("Could not check the current sign-in.", error);
    showLogin("Could not connect to the workspace. Please refresh and try again.");
    return;
  }
  if (data.session) await connectSignedInUser(data.session);
}

document.getElementById("today-date").textContent = new Intl.DateTimeFormat("en", {
  weekday: "long", month: "long", day: "numeric", year: "numeric"
}).format(new Date());
updateDashboardGreeting("Workspace user");

const spendPeriodInput = document.getElementById("spend-period");
spendPeriodInput.value = monthKey(new Date());
spendPeriodInput.max = monthKey(new Date());

const workspaceNavigation = document.querySelector(".nav");
const navigationLinks = new Map(
  Array.from(workspaceNavigation.querySelectorAll("a[data-page]"), (link) => [link.dataset.page, link])
);
const navigationSections = [
  { label: "Dashboard", pages: ["overview"] },
  { label: "Suppliers & contracts", pages: ["suppliers", "contracts"] },
  { label: "Procurement", pages: ["orders", "direct-purchases"] },
  { label: "Finance", pages: ["invoices", "petty-cash"] },
  { label: "Insights", pages: ["performance", "risk", "reports"] },
  { label: "Administration", pages: ["settings"] }
];
const navigationLabels = {
  overview: "Dashboard",
  invoices: "Invoice Management",
  reports: "Reports & Analytics"
};
workspaceNavigation.replaceChildren();
navigationSections.forEach((section, index) => {
  const group = document.createElement("div");
  group.className = "nav-group";
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", section.label);
  if (index > 0) {
    const heading = document.createElement("div");
    heading.className = "nav-group-label";
    heading.setAttribute("aria-hidden", "true");
    heading.textContent = section.label;
    group.appendChild(heading);
  }
  section.pages.forEach((page) => {
    const link = navigationLinks.get(page);
    if (!link) throw new Error(`Missing sidebar link for "${page}".`);
    const label = link.querySelector("span:not(.count)");
    if (!label) throw new Error(`Missing sidebar label for "${page}".`);
    if (navigationLabels[page]) label.textContent = navigationLabels[page];
    link.setAttribute("aria-label", label.textContent);
    link.title = label.textContent;
    group.appendChild(link);
  });
  workspaceNavigation.appendChild(group);
});

document.querySelectorAll(".nav a[data-page]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    setPage(link.dataset.page);
    window.history.replaceState(null, "", link.getAttribute("href"));
  });
});
searchInput.addEventListener("input", renderDashboard);
statusFilter.addEventListener("change", renderDashboard);
document.getElementById("spend-period").addEventListener("change", renderDashboard);
managementSearch.addEventListener("input", renderManagement);
purchaseOrderSearch.addEventListener("input", renderPurchaseOrders);
purchaseOrderStatusFilter.addEventListener("change", renderPurchaseOrders);
contractSearch.addEventListener("input", renderContracts);
contractStatusFilter.addEventListener("change", renderContracts);
directPurchaseSearch.addEventListener("input", renderDirectPurchases);
invoiceSearch.addEventListener("input", renderInvoices);
invoiceStatusFilter.addEventListener("change", renderInvoices);
document.getElementById("reports-period").addEventListener("change", renderReports);
document.getElementById("download-reports-excel").addEventListener("click", downloadReportsWorkbook);
document.getElementById("print-reports").addEventListener("click", printReports);
document.getElementById("petty-cash-report-from").addEventListener("change", renderPettyCashReport);
document.getElementById("petty-cash-report-to").addEventListener("change", renderPettyCashReport);
document.getElementById("download-petty-cash-report").addEventListener("click", downloadPettyCashReport);
document.getElementById("company-settings-logo-file").addEventListener("change", async (event) => {
  const file = event.currentTarget.files[0];
  if (!file) return;
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 500 * 1024) {
    event.currentTarget.value = "";
    showToast("Choose a PNG, JPG, or WebP logo that is no larger than 500 KB.");
    return;
  }
  try {
    const logoDataUrl = await readCompanyLogoFile(file);
    normalizeCompanySettings({ ...companySettings, logoDataUrl });
    companyLogoDraftDataUrl = logoDataUrl;
    updateCompanyLogoPreview(logoDataUrl);
  } catch (error) {
    console.error("Could not read the selected company logo.", error);
    event.currentTarget.value = "";
    showToast(error.message || "The selected logo could not be read.");
  }
});
document.getElementById("remove-company-logo").addEventListener("click", () => {
  companyLogoDraftDataUrl = "";
  document.getElementById("company-settings-logo-file").value = "";
  updateCompanyLogoPreview("");
});
document.getElementById("company-settings-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!canManageSuppliers()) {
    showToast("Only workspace managers and admins can change company settings.");
    return;
  }
  if (!expenseCategoryMappingsMatchSaved()) {
    showToast("Save or discard the expense category changes before saving company settings.");
    return;
  }
  const form = event.currentTarget;
  let normalized;
  try {
    normalized = normalizeCompanySettings({
      companyName: form.elements.companyName.value,
      contactEmail: form.elements.contactEmail.value,
      phone: form.elements.phone.value,
      website: form.elements.website.value,
      address: form.elements.address.value,
      vatTrn: form.elements.vatTrn.value,
      logoDataUrl: companyLogoDraftDataUrl === undefined
        ? companySettings.logoDataUrl
        : companyLogoDraftDataUrl,
      expenseCategoryMappings: companySettings.expenseCategoryMappings
    });
  } catch (error) {
    showToast(error.message || "Check the company details and try again.");
    return;
  }
  try {
    companySettings = await persistCompanySettings(normalized);
    applyCompanyBranding();
    renderCompanySettings();
    showToast("Company settings saved.");
  } catch (error) {
    console.error("Could not save company settings.", error);
    showToast(dataMode === "cloud"
      ? "Could not save company settings. Check the updated Supabase SQL, your connection, and account permissions."
      : "Could not save company settings in this browser. Check available storage and try again.");
  }
});
document.getElementById("expense-category-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!canManageSuppliers()) {
    showToast("Only workspace managers and admins can manage expense categories.");
    return;
  }
  const mainCategory = document.getElementById("expense-main-category-input").value.trim();
  const expenseLineItem = document.getElementById("expense-line-item-input").value.trim();
  if (!mainCategory || mainCategory.length > 100 || !expenseLineItem || expenseLineItem.length > 100) {
    showToast("Enter a main category and an expense line item, each between 1 and 100 characters.");
    return;
  }
  const duplicateIndex = expenseCategoryMappingsDraft.findIndex((mapping) =>
    mapping.mainCategory.toLocaleLowerCase() === mainCategory.toLocaleLowerCase()
    && mapping.expenseLineItem.toLocaleLowerCase() === expenseLineItem.toLocaleLowerCase()
  );
  if (duplicateIndex !== -1) {
    showToast("That main category and expense line item pair is already in the list.");
    return;
  }
  if (expenseCategoryMappingsDraft.length >= 500) {
    showToast("You can save up to 500 category and line-item pairs.");
    return;
  }
  expenseCategoryMappingsDraft.push({ mainCategory, expenseLineItem });
  resetExpenseCategoryMappingForm();
  renderExpenseCategories();
});
document.getElementById("expense-category-edit-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!canManageSuppliers()) {
    showToast("Only workspace managers and admins can manage expense categories.");
    return;
  }
  const index = editingExpenseCategoryMappingIndex;
  if (index === null || !expenseCategoryMappingsDraft[index]) {
    showToast("Select an expense category to edit.");
    expenseCategoryEditDialog.close();
    return;
  }
  const form = event.currentTarget;
  const mainCategory = form.elements.mainCategory.value.trim();
  const expenseLineItem = form.elements.expenseLineItem.value.trim();
  if (!mainCategory || mainCategory.length > 100 || !expenseLineItem || expenseLineItem.length > 100) {
    showToast("Enter a main category and an expense line item, each between 1 and 100 characters.");
    return;
  }
  const duplicateIndex = expenseCategoryMappingsDraft.findIndex((mapping) =>
    mapping.mainCategory.toLocaleLowerCase() === mainCategory.toLocaleLowerCase()
    && mapping.expenseLineItem.toLocaleLowerCase() === expenseLineItem.toLocaleLowerCase()
  );
  if (duplicateIndex !== -1 && duplicateIndex !== index) {
    showToast("That main category and expense line item pair is already in the list.");
    return;
  }
  expenseCategoryMappingsDraft[index] = { mainCategory, expenseLineItem };
  expenseCategoryEditDialog.close();
  renderExpenseCategories();
});
expenseCategoryEditDialog.addEventListener("close", () => {
  editingExpenseCategoryMappingIndex = null;
  document.getElementById("expense-category-edit-form").reset();
});
document.getElementById("expense-category-list").addEventListener("click", (event) => {
  if (!canManageSuppliers()) return;
  const editButton = event.target.closest("button[data-edit-expense-category-mapping]");
  if (editButton) {
    beginEditingExpenseCategoryMapping(Number(editButton.dataset.editExpenseCategoryMapping));
    return;
  }
  const removeButton = event.target.closest("button[data-remove-expense-category-mapping]");
  if (removeButton) discardExpenseCategoryMapping(Number(removeButton.dataset.removeExpenseCategoryMapping));
});
document.getElementById("close-expense-category-edit").addEventListener("click", () =>
  expenseCategoryEditDialog.close()
);
document.getElementById("cancel-expense-category-edit").addEventListener("click", () =>
  expenseCategoryEditDialog.close()
);
document.getElementById("save-expense-categories").addEventListener("click", async () => {
  if (!canManageSuppliers()) {
    showToast("Only workspace managers and admins can manage expense categories.");
    return;
  }
  const saveButton = document.getElementById("save-expense-categories");
  saveButton.disabled = true;
  try {
    companySettings = await persistExpenseCategoryMappings(expenseCategoryMappingsDraft);
    renderAll();
    showToast("Expense category list saved.");
  } catch (error) {
    console.error("Could not save expense categories.", error);
    showToast(dataMode === "cloud"
      ? "Could not save expense categories. Check the updated Supabase SQL and your account permissions."
      : "Could not save expense categories in this browser. Check available storage and try again.");
  } finally {
    renderExpenseCategories();
  }
});
document.getElementById("set-petty-cash-opening").addEventListener("click", () =>
  openPettyCashTransactionDialog("opening_balance")
);
document.getElementById("add-petty-cash-top-up").addEventListener("click", () =>
  openPettyCashTransactionDialog("cash_top_up")
);
document.getElementById("add-petty-cash-expense").addEventListener("click", () =>
  openPettyCashTransactionDialog("expense")
);
document.getElementById("reconcile-petty-cash").addEventListener("click", () => {
  if (!canManageSuppliers() || !pettyCashDataReady || !pettyCashOpeningBalance()) {
    showToast("Set the opening cash balance before reconciling.");
    return;
  }
  const form = document.getElementById("petty-cash-reconciliation-form");
  form.reset();
  form.elements.reconciliationDate.value = localDateValue(new Date());
  form.elements.reconciliationDate.min = pettyCashOpeningDate();
  form.elements.reconciliationDate.max = localDateValue(new Date());
  const denominationFields = document.getElementById("petty-cash-denomination-fields");
  const countedAmount = document.getElementById("petty-cash-counted-amount");
  const usesAedDenominations = pettyCashOpeningBalance().currency === "AED";
  denominationFields.hidden = !usesAedDenominations;
  countedAmount.readOnly = usesAedDenominations;
  if (usesAedDenominations) {
    renderPettyCashDenominationInputs();
    updatePettyCashDenominationTotals();
  }
  updatePettyCashReconciliationPreview();
  document.getElementById("petty-cash-reconciliation-dialog").showModal();
});
document.getElementById("petty-cash-payment-method").addEventListener("change", updatePettyCashExpenseCurrency);
document.getElementById("petty-cash-reconciliation-date").addEventListener("change", updatePettyCashReconciliationPreview);
document.getElementById("petty-cash-counted-amount").addEventListener("input", updatePettyCashReconciliationPreview);
document.getElementById("petty-cash-denomination-rows").addEventListener("input", updatePettyCashReconciliationPreview);
document.getElementById("contract-supplier").addEventListener("change", (event) => {
  const supplier = suppliers.find((item) => item.id === event.currentTarget.value);
  if (supplier && !document.getElementById("contract-currency").disabled) {
    document.getElementById("contract-currency").value = supplier.currency;
  }
});
document.getElementById("create-purchase-order").addEventListener("click", () => openPurchaseOrderDialog(null));
document.getElementById("create-contract").addEventListener("click", () => openContractDialog("add"));
document.getElementById("manage-risk-suppliers").addEventListener("click", () => {
  setPage("suppliers");
  window.history.replaceState(null, "", "#supplier-management");
});
document.getElementById("create-direct-purchase").addEventListener("click", () => openDirectPurchaseDialog(null));
document.getElementById("create-invoice").addEventListener("click", () => openInvoiceDialog(null));
document.getElementById("record-direct-purchase").addEventListener("click", () =>
  openDirectPurchaseDialog(null, selectedSupplierId)
);
purchaseOrderRows.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-order-id]");
  if (!button) return;
  const order = purchaseOrders.find((item) => item.id === button.dataset.orderId);
  if (order) openPurchaseOrderDialog(order);
});
contractRows.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-contract-action]");
  if (!button) return;
  const contract = contracts.find((item) => item.id === button.dataset.contractId);
  if (!contract) return;
  if (button.dataset.contractAction === "view" || button.dataset.contractAction === "edit") {
    openContractDialog(button.dataset.contractAction, contract);
    return;
  }
  if (button.dataset.contractAction !== "delete") return;
  try {
    const deleted = await deleteContract(contract);
    if (!deleted) return;
    renderAll();
    showToast("Contract deleted.");
  } catch (error) {
    console.error("Could not delete contract.", error);
    showToast("Could not delete the contract. Check your account permissions and try again.");
  }
});
directPurchaseRows.addEventListener("click", async (event) => {
  const paymentButton = event.target.closest("button[data-pay-direct-purchase-id]");
  if (paymentButton) {
    openPettyCashSourcePaymentDialog("direct_purchase", paymentButton.dataset.payDirectPurchaseId);
    return;
  }
  const deleteButton = event.target.closest("button[data-delete-direct-purchase-id]");
  if (deleteButton) {
    const purchase = directPurchases.find((item) => item.id === deleteButton.dataset.deleteDirectPurchaseId);
    if (!purchase) return;
    try {
      const deleted = await deleteDirectPurchase(purchase);
      if (!deleted) return;
      renderAll();
      showToast("Direct purchase deleted.");
    } catch (error) {
      console.error("Could not delete direct purchase.", error);
      showToast("Could not delete direct purchase. " + (error.message || "Please try again."));
    }
    return;
  }
  const trackInvoiceButton = event.target.closest("button[data-track-invoice-id]");
  if (trackInvoiceButton) {
    const purchase = directPurchases.find((item) => item.id === trackInvoiceButton.dataset.trackInvoiceId);
    if (!purchase) return;
    const invoice = invoices.find((item) => item.directPurchaseId === purchase.id);
    openInvoiceDialog(invoice || null, purchase);
    return;
  }
  const button = event.target.closest("button[data-direct-purchase-id]");
  if (!button) return;
  const purchase = directPurchases.find((item) => item.id === button.dataset.directPurchaseId);
  if (purchase) openDirectPurchaseDialog(purchase);
});
invoiceRows.addEventListener("click", async (event) => {
  const paymentButton = event.target.closest("button[data-pay-invoice-id]");
  if (paymentButton) {
    openPettyCashSourcePaymentDialog("invoice", paymentButton.dataset.payInvoiceId);
    return;
  }
  const voidButton = event.target.closest("button[data-void-invoice-id]");
  if (voidButton) {
    const invoice = invoices.find((item) => item.id === voidButton.dataset.voidInvoiceId);
    if (!invoice || !canManageSuppliers()) return;
    const confirmed = window.confirm(
      "Mark invoice " + invoice.invoiceNumber + " as void? It will remain in the register and be excluded from overdue and outstanding totals."
    );
    if (!confirmed) return;
    try {
      await persistInvoice({ ...invoice, status: "Voided" });
      renderAll();
      showToast("Invoice " + invoice.invoiceNumber + " marked as void.");
    } catch (error) {
      console.error("Could not void supplier invoice.", error);
      showToast(dataMode === "cloud"
        ? "Could not void the invoice. Check the updated Supabase SQL setup and your account permissions."
        : "Could not void the invoice in this browser. Check available storage and try again.");
    }
    return;
  }
  const button = event.target.closest("button[data-invoice-id]");
  if (!button) return;
  const invoice = invoices.find((item) => item.id === button.dataset.invoiceId);
  if (invoice) openInvoiceDialog(invoice);
});
document.getElementById("purchase-order-supplier").addEventListener("change", (event) => {
  const supplier = suppliers.find((item) => item.id === event.target.value);
  if (supplier && !editingPurchaseOrderId) setPurchaseOrderCurrency(supplier.currency);
  updatePurchaseOrderTotals();
});
document.getElementById("purchase-order-currency").addEventListener("change", updatePurchaseOrderTotals);
document.getElementById("direct-purchase-supplier").addEventListener("change", (event) => {
  const supplier = suppliers.find((item) => item.id === event.target.value);
  if (supplier && !editingDirectPurchaseId) setDirectPurchaseCurrency(supplier.currency);
});
document.getElementById("direct-purchase-currency").addEventListener("change", updateDirectPurchaseTotals);
document.getElementById("invoice-supplier").addEventListener("change", (event) => {
  const supplier = suppliers.find((item) => item.id === event.target.value);
  if (supplier && !editingInvoiceId) setInvoiceCurrency(supplier.currency);
  refreshInvoicePurchaseOrders(event.target.value, document.getElementById("invoice-purchase-order").value);
  updateInvoiceTotals();
});
document.getElementById("invoice-currency").addEventListener("change", updateInvoiceTotals);
document.getElementById("invoice-subtotal").addEventListener("input", updateInvoiceTotals);
document.getElementById("invoice-vat-amount").addEventListener("input", updateInvoiceTotals);
document.getElementById("invoice-vat-treatment").addEventListener("change", (event) =>
  updateInvoiceVatTreatment(event.target.dataset.previousMode || "separate")
);
document.getElementById("purchase-order-status").addEventListener("change", updatePurchaseOrderFormState);
document.getElementById("print-purchase-order-lpo").addEventListener("click", () =>
  printPurchaseOrderLpo(editingPurchaseOrderId)
);
document.getElementById("add-purchase-order-item").addEventListener("click", () => {
  addPurchaseOrderItem({});
  updatePurchaseOrderTotals();
});
document.getElementById("purchase-order-items").addEventListener("input", updatePurchaseOrderTotals);
document.getElementById("purchase-order-items").addEventListener("click", (event) => {
  const remove = event.target.closest(".po-remove-item");
  if (!remove) return;
  const container = document.getElementById("purchase-order-items");
  remove.closest(".po-item-row").remove();
  if (container.querySelectorAll(".po-item-row").length === 0) addPurchaseOrderItem({});
  updatePurchaseOrderTotals();
});
document.getElementById("add-direct-purchase-item").addEventListener("click", () => {
  addDirectPurchaseItem({});
  updateDirectPurchaseTotals();
});
document.getElementById("direct-purchase-items").addEventListener("input", updateDirectPurchaseTotals);
document.getElementById("direct-purchase-items").addEventListener("click", (event) => {
  const remove = event.target.closest(".po-remove-item");
  if (!remove) return;
  const container = document.getElementById("direct-purchase-items");
  remove.closest(".direct-purchase-item-row").remove();
  if (container.querySelectorAll(".direct-purchase-item-row").length === 0) {
    addDirectPurchaseItem({});
  }
  updateDirectPurchaseTotals();
});
document.getElementById("clear-management-search").addEventListener("click", () => {
  managementSearch.value = "";
  renderManagement();
});
document.getElementById("supplier-category-input").addEventListener("change", updateIndustryTypeField);
document.getElementById("open-supplier").addEventListener("click", () => openSupplierDialog("add"));
document.getElementById("add-new-supplier").addEventListener("click", () => openSupplierDialog("add"));
document.getElementById("edit-supplier").addEventListener("click", () => {
  const supplier = suppliers.find((item) => item.id === selectedSupplierId);
  if (supplier) openSupplierDialog("edit", supplier);
});
document.getElementById("view-supplier").addEventListener("click", () => {
  const supplier = suppliers.find((item) => item.id === selectedSupplierId);
  if (supplier) showSupplierProfile(supplier);
});
document.getElementById("record-spend").addEventListener("click", openMonthlySpendDialog);
document.getElementById("toggle-supplier").addEventListener("click", async () => {
  const supplier = suppliers.find((item) => item.id === selectedSupplierId);
  if (!supplier || !canManageSuppliers()) return;
  const updated = { ...supplier, status: supplier.status === "Active" ? "Inactive" : "Active", updated: "Just now" };
  try {
    await persistSupplier(updated, false);
    renderAll();
    showToast(updated.name + " is now " + updated.status.toLowerCase());
  } catch (error) {
    console.error("Could not change supplier status.", error);
    showToast("Could not update supplier status. Please try again.");
  }
});
document.getElementById("close-dialog").addEventListener("click", () => dialog.close());
document.getElementById("cancel-dialog").addEventListener("click", () => dialog.close());
document.getElementById("close-profile").addEventListener("click", () => profileDialog.close());
document.getElementById("close-profile-footer").addEventListener("click", () => profileDialog.close());
document.getElementById("close-account").addEventListener("click", () => accountDialog.close());
document.getElementById("close-account-footer").addEventListener("click", () => accountDialog.close());
document.getElementById("close-help").addEventListener("click", () => helpDialog.close());
document.getElementById("close-help-footer").addEventListener("click", () => helpDialog.close());
document.getElementById("close-workspace").addEventListener("click", () => workspaceDialog.close());
document.getElementById("close-workspace-footer").addEventListener("click", () => workspaceDialog.close());
document.getElementById("close-notifications").addEventListener("click", () => notificationsDialog.close());
document.getElementById("close-notifications-footer").addEventListener("click", () => notificationsDialog.close());
document.getElementById("close-spend").addEventListener("click", () => spendDialog.close());
document.getElementById("cancel-spend").addEventListener("click", () => spendDialog.close());
document.getElementById("close-purchase-order").addEventListener("click", () => purchaseOrderDialog.close());
document.getElementById("cancel-purchase-order").addEventListener("click", () => purchaseOrderDialog.close());
document.getElementById("close-direct-purchase").addEventListener("click", () => directPurchaseDialog.close());
document.getElementById("cancel-direct-purchase").addEventListener("click", () => directPurchaseDialog.close());
document.getElementById("close-invoice").addEventListener("click", () => invoiceDialog.close());
document.getElementById("cancel-invoice").addEventListener("click", () => invoiceDialog.close());
document.getElementById("close-petty-cash-source-payment").addEventListener("click", () =>
  document.getElementById("petty-cash-source-payment-dialog").close()
);
document.getElementById("cancel-petty-cash-source-payment").addEventListener("click", () =>
  document.getElementById("petty-cash-source-payment-dialog").close()
);
document.getElementById("close-undo-petty-cash-payment").addEventListener("click", () =>
  document.getElementById("undo-petty-cash-payment-dialog").close()
);
document.getElementById("cancel-undo-petty-cash-payment").addEventListener("click", () =>
  document.getElementById("undo-petty-cash-payment-dialog").close()
);
document.getElementById("close-contract").addEventListener("click", () => contractDialog.close());
document.getElementById("cancel-contract").addEventListener("click", () => contractDialog.close());
document.getElementById("close-petty-cash-transaction").addEventListener("click", () =>
  document.getElementById("petty-cash-transaction-dialog").close()
);
document.getElementById("cancel-petty-cash-transaction").addEventListener("click", () =>
  document.getElementById("petty-cash-transaction-dialog").close()
);
document.getElementById("close-petty-cash-reconciliation").addEventListener("click", () =>
  document.getElementById("petty-cash-reconciliation-dialog").close()
);
document.getElementById("cancel-petty-cash-reconciliation").addEventListener("click", () =>
  document.getElementById("petty-cash-reconciliation-dialog").close()
);
expenseCategoryEditDialog.addEventListener("click", (event) => {
  if (event.target === expenseCategoryEditDialog) expenseCategoryEditDialog.close();
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
profileDialog.addEventListener("click", (event) => {
  if (event.target === profileDialog) profileDialog.close();
});
accountDialog.addEventListener("click", (event) => {
  if (event.target === accountDialog) accountDialog.close();
});
helpDialog.addEventListener("click", (event) => {
  if (event.target === helpDialog) helpDialog.close();
});
workspaceDialog.addEventListener("click", (event) => {
  if (event.target === workspaceDialog) workspaceDialog.close();
});
notificationsDialog.addEventListener("click", (event) => {
  if (event.target === notificationsDialog) notificationsDialog.close();
});
spendDialog.addEventListener("click", (event) => {
  if (event.target === spendDialog) spendDialog.close();
});
purchaseOrderDialog.addEventListener("click", (event) => {
  if (event.target === purchaseOrderDialog) purchaseOrderDialog.close();
});
directPurchaseDialog.addEventListener("click", (event) => {
  if (event.target === directPurchaseDialog) directPurchaseDialog.close();
});
invoiceDialog.addEventListener("click", (event) => {
  if (event.target === invoiceDialog) invoiceDialog.close();
});
contractDialog.addEventListener("click", (event) => {
  if (event.target === contractDialog) contractDialog.close();
});
document.getElementById("petty-cash-transaction-dialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.getElementById("petty-cash-reconciliation-dialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.getElementById("undo-petty-cash-payment-dialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.getElementById("spend-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const supplier = suppliers.find((item) => item.id === selectedSupplierId);
  if (!supplier || !canManageSuppliers()) {
    showToast("Select a supplier with permission to record spend.");
    return;
  }
  const formData = new FormData(event.currentTarget);
  const month = String(formData.get("month") || "");
  const amount = Number(formData.get("amount"));
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month) || month > monthKey(new Date()) || !Number.isFinite(amount) || amount < 0) {
    showToast("Enter a valid month up to the current month and a non-negative amount.");
    return;
  }
  try {
    await persistMonthlySpend({
      supplierId: supplier.id,
      month,
      amount,
      currency: event.currentTarget.elements.amount.dataset.currency || supplier.currency
    });
    renderAll();
    spendDialog.close();
    showToast("Monthly spend saved for " + supplier.name + ".");
  } catch (error) {
    console.error("Could not save monthly spend.", error);
    showToast(dataMode === "cloud"
      ? "Could not save spend. Check the updated database setup and your account permissions."
      : "Could not save spend in this browser. Check available storage and try again.");
  }
});
document.getElementById("direct-purchase-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!canManageSuppliers()) {
    showToast("Your account can view direct purchases but cannot record or edit them.");
    return;
  }
  const form = event.currentTarget;
  const supplierId = form.elements.supplierId.value;
  if (!suppliers.some((supplier) => supplier.id === supplierId)) {
    showToast("Choose a supplier for this purchase.");
    return;
  }
  const purchaseDate = form.elements.purchaseDate.value;
  const today = localDateValue(new Date());
  const currency = form.elements.currency.value;
  const invoiceNumber = form.elements.invoiceNumber.value.trim();
  const reference = form.elements.reference.value.trim();
  const notes = form.elements.notes.value.trim();
  const linkedInvoice = editingDirectPurchaseId
    ? invoices.find((invoice) => invoice.directPurchaseId === editingDirectPurchaseId)
    : null;
  if (linkedInvoice && (linkedInvoice.supplierId !== supplierId || linkedInvoice.currency !== currency)) {
    showToast("The supplier and currency cannot change while this purchase has a linked invoice.");
    return;
  }
  const items = Array.from(document.querySelectorAll("#direct-purchase-items .direct-purchase-item-row")).map((row) => {
    const quantityText = row.querySelector('[data-direct-item-field="quantity"]').value.trim();
    const unitPriceText = row.querySelector('[data-direct-item-field="unitPrice"]').value.trim();
    return {
      mainCategory: row.querySelector('[data-direct-item-field="mainCategory"]').value.trim(),
      category: row.querySelector('[data-direct-item-field="category"]').value.trim(),
      description: row.querySelector('[data-direct-item-field="description"]').value.trim(),
      quantityText,
      unitPriceText,
      quantity: Number(quantityText),
      unitPrice: Number(unitPriceText)
    };
  });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(purchaseDate) || purchaseDate > today
    || !/^[A-Z]{3}$/.test(currency) || invoiceNumber.length > 100
    || reference.length > 100 || notes.length > 1000
    || items.length < 1 || items.length > 100 || items.some((item) =>
      !item.mainCategory || item.mainCategory.length > 100
      || !item.category || item.category.length > 100
      || !item.description || item.description.length > 200
      || !/^\d+(\.\d{1,3})?$/.test(item.quantityText)
      || !Number.isFinite(item.quantity) || item.quantity <= 0 || item.quantity > 99999999999.999
      || !/^\d+(\.\d{1,2})?$/.test(item.unitPriceText)
      || !Number.isFinite(item.unitPrice) || item.unitPrice < 0 || item.unitPrice > 999999999999.99
    )) {
    showToast("Enter a valid date and currency, then add 1 to 100 lines with a main category, expense line item, description, quantity, and rate.");
    return;
  }
  const purchaseItems = items.map(({ mainCategory, category, description, quantity, unitPrice }) => ({
    mainCategory,
    category,
    description,
    quantity,
    unitPrice
  }));
  const totalAmount = purchaseOrderTotal(purchaseItems);
  if (!Number.isFinite(totalAmount) || totalAmount <= 0 || totalAmount > 999999999999.99) {
    showToast("The purchase total must be greater than zero and within the supported amount.");
    return;
  }
  const purchase = {
    id: editingDirectPurchaseId || "",
    supplierId,
    purchaseDate,
    currency,
    invoiceNumber,
    reference,
    notes,
    totalAmount,
    items: purchaseItems
  };
  try {
    const saved = await persistDirectPurchase(purchase);
    renderAll();
    directPurchaseDialog.close();
    const savedSupplier = suppliers.find((supplier) => supplier.id === saved.supplierId);
    showToast((editingDirectPurchaseId ? "Direct purchase updated for " : "Direct purchase recorded for ")
      + (savedSupplier ? savedSupplier.name : "supplier") + ".");
  } catch (error) {
    if (error.directPurchaseSaved) {
      console.error("Direct purchase was saved, but the list could not be refreshed.", error);
      directPurchaseDialog.close();
      showToast(error.message);
      return;
    }
    console.error("Could not save direct purchase.", error);
    showToast(dataMode === "cloud"
      ? "Could not save the direct purchase. Check the updated Supabase SQL setup and your account permissions."
      : "Could not save the direct purchase in this browser. Check available storage and try again.");
  }
});
document.getElementById("invoice-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!canManageSuppliers()) {
    showToast("Your account can view invoices but cannot record or edit them.");
    return;
  }
  const form = event.currentTarget;
  const supplierId = form.elements.supplierId.value;
  const invoiceNumber = form.elements.invoiceNumber.value.trim();
  const invoiceDate = form.elements.invoiceDate.value;
  const dueDate = form.elements.dueDate.value;
  const currency = form.elements.currency.value;
  const subtotalText = form.elements.subtotal.value.trim();
  const vatText = form.elements.vatAmount.value.trim() || "0";
  const enteredAmount = Number(subtotalText);
  const vatAmount = Number(vatText);
  const vatTreatment = form.elements.vatTreatment.value;
  const subtotal = vatTreatment === "included_5"
    ? roundMoney(enteredAmount - vatAmount)
    : enteredAmount;
  const purchaseOrderId = form.elements.purchaseOrderId.value;
  const directPurchaseId = form.elements.directPurchaseId.value;
  const reference = form.elements.reference.value.trim();
  const notes = form.elements.notes.value.trim();
  const status = editingInvoiceId ? form.elements.status.value : "Received";
  const duplicate = invoices.some((invoice) =>
    invoice.id !== editingInvoiceId
    && invoice.supplierId === supplierId
    && invoice.invoiceNumber.toLocaleLowerCase() === invoiceNumber.toLocaleLowerCase()
  );
  const relatedOrder = purchaseOrders.find((order) => order.id === purchaseOrderId);
  const relatedPurchase = directPurchases.find((purchase) => purchase.id === directPurchaseId);
  const duplicatePurchaseLink = directPurchaseId && invoices.some((invoice) =>
    invoice.id !== editingInvoiceId && invoice.directPurchaseId === directPurchaseId
  );
  if (!suppliers.some((supplier) => supplier.id === supplierId)
    || !invoiceNumber || invoiceNumber.length > 100
    || !isValidDateOnly(invoiceDate)
    || (dueDate && (!isValidDateOnly(dueDate) || dueDate < invoiceDate))
    || !/^[A-Z]{3}$/.test(currency)
    || !["separate", "included_5"].includes(vatTreatment)
    || !/^\d+(\.\d{1,2})?$/.test(subtotalText)
    || !/^\d+(\.\d{1,2})?$/.test(vatText)
    || !Number.isFinite(enteredAmount) || enteredAmount < 0 || enteredAmount > 999999999999.99
    || !Number.isFinite(subtotal) || subtotal < 0 || subtotal > 999999999999.99
    || !Number.isFinite(vatAmount) || vatAmount < 0 || vatAmount > 999999999999.99
    || roundMoney(subtotal + vatAmount) <= 0
    || roundMoney(subtotal + vatAmount) > 999999999999.99
    || !invoiceStatuses.includes(status)
    || reference.length > 100 || notes.length > 1000
    || (purchaseOrderId && (!relatedOrder || relatedOrder.supplierId !== supplierId))
    || (directPurchaseId && (!relatedPurchase || relatedPurchase.supplierId !== supplierId
      || relatedPurchase.currency !== currency || purchaseOrderId))) {
    showToast("Check the supplier, invoice number, dates, amounts, currency, and linked purchase order.");
    return;
  }
  if (duplicate) {
    showToast("This supplier already has an invoice with that number.");
    return;
  }
  if (duplicatePurchaseLink) {
    showToast("This direct purchase already has a linked invoice. Open it from Direct Purchases to update it.");
    return;
  }
  try {
    const saved = await persistInvoice({
      id: editingInvoiceId || "",
      supplierId,
      purchaseOrderId,
      directPurchaseId,
      invoiceNumber,
      invoiceDate,
      dueDate,
      currency,
      subtotal,
      vatAmount,
      status,
      reference,
      notes
    });
    renderAll();
    invoiceDialog.close();
    showToast((editingInvoiceId ? "Invoice updated: " : "Invoice recorded: ") + saved.invoiceNumber + ".");
  } catch (error) {
    if (error.invoiceSaved) {
      console.error("Invoice was saved, but the list could not be refreshed.", error);
      invoiceDialog.close();
      showToast(error.message);
      return;
    }
    console.error("Could not save supplier invoice.", error);
    if (error.code === "23505") {
      showToast(String(error.message || "").includes("supplier_invoices_direct_purchase_uidx")
        ? "This direct purchase already has a linked invoice. Open it from Direct Purchases to update it."
        : "This supplier already has an invoice with that number.");
    } else if (error.message === "This direct purchase already has a linked invoice."
      || error.message === "This supplier already has an invoice with that number.") {
      showToast(error.message);
    } else {
      showToast(dataMode === "cloud"
        ? "Could not save the invoice. Check the updated Supabase SQL setup and your account permissions."
        : "Could not save the invoice in this browser. Check available storage and try again.");
    }
  }
});
document.getElementById("petty-cash-source-payment-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const saveButton = document.getElementById("save-petty-cash-source-payment");
  saveButton.disabled = true;
  try {
    await recordPettyCashSourcePayment(
      form.elements.sourceType.value,
      form.elements.sourceId.value,
      form.elements.paymentDate.value
    );
    renderAll();
    document.getElementById("petty-cash-source-payment-dialog").close();
    showToast("Petty cash payment recorded and linked.");
  } catch (error) {
    console.error("Could not record a petty cash source payment.", error);
    if (error.paymentSaved) {
      document.getElementById("petty-cash-source-payment-dialog").close();
      showToast(error.message);
    } else {
      showToast(error.message || "Could not record the petty cash payment. Check your permissions and database setup.");
    }
  } finally {
    saveButton.disabled = false;
  }
});
document.getElementById("petty-cash-transaction-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const type = form.elements.transactionType.value;
  const transactionId = editingPettyCashTransactionId || "";
  const method = type === "expense" ? form.elements.paymentMethod.value : "Cash";
  const opening = pettyCashOpeningBalance();
  const currency = type === "opening_balance"
    ? form.elements.openingCurrency.value
    : type === "cash_top_up" || method === "Cash"
      ? opening.currency
      : form.elements.expenseCurrency.value;
  try {
    const saved = await persistPettyCashTransaction({
      type,
      transactionDate: form.elements.transactionDate.value,
      amount: form.elements.amount.value,
      currency,
      paymentMethod: method,
      supplierId: type === "expense" ? form.elements.supplierId.value : "",
      payee: type === "expense" ? form.elements.payee.value : "",
      mainCategory: type === "expense" ? form.elements.mainCategory.value : "",
      category: type === "expense" ? form.elements.category.value : "",
      description: type === "expense" ? form.elements.description.value : "",
      reference: form.elements.reference.value,
      notes: form.elements.notes.value
    }, transactionId);
    renderAll();
    document.getElementById("petty-cash-transaction-dialog").close();
    editingPettyCashTransactionId = null;
    showToast(pettyCashTransactionTypeLabel(saved.type) + (transactionId ? " updated." : " saved."));
  } catch (error) {
    if (error.transactionSaved) {
      document.getElementById("petty-cash-transaction-dialog").close();
      editingPettyCashTransactionId = null;
      showToast(error.message);
      return;
    }
    console.error("Could not save petty cash transaction.", error);
    showToast(error.message || "Could not save the transaction. Check your account permissions and try again.");
  }
});
document.getElementById("petty-cash-reconciliation-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  try {
    await savePettyCashReconciliation({
      reconciliationDate: form.elements.reconciliationDate.value,
      countedCash: form.elements.countedAmount.value,
      denominationCounts: document.getElementById("petty-cash-denomination-fields").hidden
        ? []
        : readPettyCashDenominationCounts(),
      notes: form.elements.notes.value
    });
    renderAll();
    document.getElementById("petty-cash-reconciliation-dialog").close();
    showToast("Cash count reconciled.");
  } catch (error) {
    console.error("Could not save cash reconciliation.", error);
    showToast(error.message || "Could not save the cash count. Check your account permissions and try again.");
  }
});
pettyCashTransactionRows.addEventListener("click", async (event) => {
  const undoButton = event.target.closest("button[data-undo-linked-petty-cash-id]");
  if (undoButton) {
    const transaction = pettyCashTransactions.find((item) =>
      item.id === undoButton.dataset.undoLinkedPettyCashId
    );
    if (transaction) openUndoLinkedPettyCashPaymentDialog(transaction);
    return;
  }
  const editButton = event.target.closest("button[data-edit-petty-cash-id]");
  if (editButton) {
    const transaction = pettyCashTransactions.find((item) => item.id === editButton.dataset.editPettyCashId);
    if (transaction) openPettyCashTransactionDialog(transaction.type, transaction);
    return;
  }
  const deleteButton = event.target.closest("button[data-delete-petty-cash-id]");
  if (deleteButton) {
    const transaction = pettyCashTransactions.find((item) => item.id === deleteButton.dataset.deletePettyCashId);
    if (!transaction) return;
    try {
      const deleted = await deletePettyCashTransaction(transaction);
      if (!deleted) return;
      renderAll();
      showToast("Petty cash transaction deleted.");
    } catch (error) {
      console.error("Could not delete petty cash transaction.", error);
      showToast(error.message || "Could not delete the petty cash transaction.");
    }
    return;
  }
});
document.getElementById("undo-petty-cash-payment-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const undoButton = document.getElementById("confirm-undo-petty-cash-payment");
  const transaction = pettyCashTransactions.find((item) => item.id === pendingPettyCashPaymentUndoId);
  if (!transaction) {
    showToast("The linked payment could not be found. Refresh the ledger and try again.");
    document.getElementById("undo-petty-cash-payment-dialog").close();
    return;
  }
  undoButton.disabled = true;
  try {
    await undoLinkedPettyCashPayment(transaction, form.elements.invoiceStatus.value);
    renderAll();
    document.getElementById("undo-petty-cash-payment-dialog").close();
    showToast("Linked payment voided. You can now correct and record the payment again.");
  } catch (error) {
    console.error("Could not undo the linked petty cash payment.", error);
    if (error.undoSaved) {
      document.getElementById("undo-petty-cash-payment-dialog").close();
    }
    showToast(error.message || "Could not undo the linked payment. Check your account permissions and database setup.");
  } finally {
    undoButton.disabled = false;
  }
});
document.getElementById("undo-petty-cash-payment-dialog").addEventListener("close", () => {
  pendingPettyCashPaymentUndoId = null;
  document.getElementById("undo-petty-cash-payment-form").reset();
});
document.getElementById("contract-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!canManageSuppliers()) {
    showToast("Your account can view contracts but cannot change them.");
    return;
  }
  const form = event.currentTarget;
  const formData = new FormData(form);
  const contract = {
    id: editingContractId || "",
    supplierId: String(formData.get("supplierId")),
    contractReference: String(formData.get("contractReference")).trim(),
    startDate: String(formData.get("startDate")),
    endDate: String(formData.get("endDate")),
    contractValue: String(formData.get("contractValue")),
    currency: String(formData.get("currency")),
    status: String(formData.get("status")),
    notes: String(formData.get("notes")).trim()
  };
  if (!suppliers.some((supplier) => supplier.id === contract.supplierId)) {
    showToast("Choose a supplier for this contract.");
    return;
  }
  const duplicate = contracts.some((item) =>
    item.id !== editingContractId
    && item.supplierId === contract.supplierId
    && item.contractReference.toLowerCase() === contract.contractReference.toLowerCase()
  );
  if (duplicate) {
    showToast("That supplier already has a contract with this reference.");
    return;
  }
  try {
    const saved = await persistContract(contract);
    renderAll();
    contractDialog.close();
    showToast(saved.contractReference + " saved.");
  } catch (error) {
    console.error("Could not save contract.", error);
    showToast(dataMode === "cloud"
      ? error.code === "23505"
        ? "That supplier already has a contract with this reference."
        : "Could not save the contract. Run the updated Supabase SQL setup and check your account permissions."
      : error.message || "Could not save the contract in this browser. Check available storage and try again.");
  }
});
document.getElementById("purchase-order-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!canManageSuppliers()) {
    showToast("Your account can view purchase orders but cannot change them.");
    return;
  }
  const existing = purchaseOrders.find((order) => order.id === editingPurchaseOrderId);
  const status = existing
    ? document.getElementById("purchase-order-status").value
    : "Draft";
  if (existing && !allowedPurchaseOrderStatuses(existing).includes(status)) {
    showToast("That purchase order status change is not allowed.");
    return;
  }
  const supplierId = document.getElementById("purchase-order-supplier").value;
  if (!suppliers.some((supplier) => supplier.id === supplierId)) {
    showToast("Choose a supplier for this purchase order.");
    return;
  }
  const items = Array.from(document.querySelectorAll("#purchase-order-items .po-item-row")).map((row) => ({
    mainCategory: row.querySelector('[data-item-field="mainCategory"]').value.trim(),
    category: row.querySelector('[data-item-field="category"]').value.trim(),
    description: row.querySelector('[data-item-field="description"]').value.trim(),
    quantity: Number(row.querySelector('[data-item-field="quantity"]').value),
    unitPrice: Number(row.querySelector('[data-item-field="unitPrice"]').value)
  }));
  if (items.length < 1 || items.length > 100 || items.some((item) =>
    !item.mainCategory || item.mainCategory.length > 100
    || !item.category || item.category.length > 100
    || !item.description || item.description.length > 200
    || !Number.isFinite(item.quantity) || item.quantity <= 0
    || item.quantity > 99999999999.999
    || !Number.isFinite(item.unitPrice) || item.unitPrice < 0
    || item.unitPrice > 999999999999.99
  )) {
    showToast("Add between 1 and 100 valid line items with a main category, expense line item, description, quantity, and unit price.");
    return;
  }
  const total = purchaseOrderTotal(items);
  if (!Number.isFinite(total) || total > 999999999999.99) {
    showToast("The purchase order total is too large. Check the quantities and unit prices.");
    return;
  }
  const currency = document.getElementById("purchase-order-currency").value;
  if (!/^[A-Z]{3}$/.test(currency)) {
    showToast("Choose a valid three-letter currency for this purchase order.");
    return;
  }
  const order = {
    id: existing ? existing.id : "",
    poNumber: existing ? existing.poNumber : "",
    supplierId,
    orderDate: document.getElementById("purchase-order-date").value,
    expectedDeliveryDate: document.getElementById("purchase-order-delivery-date").value,
    currency,
    status,
    notes: document.getElementById("purchase-order-notes").value.trim(),
    totalAmount: total,
    items
  };
  if (!order.orderDate) {
    showToast("Enter the purchase order date.");
    return;
  }
  try {
    const saved = await persistPurchaseOrder(order);
    renderAll();
    purchaseOrderDialog.close();
    if (existing && existing.status !== status) {
      showToast(saved.poNumber + " moved to " + status + ".");
    } else {
      showToast(saved.poNumber + " saved.");
    }
  } catch (error) {
    if (error.purchaseOrderSaved) {
      console.error("Purchase order was saved, but the list could not be refreshed.", error);
      purchaseOrderDialog.close();
      showToast(error.message);
      return;
    }
    console.error("Could not save purchase order.", error);
    showToast(dataMode === "cloud"
      ? "Could not save the order. Check the updated Supabase SQL setup and your account permissions."
      : "Could not save the order in this browser. Check available storage and try again.");
  }
});
document.getElementById("supplier-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const name = String(formData.get("name")).trim();
  const category = String(formData.get("category")).trim();
  const industryType = String(formData.get("industryType")).trim();
  if (!name || !category) return;
  if (category === "Other" && !industryType) {
    showToast("Enter an industry or type name for the Other category.");
    return;
  }
  const oldSupplier = suppliers.find((supplier) => supplier.id === editingSupplierId);
  const supplierCode = oldSupplier ? oldSupplier.supplierCode : nextSupplierCode();
  const duplicate = suppliers.some((supplier) => supplier.supplierCode.toLowerCase() === supplierCode.toLowerCase() && supplier.id !== editingSupplierId);
  if (duplicate) {
    showToast("That supplier code is already in use. Please choose another.");
    return;
  }
  const code = name.split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toUpperCase();
  const supplier = {
    ...(oldSupplier || {}),
    id: oldSupplier ? oldSupplier.id : makeLocalId(),
    supplierCode,
    name,
    code,
    tradeName: String(formData.get("tradeName")).trim(),
    category,
    industryType: category === "Other" ? industryType : "",
    contactPerson: String(formData.get("contactPerson")).trim(),
    email: String(formData.get("email")).trim(),
    phone: String(formData.get("phone")).trim(),
    mobile: String(formData.get("mobile")).trim(),
    streetAddress: String(formData.get("streetAddress")).trim(),
    city: String(formData.get("city")).trim(),
    country: String(formData.get("country")).trim(),
    vatRegistrationNumber: String(formData.get("vatRegistrationNumber")).trim(),
    paymentTerms: String(formData.get("paymentTerms")),
    currency: String(formData.get("currency")),
    internalNotes: String(formData.get("internalNotes")).trim(),
    spend: oldSupplier ? oldSupplier.spend : 0,
    status: oldSupplier ? oldSupplier.status : "Pending",
    risk: oldSupplier ? oldSupplier.risk : "Low",
    updated: "Just now"
  };
  try {
    const saved = await persistSupplier(supplier, !oldSupplier);
    if (saved) showToast(name + (oldSupplier ? " updated" : " added") + " in your supplier directory");
    if (!oldSupplier) selectedSupplierId = supplier.id;
    renderAll();
    form.reset();
    dialog.close();
  } catch (error) {
    console.error("Could not save supplier.", error);
    showToast("Could not save this supplier. Check the supplier code and try again.");
  }
});
managementRows.addEventListener("click", (event) => {
  const row = event.target.closest("tr[data-id]");
  if (row) setSelectedSupplier(row.dataset.id);
});
managementRows.addEventListener("change", (event) => {
  if (event.target.matches('input[name="selected-supplier"]')) setSelectedSupplier(event.target.value);
});
document.getElementById("download-template").addEventListener("click", downloadExcelTemplate);
document.getElementById("download-monthly-spend").addEventListener("click", downloadMonthlySpendReport);
document.getElementById("download-workspace-backup").addEventListener("click", downloadWorkspaceBackup);
document.getElementById("download-settings-backup").addEventListener("click", downloadWorkspaceBackup);
document.getElementById("import-suppliers").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  event.target.value = "";
  if (!file) return;
  try {
    await importSuppliers(file);
  } catch (error) {
    console.error("Could not import suppliers.", error);
    showToast(error.message || "Could not import this supplier file.");
  }
});
document.getElementById("sign-out").addEventListener("click", async () => {
  if (!supabaseClient) return;
  const { error } = await supabaseClient.auth.signOut();
  if (error) {
    console.error("Could not sign out.", error);
    showToast("Could not sign out. Please try again.");
  }
});
document.getElementById("open-account").addEventListener("click", showAccountDialog);
document.getElementById("account-sign-out").addEventListener("click", () => {
  accountDialog.close();
  document.getElementById("sign-out").click();
});
document.getElementById("open-help").addEventListener("click", showHelpDialog);
document.getElementById("open-help-icon").addEventListener("click", showHelpDialog);
document.getElementById("company-workspace-switch").addEventListener("click", showWorkspaceDialog);
document.getElementById("workspace-settings").addEventListener("click", () => {
  workspaceDialog.close();
  const destination = document.querySelector('.nav a[data-page="settings"]');
  if (!destination) throw new Error("Missing Settings navigation link.");
  destination.click();
});
document.getElementById("open-notifications").addEventListener("click", () => {
  renderNotifications();
  notificationsDialog.showModal();
});
document.querySelectorAll("[data-help-page]").forEach((button) => {
  button.addEventListener("click", () => {
    const destination = document.querySelector(`.nav a[data-page="${button.dataset.helpPage}"]`);
    if (!destination) throw new Error(`Missing help destination for "${button.dataset.helpPage}".`);
    helpDialog.close();
    destination.click();
  });
});
document.getElementById("notification-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-notification-page]");
  if (!button) return;
  const page = button.dataset.notificationPage;
  const filter = button.dataset.notificationFilter;
  const destination = document.querySelector(`.nav a[data-page="${page}"]`);
  if (!destination) throw new Error(`Missing notifications destination for "${page}".`);
  if (filter === "Overdue" && page === "invoices") {
    invoiceStatusFilter.value = filter;
    invoiceSearch.value = "";
  }
  if (filter === "Pending approval" && page === "orders") {
    purchaseOrderStatusFilter.value = filter;
    purchaseOrderSearch.value = "";
  }
  if (filter === "all" && page === "orders") {
    purchaseOrderStatusFilter.value = "all";
    purchaseOrderSearch.value = "";
  }
  notificationsDialog.close();
  destination.click();
});
document.getElementById("login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseClient) return;
  const formData = new FormData(event.currentTarget);
  const message = document.getElementById("login-message");
  message.textContent = "";
  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email: String(formData.get("email")).trim(),
    password: String(formData.get("password"))
  });
  if (error) {
    message.textContent = "Sign-in failed. Check your email and password.";
    return;
  }
  if (!data.session) {
    message.textContent = "Sign-in succeeded without creating a session. Check the account setup and try again.";
    return;
  }
  await connectSignedInUser(data.session);
});
document.querySelectorAll("[data-toast]").forEach((button) => {
  button.addEventListener("click", () => showToast(button.dataset.toast));
});
rows.addEventListener("click", (event) => {
  if (event.target.closest(".row-menu")) showToast("Open Supplier Management to view or edit this supplier.");
});

initializePettyCashReportRange();
const cloudConfig = window.VENDORA_CONFIG || window.SOURCEWISE_CONFIG || {};
if (cloudConfig.supabaseUrl && cloudConfig.supabaseAnonKey) {
  startCloudMode(cloudConfig);
} else {
  suppliers = loadLocalSuppliers();
  monthlySpendEntries = loadLocalMonthlySpend();
  purchaseOrders = loadLocalPurchaseOrders();
  contracts = loadLocalContracts();
  directPurchases = loadLocalDirectPurchases();
  invoices = loadLocalInvoices();
  pettyCashTransactions = loadLocalPettyCashTransactions();
  pettyCashReconciliations = loadLocalPettyCashReconciliations();
  companySettings = loadLocalCompanySettings();
  pettyCashDataReady = true;
  document.getElementById("data-mode-status").textContent = "Local demo · this browser only";
  setPage(pageFromLocationHash());
  renderAll();
}
