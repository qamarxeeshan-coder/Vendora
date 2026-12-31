create table if not exists public.user_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('admin', 'manager', 'viewer')),
  created_at timestamptz not null default now()
);

create table if not exists public.company_settings (
  id boolean primary key default true check (id),
  company_name text not null default 'Acme Industries' check (length(btrim(company_name)) between 1 and 100),
  contact_email text not null default '' check (length(contact_email) <= 254),
  phone text not null default '' check (length(phone) <= 40),
  website text not null default '' check (length(website) <= 200),
  address text not null default '' check (length(address) <= 300),
  vat_trn text not null default '' check (length(vat_trn) <= 50),
  expense_categories text[] not null default '{}'::text[],
  expense_categories_initialized boolean not null default false,
  expense_category_mappings jsonb not null default '[]'::jsonb
    check (jsonb_typeof(expense_category_mappings) = 'array'),
  expense_category_mappings_initialized boolean not null default false,
  expense_category_mappings_seed_version integer not null default 0
    check (expense_category_mappings_seed_version >= 0),
  logo_data_url text not null default ''
    check (length(logo_data_url) <= 700000 and (
      logo_data_url = ''
      or logo_data_url ~ '^data:image/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$'
    )),
  updated_at timestamptz not null default now()
);

alter table public.company_settings
  add column if not exists expense_categories text[] not null default '{}'::text[],
  add column if not exists expense_categories_initialized boolean not null default false,
  add column if not exists expense_category_mappings jsonb not null default '[]'::jsonb
    check (jsonb_typeof(expense_category_mappings) = 'array'),
  add column if not exists expense_category_mappings_initialized boolean not null default false,
  add column if not exists expense_category_mappings_seed_version integer not null default 0
    check (expense_category_mappings_seed_version >= 0);

create table if not exists public.suppliers (
  id uuid primary key default gen_random_uuid(),
  supplier_code text not null unique,
  company_name text not null,
  trade_name text not null default '',
  category text not null,
  industry_type text not null default '',
  contact_person text not null default '',
  email text not null default '',
  phone text not null default '',
  mobile text not null default '',
  street_address text not null default '',
  city text not null default '',
  country text not null default '',
  vat_registration_number text not null default '',
  payment_terms text not null default '30 Days',
  currency text not null default 'AED',
  internal_notes text not null default '',
  status text not null default 'Pending' check (status in ('Active', 'Inactive', 'In review', 'Pending')),
  spend numeric(14, 2) not null default 0 check (spend >= 0),
  risk_level text not null default 'Low' check (risk_level in ('Low', 'Medium', 'High')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.supplier_monthly_spend (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references public.suppliers (id) on delete cascade,
  spend_month date not null check (extract(day from spend_month) = 1),
  amount numeric(14, 2) not null check (amount >= 0),
  currency text not null default 'AED',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (supplier_id, spend_month)
);

create index if not exists supplier_monthly_spend_month_idx
  on public.supplier_monthly_spend (spend_month);

create table if not exists public.supplier_contracts (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references public.suppliers (id) on delete cascade,
  contract_reference text not null check (length(btrim(contract_reference)) between 1 and 100),
  start_date date not null,
  end_date date,
  contract_value numeric(14, 2) check (contract_value is null or contract_value >= 0),
  currency text not null default 'AED' check (currency ~ '^[A-Z]{3}$'),
  status text not null default 'Draft'
    check (status in ('Draft', 'Active', 'Completed', 'Terminated')),
  notes text not null default '' check (length(notes) <= 1000),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (end_date is null or end_date >= start_date)
);

create unique index if not exists supplier_contracts_supplier_reference_uidx
  on public.supplier_contracts (supplier_id, lower(btrim(contract_reference)));
create index if not exists supplier_contracts_end_date_idx
  on public.supplier_contracts (end_date);

create table if not exists public.direct_purchases (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references public.suppliers (id),
  purchase_date date not null default current_date,
  main_category text not null default '' check (length(btrim(main_category)) <= 100),
  category text not null check (length(btrim(category)) between 1 and 100),
  description text not null check (length(btrim(description)) between 1 and 200),
  amount numeric(14, 2) not null check (amount > 0),
  currency text not null default 'AED' check (currency ~ '^[A-Z]{3}$'),
  invoice_number text not null default '' check (length(btrim(invoice_number)) <= 100),
  reference text not null default '' check (length(reference) <= 100),
  notes text not null default '' check (length(notes) <= 1000),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.direct_purchases
  add column if not exists invoice_number text not null default '',
  add column if not exists main_category text not null default '' check (length(btrim(main_category)) <= 100);

create index if not exists direct_purchases_supplier_idx
  on public.direct_purchases (supplier_id);
create index if not exists direct_purchases_date_idx
  on public.direct_purchases (purchase_date desc);

create table if not exists public.direct_purchase_items (
  id uuid primary key default gen_random_uuid(),
  direct_purchase_id uuid not null references public.direct_purchases (id) on delete cascade,
  line_number integer not null check (line_number > 0),
  main_category text not null default '' check (length(btrim(main_category)) <= 100),
  category text not null check (length(btrim(category)) between 1 and 100),
  description text not null check (length(btrim(description)) between 1 and 200),
  quantity numeric(14, 3) not null check (quantity > 0),
  unit_price numeric(14, 2) not null check (unit_price >= 0),
  line_total numeric(14, 2) not null check (line_total >= 0),
  created_at timestamptz not null default now(),
  unique (direct_purchase_id, line_number)
);

create index if not exists direct_purchase_items_purchase_idx
  on public.direct_purchase_items (direct_purchase_id, line_number);

alter table public.direct_purchase_items
  add column if not exists main_category text not null default '' check (length(btrim(main_category)) <= 100);

insert into public.direct_purchase_items (
  direct_purchase_id, line_number, main_category, category, description, quantity, unit_price, line_total
)
select purchase.id, 1, purchase.main_category, purchase.category, purchase.description, 1, purchase.amount, purchase.amount
from public.direct_purchases as purchase
where not exists (
  select 1 from public.direct_purchase_items as item
  where item.direct_purchase_id = purchase.id
);

create sequence if not exists public.purchase_order_number_seq;

create table if not exists public.purchase_orders (
  id uuid primary key default gen_random_uuid(),
  po_number text not null unique default '',
  supplier_id uuid not null references public.suppliers (id),
  order_date date not null default current_date,
  expected_delivery_date date,
  currency text not null default 'AED',
  status text not null default 'Draft'
    check (status in ('Draft', 'Pending approval', 'Approved', 'Ordered', 'Partially received', 'Received', 'Cancelled')),
  notes text not null default '',
  total_amount numeric(14, 2) not null default 0 check (total_amount >= 0),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists purchase_orders_supplier_idx
  on public.purchase_orders (supplier_id);
create index if not exists purchase_orders_created_idx
  on public.purchase_orders (created_at desc);

create table if not exists public.purchase_order_items (
  id uuid primary key default gen_random_uuid(),
  purchase_order_id uuid not null references public.purchase_orders (id) on delete cascade,
  line_number integer not null check (line_number > 0),
  main_category text not null default '' check (length(btrim(main_category)) <= 100),
  category text not null default '' check (length(btrim(category)) <= 100),
  description text not null,
  quantity numeric(14, 3) not null check (quantity > 0),
  unit_price numeric(14, 2) not null check (unit_price >= 0),
  line_total numeric(14, 2) not null check (line_total >= 0),
  created_at timestamptz not null default now(),
  unique (purchase_order_id, line_number)
);

alter table public.purchase_order_items
  add column if not exists category text not null default '' check (length(btrim(category)) <= 100),
  add column if not exists main_category text not null default '' check (length(btrim(main_category)) <= 100);

create table if not exists public.supplier_invoices (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references public.suppliers (id),
  purchase_order_id uuid references public.purchase_orders (id) on delete set null,
  direct_purchase_id uuid references public.direct_purchases (id) on delete set null,
  invoice_number text not null check (length(btrim(invoice_number)) between 1 and 100),
  invoice_date date not null,
  due_date date,
  currency text not null default 'AED' check (currency ~ '^[A-Z]{3}$'),
  subtotal numeric(14, 2) not null check (subtotal >= 0),
  vat_amount numeric(14, 2) not null default 0 check (vat_amount >= 0),
  total_amount numeric(14, 2) not null check (total_amount > 0 and total_amount = subtotal + vat_amount),
  status text not null default 'Received'
    check (status in ('Received', 'Under review', 'Approved', 'Paid', 'Disputed', 'Voided')),
  reference text not null default '' check (length(reference) <= 100),
  notes text not null default '' check (length(notes) <= 1000),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (due_date is null or due_date >= invoice_date)
);

alter table public.supplier_invoices
  drop constraint if exists supplier_invoices_status_check;
alter table public.supplier_invoices
  add constraint supplier_invoices_status_check
  check (status in ('Received', 'Under review', 'Approved', 'Paid', 'Disputed', 'Voided'));

alter table public.supplier_invoices
  add column if not exists direct_purchase_id uuid references public.direct_purchases (id) on delete set null;

create unique index if not exists supplier_invoices_supplier_number_uidx
  on public.supplier_invoices (supplier_id, lower(btrim(invoice_number)));
create unique index if not exists supplier_invoices_direct_purchase_uidx
  on public.supplier_invoices (direct_purchase_id)
  where direct_purchase_id is not null;
create index if not exists supplier_invoices_date_idx
  on public.supplier_invoices (invoice_date desc);
drop index if exists public.supplier_invoices_due_date_idx;
create index supplier_invoices_due_date_idx
  on public.supplier_invoices (due_date)
  where status not in ('Paid', 'Voided');

create table if not exists public.petty_cash_transactions (
  id uuid primary key default gen_random_uuid(),
  transaction_type text not null
    check (transaction_type in ('opening_balance', 'cash_top_up', 'expense')),
  transaction_date date not null,
  amount numeric(14, 2) not null check (amount >= 0),
  currency text not null check (currency ~ '^[A-Z]{3}$'),
  payment_method text not null
    check (payment_method in ('Cash', 'Card', 'Bank transfer')),
  supplier_id uuid references public.suppliers (id) on delete set null,
  source_invoice_id uuid references public.supplier_invoices (id) on delete set null,
  source_direct_purchase_id uuid references public.direct_purchases (id) on delete set null,
  source_invoice_previous_status text,
  payee text not null default '' check (length(btrim(payee)) <= 100),
  main_category text not null default '' check (length(btrim(main_category)) <= 100),
  category text not null default '' check (length(btrim(category)) <= 100),
  description text not null default '' check (length(btrim(description)) <= 200),
  reference text not null default '' check (length(btrim(reference)) <= 100),
  notes text not null default '' check (length(btrim(notes)) <= 1000),
  status text not null default 'Active' check (status in ('Active', 'Voided')),
  voided_at timestamptz,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  check (
    (transaction_type = 'opening_balance' and payment_method = 'Cash')
    or (transaction_type = 'cash_top_up' and payment_method = 'Cash' and amount > 0)
    or (
      transaction_type = 'expense'
      and amount > 0
      and length(btrim(payee)) between 1 and 100
      and length(btrim(category)) between 1 and 100
      and length(btrim(description)) between 1 and 200
    )
  ),
  check (
    (status = 'Active' and voided_at is null)
    or (status = 'Voided' and voided_at is not null)
  ),
  check (
    source_invoice_previous_status is null
    or (source_invoice_id is not null
      and source_invoice_previous_status in ('Received', 'Under review', 'Approved'))
  )
);

alter table public.petty_cash_transactions
  add column if not exists source_invoice_id uuid references public.supplier_invoices (id) on delete set null,
  add column if not exists source_direct_purchase_id uuid references public.direct_purchases (id) on delete set null,
  add column if not exists source_invoice_previous_status text,
  add column if not exists main_category text not null default '' check (length(btrim(main_category)) <= 100);

alter table public.petty_cash_transactions
  drop constraint if exists petty_cash_transactions_source_invoice_previous_status_check;
alter table public.petty_cash_transactions
  add constraint petty_cash_transactions_source_invoice_previous_status_check check (
    source_invoice_previous_status is null
    or (source_invoice_id is not null
      and source_invoice_previous_status in ('Received', 'Under review', 'Approved'))
  );

alter table public.petty_cash_transactions
  drop constraint if exists petty_cash_transactions_source_payment_check;
alter table public.petty_cash_transactions
  add constraint petty_cash_transactions_source_payment_check check (
    (source_invoice_id is null and source_direct_purchase_id is null)
    or (transaction_type = 'expense' and payment_method = 'Cash')
  );

create unique index if not exists petty_cash_transactions_source_invoice_uidx
  on public.petty_cash_transactions (source_invoice_id)
  where source_invoice_id is not null and status = 'Active';
create unique index if not exists petty_cash_transactions_source_purchase_uidx
  on public.petty_cash_transactions (source_direct_purchase_id)
  where source_direct_purchase_id is not null and status = 'Active';

create unique index if not exists petty_cash_single_active_opening_uidx
  on public.petty_cash_transactions (transaction_type)
  where transaction_type = 'opening_balance' and status = 'Active';
create index if not exists petty_cash_transactions_date_idx
  on public.petty_cash_transactions (transaction_date desc);

create table if not exists public.petty_cash_reconciliations (
  id uuid primary key default gen_random_uuid(),
  reconciliation_date date not null,
  currency text not null check (currency ~ '^[A-Z]{3}$'),
  expected_cash numeric(14, 2) not null,
  counted_cash numeric(14, 2) not null check (counted_cash >= 0),
  variance numeric(14, 2) not null,
  notes text not null default '' check (length(btrim(notes)) <= 1000),
  denomination_counts jsonb not null default '[]'::jsonb
    check (jsonb_typeof(denomination_counts) = 'array'),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  check (variance = counted_cash - expected_cash)
);

alter table public.petty_cash_reconciliations
  add column if not exists denomination_counts jsonb not null default '[]'::jsonb;

create index if not exists petty_cash_reconciliations_date_idx
  on public.petty_cash_reconciliations (reconciliation_date desc);

create or replace function public.expense_category_seed_mappings()
returns table(main_category text, expense_line_item text)
language sql
immutable
set search_path = public
as $$
  values
    ('Repairs & Maintenance (Facility & Machinery)', 'AC Maintenance'),
    ('Staff & Payroll', 'Accommodation Expense'),
    ('Staff & Payroll', 'Advance Salary'),
    ('Repairs & Maintenance (Facility & Machinery)', 'Building Maintenance'),
    ('Fleet, Fuel & Vehicle Expenses', 'Car Maintenance'),
    ('Food & Staff Welfare', 'Food - Office'),
    ('Food & Staff Welfare', 'Food - Outside Visit / Delivery'),
    ('Food & Staff Welfare', 'Food - Production Team'),
    ('Fleet, Fuel & Vehicle Expenses', 'Fuel - Honda HRV'),
    ('Fleet, Fuel & Vehicle Expenses', 'Fuel - Lite Ace'),
    ('Fleet, Fuel & Vehicle Expenses', 'Fuel - Nissan Sunny'),
    ('Fleet, Fuel & Vehicle Expenses', 'Fleet Expense'),
    ('Repairs & Maintenance (Facility & Machinery)', 'Machine Maintenance'),
    ('Miscellaneous', 'Misc.'),
    ('Office & Admin Expenses', 'Mobile Account Recharge.'),
    ('Food & Staff Welfare', 'Office Groceries'),
    ('Delivery & Logistics', 'Offline Delivery Charges'),
    ('Delivery & Logistics', 'Online Delivery Charges'),
    ('Fleet, Fuel & Vehicle Expenses', 'Parking Expense'),
    ('Office & Admin Expenses', 'Purchase - Computer Accessories'),
    ('Production & Raw Materials', 'Purchase - Crystal Sheet / Items'),
    ('Repairs & Maintenance (Facility & Machinery)', 'Purchase - Machine Equip.'),
    ('Repairs & Maintenance (Facility & Machinery)', 'Purchase - Machine Maintenance'),
    ('Outsourced Production & Fabrication', 'Purchase - Metal Cutting / Etching / Plating'),
    ('Outsourced Production & Fabrication', 'Purchase - Branding / Etching / Engraving'),
    ('Office & Admin Expenses', 'Purchase - Office Equip.'),
    ('Production & Raw Materials', 'Purchase - Packing Material'),
    ('Production & Raw Materials', 'Purchase - Printing Press Items'),
    ('Production & Raw Materials', 'Purchase - Production Material'),
    ('Production & Raw Materials', 'Purchase - Promotional Items'),
    ('Production & Raw Materials', 'Purchase - Raw Material - Glass'),
    ('Office & Admin Expenses', 'Purchase - Stationary'),
    ('Production & Raw Materials', 'Purchase - UV Machine Ink'),
    ('Production & Raw Materials', 'Purchase - Velvet Box'),
    ('Production & Raw Materials', 'Purchase - Wooden Item / Box / Base'),
    ('Refundable Deposits', 'Sample Deposit - Promotional Items'),
    ('Refundable Deposits', 'Sample Deposit'),
    ('Travel', 'Travel Expense'),
    ('Travel', 'Air Travel Expense'),
    ('Outsourced Production & Fabrication', 'Water Jet Cutting Charges'),
    ('Staff & Payroll', 'Full & Final Settlement')
$$;

revoke all on function public.expense_category_seed_mappings() from public;

create or replace function public.build_expense_category_mappings()
returns jsonb
language sql
stable
set search_path = public
as $$
  with seed as (
    select * from public.expense_category_seed_mappings()
  ),
  existing_mappings as (
    select coalesce(nullif(btrim(item.main_category), ''), seed.main_category, btrim(item.category)) as main_category,
      btrim(item.category) as expense_line_item
    from public.direct_purchase_items as item
    left join seed on lower(seed.expense_line_item) = lower(btrim(item.category))
    where length(btrim(item.category)) between 1 and 100
    union all
    select coalesce(nullif(btrim(item.main_category), ''), seed.main_category, btrim(item.category)),
      btrim(item.category)
    from public.purchase_order_items as item
    left join seed on lower(seed.expense_line_item) = lower(btrim(item.category))
    where length(btrim(item.category)) between 1 and 100
    union all
    select coalesce(nullif(btrim(transaction.main_category), ''), seed.main_category, btrim(transaction.category)),
      btrim(transaction.category)
    from public.petty_cash_transactions as transaction
    left join seed on lower(seed.expense_line_item) = lower(btrim(transaction.category))
    where length(btrim(transaction.category)) between 1 and 100
    union all
    select coalesce(seed.main_category, btrim(category.value)), btrim(category.value)
    from public.company_settings as settings
    cross join lateral unnest(settings.expense_categories) as category(value)
    left join seed on lower(seed.expense_line_item) = lower(btrim(category.value))
    where length(btrim(category.value)) between 1 and 100
      and lower(btrim(category.value)) <> 'test'
    union all
    select btrim(mapping.value->>'mainCategory'), btrim(mapping.value->>'expenseLineItem')
    from public.company_settings as settings
    cross join lateral jsonb_array_elements(settings.expense_category_mappings) as mapping(value)
    where jsonb_typeof(mapping.value) = 'object'
      and length(btrim(mapping.value->>'mainCategory')) between 1 and 100
      and length(btrim(mapping.value->>'expenseLineItem')) between 1 and 100
  ),
  all_mappings as (
    select main_category, expense_line_item from seed
    union all
    select main_category, expense_line_item from existing_mappings
  ),
  deduplicated as (
    select main_category, expense_line_item,
      row_number() over (
        partition by lower(main_category), lower(expense_line_item)
        order by main_category, expense_line_item
      ) as row_num
    from all_mappings
    where length(btrim(main_category)) between 1 and 100
      and length(btrim(expense_line_item)) between 1 and 100
  )
  select coalesce(
    jsonb_agg(
      jsonb_build_object('mainCategory', main_category, 'expenseLineItem', expense_line_item)
      order by lower(main_category), lower(expense_line_item), main_category, expense_line_item
    ),
    '[]'::jsonb
  )
  from deduplicated
  where row_num = 1;
$$;

revoke all on function public.build_expense_category_mappings() from public;

do $$
declare
  v_categories text[];
  v_seed_upgrade boolean;
begin
  select not expense_category_mappings_initialized
    or expense_category_mappings_seed_version < 2
  into v_seed_upgrade
  from public.company_settings
  where id;
  if not found then
    v_seed_upgrade := true;
  end if;

  update public.direct_purchase_items as item
  set main_category = coalesce(seed.main_category, btrim(item.category))
  from (
    values
      ('AC Maintenance', 'Repairs & Maintenance (Facility & Machinery)'),
      ('Accommodation Expense', 'Staff & Payroll'),
      ('Advance Salary', 'Staff & Payroll'),
      ('Building Maintenance', 'Repairs & Maintenance (Facility & Machinery)'),
      ('Car Maintenance', 'Fleet, Fuel & Vehicle Expenses'),
      ('Food - Office', 'Food & Staff Welfare'),
      ('Food - Outside Visit / Delivery', 'Food & Staff Welfare'),
      ('Food - Production Team', 'Food & Staff Welfare'),
      ('Fuel - Honda HRV', 'Fleet, Fuel & Vehicle Expenses'),
      ('Fuel - Lite Ace', 'Fleet, Fuel & Vehicle Expenses')
  ) as seed(expense_line_item, main_category)
  where item.main_category = ''
    and lower(seed.expense_line_item) = lower(btrim(item.category));
  update public.direct_purchase_items
  set main_category = btrim(category)
  where main_category = '' and length(btrim(category)) between 1 and 100;

  update public.purchase_order_items as item
  set main_category = coalesce(seed.main_category, btrim(item.category))
  from (
    values
      ('AC Maintenance', 'Repairs & Maintenance (Facility & Machinery)'),
      ('Accommodation Expense', 'Staff & Payroll'),
      ('Advance Salary', 'Staff & Payroll'),
      ('Building Maintenance', 'Repairs & Maintenance (Facility & Machinery)'),
      ('Car Maintenance', 'Fleet, Fuel & Vehicle Expenses'),
      ('Food - Office', 'Food & Staff Welfare'),
      ('Food - Outside Visit / Delivery', 'Food & Staff Welfare'),
      ('Food - Production Team', 'Food & Staff Welfare'),
      ('Fuel - Honda HRV', 'Fleet, Fuel & Vehicle Expenses'),
      ('Fuel - Lite Ace', 'Fleet, Fuel & Vehicle Expenses')
  ) as seed(expense_line_item, main_category)
  where item.main_category = ''
    and lower(seed.expense_line_item) = lower(btrim(item.category));
  update public.purchase_order_items
  set main_category = btrim(category)
  where main_category = '' and length(btrim(category)) between 1 and 100;

  update public.petty_cash_transactions as transaction
  set main_category = coalesce(seed.main_category, btrim(transaction.category))
  from (
    values
      ('AC Maintenance', 'Repairs & Maintenance (Facility & Machinery)'),
      ('Accommodation Expense', 'Staff & Payroll'),
      ('Advance Salary', 'Staff & Payroll'),
      ('Building Maintenance', 'Repairs & Maintenance (Facility & Machinery)'),
      ('Car Maintenance', 'Fleet, Fuel & Vehicle Expenses'),
      ('Food - Office', 'Food & Staff Welfare'),
      ('Food - Outside Visit / Delivery', 'Food & Staff Welfare'),
      ('Food - Production Team', 'Food & Staff Welfare'),
      ('Fuel - Honda HRV', 'Fleet, Fuel & Vehicle Expenses'),
      ('Fuel - Lite Ace', 'Fleet, Fuel & Vehicle Expenses')
  ) as seed(expense_line_item, main_category)
  where transaction.main_category = ''
    and lower(seed.expense_line_item) = lower(btrim(transaction.category));
  update public.petty_cash_transactions
  set main_category = btrim(category)
  where main_category = '' and length(btrim(category)) between 1 and 100;

  update public.direct_purchases as purchase
  set main_category = item.main_category
  from public.direct_purchase_items as item
  where item.direct_purchase_id = purchase.id and item.line_number = 1
    and purchase.main_category = '';

  select coalesce(array_agg(category order by lower(category), category), array[]::text[])
  into v_categories
  from (
    select min(btrim(category)) as category
    from (
      select category from public.direct_purchase_items
      union all
      select category from public.purchase_order_items
      union all
      select category from public.petty_cash_transactions
    ) as existing_categories
    where length(btrim(category)) between 1 and 100
    group by lower(btrim(category))
  ) as categories;

  insert into public.company_settings (
    id, expense_categories, expense_categories_initialized,
    expense_category_mappings, expense_category_mappings_initialized,
    expense_category_mappings_seed_version
  )
  values (true, v_categories, true, public.build_expense_category_mappings(), true, 2)
  on conflict (id) do update
    set expense_categories = case
          when not public.company_settings.expense_categories_initialized then excluded.expense_categories
          else public.company_settings.expense_categories
        end,
        expense_categories_initialized = true,
        expense_category_mappings = case
          when not public.company_settings.expense_category_mappings_initialized
            or public.company_settings.expense_category_mappings_seed_version < 2
            then excluded.expense_category_mappings
          else public.company_settings.expense_category_mappings
        end,
        expense_category_mappings_initialized = true,
        expense_category_mappings_seed_version = greatest(
          public.company_settings.expense_category_mappings_seed_version,
          excluded.expense_category_mappings_seed_version
        );

  if v_seed_upgrade then
    update public.direct_purchase_items as item
    set main_category = seed.main_category
    from public.expense_category_seed_mappings() as seed
    where lower(item.category) = lower(seed.expense_line_item)
      and (item.main_category = '' or lower(item.main_category) = lower(item.category));

    update public.purchase_order_items as item
    set main_category = seed.main_category
    from public.expense_category_seed_mappings() as seed
    where lower(item.category) = lower(seed.expense_line_item)
      and (item.main_category = '' or lower(item.main_category) = lower(item.category));

    update public.petty_cash_transactions as transaction
    set main_category = seed.main_category
    from public.expense_category_seed_mappings() as seed
    where lower(transaction.category) = lower(seed.expense_line_item)
      and (transaction.main_category = '' or lower(transaction.main_category) = lower(transaction.category));

    update public.direct_purchases as purchase
    set main_category = item.main_category
    from public.direct_purchase_items as item
    where item.direct_purchase_id = purchase.id and item.line_number = 1
      and (purchase.main_category = '' or lower(purchase.main_category) = lower(purchase.category));
  end if;
end;
$$;

create or replace function public.current_app_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.user_roles where user_id = auth.uid();
$$;

create or replace function public.restore_workspace_backup(p_backup jsonb)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_data jsonb;
  v_role text := public.current_app_role();
  v_current_sequence bigint;
  v_restored_sequence bigint;
  v_sequence_is_called boolean;
begin
  if v_role is distinct from 'admin' then
    raise exception 'Only a workspace administrator can restore a backup.';
  end if;
  if p_backup is null or octet_length(p_backup::text) > 26214400
    or p_backup->>'application' not in ('Vendora', 'Sourcewise')
    or p_backup->'formatVersion' is distinct from '2'::jsonb
    or p_backup->>'dataMode' is distinct from 'cloud' then
    raise exception 'This is not a supported Vendora cloud backup (format version 2).';
  end if;
  v_data := p_backup->'data';
  if jsonb_typeof(v_data) is distinct from 'object'
    or jsonb_typeof(v_data->'suppliers') is distinct from 'array'
    or jsonb_typeof(v_data->'monthlySpend') is distinct from 'array'
    or jsonb_typeof(v_data->'directPurchases') is distinct from 'array'
    or jsonb_typeof(v_data->'purchaseOrders') is distinct from 'array'
    or jsonb_typeof(v_data->'invoices') is distinct from 'array'
    or jsonb_typeof(v_data->'pettyCashTransactions') is distinct from 'array'
    or jsonb_typeof(v_data->'pettyCashReconciliations') is distinct from 'array'
    or (v_data ? 'contracts' and jsonb_typeof(v_data->'contracts') is distinct from 'array')
    or jsonb_typeof(v_data->'companySettings') is distinct from 'object'
    or (v_data->'companySettings' ? 'expenseCategories'
      and jsonb_typeof(v_data->'companySettings'->'expenseCategories') is distinct from 'array')
    or (v_data->'companySettings' ? 'expenseCategoryMappings'
      and jsonb_typeof(v_data->'companySettings'->'expenseCategoryMappings') is distinct from 'array') then
    raise exception 'The workspace backup is incomplete or has an invalid format.';
  end if;
  if v_data->'companySettings' ? 'expenseCategories' and (
    jsonb_array_length(v_data->'companySettings'->'expenseCategories') > 100
    or exists (
      select 1
      from jsonb_array_elements(v_data->'companySettings'->'expenseCategories') as category(value)
      where jsonb_typeof(category.value) is distinct from 'string'
        or length(btrim(category.value #>> '{}')) not between 1 and 100
    )
    or exists (
      select lower(btrim(category.value #>> '{}'))
      from jsonb_array_elements(v_data->'companySettings'->'expenseCategories') as category(value)
      group by lower(btrim(category.value #>> '{}'))
      having count(*) > 1
    )
  ) then
    raise exception 'The workspace backup contains invalid expense categories.';
  end if;
  if v_data->'companySettings' ? 'expenseCategoryMappings' and (
    jsonb_array_length(v_data->'companySettings'->'expenseCategoryMappings') > 500
    or exists (
      select 1
      from jsonb_array_elements(v_data->'companySettings'->'expenseCategoryMappings') as mapping(value)
      where jsonb_typeof(mapping.value) is distinct from 'object'
        or jsonb_typeof(mapping.value->'mainCategory') is distinct from 'string'
        or jsonb_typeof(mapping.value->'expenseLineItem') is distinct from 'string'
        or length(btrim(mapping.value->>'mainCategory')) not between 1 and 100
        or length(btrim(mapping.value->>'expenseLineItem')) not between 1 and 100
    )
    or exists (
      select lower(btrim(mapping.value->>'mainCategory')),
        lower(btrim(mapping.value->>'expenseLineItem'))
      from jsonb_array_elements(v_data->'companySettings'->'expenseCategoryMappings') as mapping(value)
      group by lower(btrim(mapping.value->>'mainCategory')),
        lower(btrim(mapping.value->>'expenseLineItem'))
      having count(*) > 1
    )
  ) then
    raise exception 'The workspace backup contains invalid expense category mappings.';
  end if;
  if jsonb_array_length(v_data->'suppliers') > 25000
    or jsonb_array_length(v_data->'monthlySpend') > 25000
    or jsonb_array_length(v_data->'directPurchases') > 25000
    or jsonb_array_length(v_data->'purchaseOrders') > 25000
    or jsonb_array_length(v_data->'invoices') > 25000
    or jsonb_array_length(v_data->'pettyCashTransactions') > 25000
    or jsonb_array_length(v_data->'pettyCashReconciliations') > 25000
    or coalesce(jsonb_array_length(v_data->'contracts'), 0) > 25000 then
    raise exception 'The workspace backup contains more records than the restore limit allows.';
  end if;

  lock table public.company_settings, public.suppliers, public.supplier_monthly_spend,
    public.supplier_contracts, public.direct_purchases, public.direct_purchase_items, public.purchase_orders,
    public.purchase_order_items, public.supplier_invoices, public.petty_cash_transactions,
    public.petty_cash_reconciliations in access exclusive mode;

  delete from public.supplier_invoices;
  delete from public.direct_purchase_items;
  delete from public.purchase_order_items;
  delete from public.petty_cash_transactions;
  delete from public.petty_cash_reconciliations;
  delete from public.supplier_monthly_spend;
  delete from public.supplier_contracts;
  delete from public.direct_purchases;
  delete from public.purchase_orders;
  delete from public.suppliers;
  delete from public.company_settings;

  insert into public.company_settings (
    id, company_name, contact_email, phone, website, address, vat_trn, logo_data_url,
    expense_categories, expense_categories_initialized,
    expense_category_mappings, expense_category_mappings_initialized,
    expense_category_mappings_seed_version
  )
  select
    true, x."companyName", coalesce(x."contactEmail", ''), coalesce(x.phone, ''),
    coalesce(x.website, ''), coalesce(x.address, ''), coalesce(x."vatTrn", ''),
    coalesce(x."logoDataUrl", ''), coalesce(x."expenseCategories", array[]::text[]),
    v_data->'companySettings' ? 'expenseCategories',
    coalesce(x."expenseCategoryMappings", '[]'::jsonb),
    v_data->'companySettings' ? 'expenseCategoryMappings',
    case when v_data->'companySettings' ? 'expenseCategoryMappings' then 2 else 0 end
  from jsonb_to_record(v_data->'companySettings') as x(
    "companyName" text, "contactEmail" text, phone text, website text, address text,
    "vatTrn" text, "logoDataUrl" text, "expenseCategories" text[],
    "expenseCategoryMappings" jsonb
  );

  insert into public.suppliers (
    id, supplier_code, company_name, trade_name, category, industry_type, contact_person,
    email, phone, mobile, street_address, city, country, vat_registration_number,
    payment_terms, currency, internal_notes, status, spend, risk_level
  )
  select x.id, x."supplierCode", x.name, coalesce(x."tradeName", ''), x.category,
    coalesce(x."industryType", ''), coalesce(x."contactPerson", ''), coalesce(x.email, ''),
    coalesce(x.phone, ''), coalesce(x.mobile, ''), coalesce(x."streetAddress", ''),
    coalesce(x.city, ''), coalesce(x.country, ''), coalesce(x."vatRegistrationNumber", ''),
    coalesce(x."paymentTerms", '30 Days'), coalesce(x.currency, 'AED'),
    coalesce(x."internalNotes", ''), coalesce(x.status, 'Pending'), coalesce(x.spend, 0),
    coalesce(x.risk, 'Low')
  from jsonb_to_recordset(v_data->'suppliers') as x(
    id uuid, "supplierCode" text, name text, "tradeName" text, category text,
    "industryType" text, "contactPerson" text, email text, phone text, mobile text,
    "streetAddress" text, city text, country text, "vatRegistrationNumber" text,
    "paymentTerms" text, currency text, "internalNotes" text, status text, spend numeric,
    risk text
  );

  insert into public.supplier_contracts (
    id, supplier_id, contract_reference, start_date, end_date, contract_value,
    currency, status, notes, created_at, updated_at
  )
  select x.id, x."supplierId", btrim(x."contractReference"), x."startDate"::date,
    nullif(x."endDate", '')::date, x."contractValue", x.currency, x.status,
    coalesce(x.notes, ''), coalesce(nullif(x."createdAt", '')::timestamptz, now()),
    coalesce(nullif(x."updatedAt", '')::timestamptz, now())
  from jsonb_to_recordset(coalesce(v_data->'contracts', '[]'::jsonb)) as x(
    id uuid, "supplierId" uuid, "contractReference" text, "startDate" text,
    "endDate" text, "contractValue" numeric, currency text, status text, notes text,
    "createdAt" text, "updatedAt" text
  );

  insert into public.supplier_monthly_spend (supplier_id, spend_month, amount, currency)
  select x."supplierId", (x.month || '-01')::date, x.amount, coalesce(x.currency, 'AED')
  from jsonb_to_recordset(v_data->'monthlySpend') as x(
    "supplierId" uuid, month text, amount numeric, currency text
  );

  insert into public.direct_purchases (
    id, supplier_id, purchase_date, main_category, category, description, amount, currency,
    invoice_number, reference, notes, created_at, updated_at
  )
  select x.id, x."supplierId", x."purchaseDate"::date, coalesce(x."mainCategory", ''), x.category,
    x.description, x.amount,
    x.currency, coalesce(x."invoiceNumber", ''), coalesce(x.reference, ''), coalesce(x.notes, ''),
    coalesce(nullif(x."createdAt", '')::timestamptz, now()),
    coalesce(nullif(x."updatedAt", '')::timestamptz, now())
  from jsonb_to_recordset(v_data->'directPurchases') as x(
    id uuid, "supplierId" uuid, "purchaseDate" text, "mainCategory" text,
    category text, description text,
    amount numeric, currency text, "invoiceNumber" text, reference text, notes text,
    "createdAt" text, "updatedAt" text
  );

  insert into public.direct_purchase_items (
    id, direct_purchase_id, line_number, main_category, category, description, quantity, unit_price, line_total
  )
  select item.id, purchase.id, item_json.ordinality::integer, coalesce(item."mainCategory", ''), item.category, item.description,
    item.quantity, item."unitPrice", item."lineTotal"
  from jsonb_to_recordset(v_data->'directPurchases') as purchase(
    id uuid, items jsonb
  )
  cross join lateral jsonb_array_elements(purchase.items) with ordinality
    as item_json(value, ordinality)
  cross join lateral jsonb_to_record(item_json.value) as item(
    id uuid, "mainCategory" text, category text, description text, quantity numeric,
    "unitPrice" numeric, "lineTotal" numeric
  );

  insert into public.purchase_orders (
    id, po_number, supplier_id, order_date, expected_delivery_date, currency, status,
    notes, total_amount, created_at
  )
  select x.id, x."poNumber", x."supplierId", x."orderDate"::date,
    nullif(x."expectedDeliveryDate", '')::date, x.currency, x.status,
    coalesce(x.notes, ''), x."totalAmount",
    coalesce(nullif(x."createdAt", '')::timestamptz, now())
  from jsonb_to_recordset(v_data->'purchaseOrders') as x(
    id uuid, "poNumber" text, "supplierId" uuid, "orderDate" text,
    "expectedDeliveryDate" text, currency text, status text, notes text,
    "totalAmount" numeric, "createdAt" text
  );

  insert into public.purchase_order_items (
    id, purchase_order_id, line_number, main_category, category, description, quantity, unit_price, line_total
  )
  select item.id, purchase.id, item_json.ordinality::integer, coalesce(item."mainCategory", ''),
    coalesce(item.category, ''), item.description,
    item.quantity, item."unitPrice", item."lineTotal"
  from jsonb_to_recordset(v_data->'purchaseOrders') as purchase(
    id uuid, items jsonb
  )
  cross join lateral jsonb_array_elements(purchase.items) with ordinality
    as item_json(value, ordinality)
  cross join lateral jsonb_to_record(item_json.value) as item(
    id uuid, "mainCategory" text, category text, description text, quantity numeric,
    "unitPrice" numeric, "lineTotal" numeric
  );

  insert into public.supplier_invoices (
    id, supplier_id, purchase_order_id, direct_purchase_id, invoice_number,
    invoice_date, due_date, currency, subtotal, vat_amount, total_amount, status,
    reference, notes, created_at, updated_at
  )
  select x.id, x."supplierId", nullif(x."purchaseOrderId", '')::uuid,
    nullif(x."directPurchaseId", '')::uuid, x."invoiceNumber", x."invoiceDate"::date,
    nullif(x."dueDate", '')::date, x.currency, x.subtotal, x."vatAmount",
    x.subtotal + x."vatAmount", x.status, coalesce(x.reference, ''), coalesce(x.notes, ''),
    coalesce(nullif(x."createdAt", '')::timestamptz, now()),
    coalesce(nullif(x."updatedAt", '')::timestamptz, now())
  from jsonb_to_recordset(v_data->'invoices') as x(
    id uuid, "supplierId" uuid, "purchaseOrderId" text, "directPurchaseId" text,
    "invoiceNumber" text, "invoiceDate" text, "dueDate" text, currency text,
    subtotal numeric, "vatAmount" numeric, status text, reference text, notes text,
    "createdAt" text, "updatedAt" text
  );

  insert into public.petty_cash_transactions (
    id, transaction_type, transaction_date, amount, currency, payment_method, supplier_id,
    source_invoice_id, source_direct_purchase_id, source_invoice_previous_status,
    payee, main_category, category, description, reference, notes, status, voided_at, created_at
  )
  select x.id, x.type, x."transactionDate"::date, x.amount, x.currency, x."paymentMethod",
    nullif(x."supplierId", '')::uuid, nullif(x."sourceInvoiceId", '')::uuid,
    nullif(x."sourceDirectPurchaseId", '')::uuid, nullif(x."sourceInvoicePreviousStatus", ''),
    coalesce(x.payee, ''),
    coalesce(x."mainCategory", ''), coalesce(x.category, ''),
    coalesce(x.description, ''), coalesce(x.reference, ''), coalesce(x.notes, ''),
    x.status, nullif(x."voidedAt", '')::timestamptz,
    coalesce(nullif(x."createdAt", '')::timestamptz, now())
  from jsonb_to_recordset(v_data->'pettyCashTransactions') as x(
    id uuid, type text, "transactionDate" text, amount numeric, currency text,
    "paymentMethod" text, "supplierId" text, "sourceInvoiceId" text,
    "sourceDirectPurchaseId" text, "sourceInvoicePreviousStatus" text,
    payee text, "mainCategory" text, category text, description text,
    reference text, notes text, status text, "voidedAt" text, "createdAt" text
  );

  insert into public.petty_cash_reconciliations (
    id, reconciliation_date, expected_cash, counted_cash, variance, currency,
    denomination_counts, notes, created_at
  )
  select x.id, x."reconciliationDate"::date, x."expectedCash", x."countedCash",
    x.variance, x.currency, coalesce(x."denominationCounts", '[]'::jsonb), coalesce(x.notes, ''),
    coalesce(nullif(x."createdAt", '')::timestamptz, now())
  from jsonb_to_recordset(v_data->'pettyCashReconciliations') as x(
    id uuid, "reconciliationDate" text, "expectedCash" numeric, "countedCash" numeric,
    variance numeric, currency text, "denominationCounts" jsonb, notes text, "createdAt" text
  );

  update public.direct_purchase_items as item
  set main_category = seed.main_category
  from (
    values
      ('AC Maintenance', 'Repairs & Maintenance (Facility & Machinery)'),
      ('Accommodation Expense', 'Staff & Payroll'),
      ('Advance Salary', 'Staff & Payroll'),
      ('Building Maintenance', 'Repairs & Maintenance (Facility & Machinery)'),
      ('Car Maintenance', 'Fleet, Fuel & Vehicle Expenses'),
      ('Food - Office', 'Food & Staff Welfare'),
      ('Food - Outside Visit / Delivery', 'Food & Staff Welfare'),
      ('Food - Production Team', 'Food & Staff Welfare'),
      ('Fuel - Honda HRV', 'Fleet, Fuel & Vehicle Expenses'),
      ('Fuel - Lite Ace', 'Fleet, Fuel & Vehicle Expenses')
  ) as seed(expense_line_item, main_category)
  where item.main_category = ''
    and lower(seed.expense_line_item) = lower(btrim(item.category));
  update public.direct_purchase_items
  set main_category = btrim(category)
  where main_category = '' and length(btrim(category)) between 1 and 100;

  update public.purchase_order_items as item
  set main_category = seed.main_category
  from (
    values
      ('AC Maintenance', 'Repairs & Maintenance (Facility & Machinery)'),
      ('Accommodation Expense', 'Staff & Payroll'),
      ('Advance Salary', 'Staff & Payroll'),
      ('Building Maintenance', 'Repairs & Maintenance (Facility & Machinery)'),
      ('Car Maintenance', 'Fleet, Fuel & Vehicle Expenses'),
      ('Food - Office', 'Food & Staff Welfare'),
      ('Food - Outside Visit / Delivery', 'Food & Staff Welfare'),
      ('Food - Production Team', 'Food & Staff Welfare'),
      ('Fuel - Honda HRV', 'Fleet, Fuel & Vehicle Expenses'),
      ('Fuel - Lite Ace', 'Fleet, Fuel & Vehicle Expenses')
  ) as seed(expense_line_item, main_category)
  where item.main_category = ''
    and lower(seed.expense_line_item) = lower(btrim(item.category));
  update public.purchase_order_items
  set main_category = btrim(category)
  where main_category = '' and length(btrim(category)) between 1 and 100;

  update public.petty_cash_transactions as transaction
  set main_category = seed.main_category
  from (
    values
      ('AC Maintenance', 'Repairs & Maintenance (Facility & Machinery)'),
      ('Accommodation Expense', 'Staff & Payroll'),
      ('Advance Salary', 'Staff & Payroll'),
      ('Building Maintenance', 'Repairs & Maintenance (Facility & Machinery)'),
      ('Car Maintenance', 'Fleet, Fuel & Vehicle Expenses'),
      ('Food - Office', 'Food & Staff Welfare'),
      ('Food - Outside Visit / Delivery', 'Food & Staff Welfare'),
      ('Food - Production Team', 'Food & Staff Welfare'),
      ('Fuel - Honda HRV', 'Fleet, Fuel & Vehicle Expenses'),
      ('Fuel - Lite Ace', 'Fleet, Fuel & Vehicle Expenses')
  ) as seed(expense_line_item, main_category)
  where transaction.main_category = ''
    and lower(seed.expense_line_item) = lower(btrim(transaction.category));
  update public.petty_cash_transactions
  set main_category = btrim(category)
  where main_category = '' and length(btrim(category)) between 1 and 100;

  update public.direct_purchases as purchase
  set main_category = item.main_category
  from public.direct_purchase_items as item
  where item.direct_purchase_id = purchase.id and item.line_number = 1
    and purchase.main_category = '';

  update public.company_settings as settings
  set expense_categories = (
      select coalesce(array_agg(category order by lower(category), category), array[]::text[])
      from (
        select min(btrim(category)) as category
        from (
          select category from public.direct_purchase_items
          union all
          select category from public.purchase_order_items
          union all
          select category from public.petty_cash_transactions
        ) as existing_categories
        where length(btrim(category)) between 1 and 100
        group by lower(btrim(category))
      ) as categories
    ),
    expense_categories_initialized = true
  where settings.id and not settings.expense_categories_initialized;

  update public.company_settings
  set expense_category_mappings = public.build_expense_category_mappings(),
      expense_category_mappings_initialized = true,
      expense_category_mappings_seed_version = 2
  where id and (
    not expense_category_mappings_initialized
    or expense_category_mappings_seed_version < 2
  );

  update public.direct_purchase_items as item
  set main_category = seed.main_category
  from public.expense_category_seed_mappings() as seed
  where lower(item.category) = lower(seed.expense_line_item)
    and (item.main_category = '' or lower(item.main_category) = lower(item.category));

  update public.purchase_order_items as item
  set main_category = seed.main_category
  from public.expense_category_seed_mappings() as seed
  where lower(item.category) = lower(seed.expense_line_item)
    and (item.main_category = '' or lower(item.main_category) = lower(item.category));

  update public.petty_cash_transactions as transaction
  set main_category = seed.main_category
  from public.expense_category_seed_mappings() as seed
  where lower(transaction.category) = lower(seed.expense_line_item)
    and (transaction.main_category = '' or lower(transaction.main_category) = lower(transaction.category));

  update public.direct_purchases as purchase
  set main_category = item.main_category
  from public.direct_purchase_items as item
  where item.direct_purchase_id = purchase.id and item.line_number = 1
    and (purchase.main_category = '' or lower(purchase.main_category) = lower(purchase.category));

  if exists (
    select 1
    from public.supplier_invoices as invoice
    left join public.purchase_orders as purchase_order on purchase_order.id = invoice.purchase_order_id
    left join public.direct_purchases as direct_purchase on direct_purchase.id = invoice.direct_purchase_id
    where (invoice.purchase_order_id is not null and invoice.direct_purchase_id is not null)
      or (invoice.purchase_order_id is not null
        and (purchase_order.id is null or purchase_order.supplier_id <> invoice.supplier_id))
      or (invoice.direct_purchase_id is not null
        and (direct_purchase.id is null or direct_purchase.supplier_id <> invoice.supplier_id
          or direct_purchase.currency <> invoice.currency))
  ) then
    raise exception 'An invoice in this backup has an invalid supplier or purchase link.';
  end if;

  select last_value, is_called into v_current_sequence, v_sequence_is_called
  from public.purchase_order_number_seq;
  select coalesce(max(substring(po_number from '([0-9]+)$')::bigint), 0)
    into v_restored_sequence
  from public.purchase_orders
  where po_number ~ '^PO-[0-9]{4}-[0-9]+$';
  if v_restored_sequence > v_current_sequence
    or (v_restored_sequence = v_current_sequence and not v_sequence_is_called) then
    perform setval('public.purchase_order_number_seq', greatest(v_current_sequence, v_restored_sequence), true);
  end if;
end;
$$;

create or replace function public.save_company_settings(
  p_company_name text,
  p_contact_email text,
  p_phone text,
  p_website text,
  p_address text,
  p_vat_trn text,
  p_logo_data_url text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text := public.current_app_role();
  v_logo_data_url text := coalesce(p_logo_data_url, '');
begin
  if v_role is null or v_role not in ('admin', 'manager') then
    raise exception 'Only workspace managers and admins can change company settings.';
  end if;
  if p_company_name is null or length(btrim(p_company_name)) not between 1 and 100
    or length(coalesce(p_contact_email, '')) > 254
    or (length(btrim(coalesce(p_contact_email, ''))) > 0
      and btrim(p_contact_email) !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$')
    or length(coalesce(p_phone, '')) > 40
    or length(coalesce(p_website, '')) > 200
    or (length(btrim(coalesce(p_website, ''))) > 0
      and btrim(p_website) !~ '^https?://[^[:space:]]+$')
    or length(coalesce(p_address, '')) > 300
    or length(coalesce(p_vat_trn, '')) > 50
    or length(v_logo_data_url) > 700000
    or (v_logo_data_url <> ''
      and v_logo_data_url !~ '^data:image/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$') then
    raise exception 'Check the company name, contact details, website, and logo.';
  end if;

  insert into public.company_settings (
    id, company_name, contact_email, phone, website, address, vat_trn, logo_data_url, updated_at
  ) values (
    true, btrim(p_company_name), btrim(coalesce(p_contact_email, '')),
    btrim(coalesce(p_phone, '')), btrim(coalesce(p_website, '')),
    btrim(coalesce(p_address, '')), btrim(coalesce(p_vat_trn, '')),
    v_logo_data_url, now()
  )
  on conflict (id) do update set
    company_name = excluded.company_name,
    contact_email = excluded.contact_email,
    phone = excluded.phone,
    website = excluded.website,
    address = excluded.address,
    vat_trn = excluded.vat_trn,
    logo_data_url = excluded.logo_data_url,
    updated_at = now();
end;
$$;

create or replace function public.save_expense_categories(p_categories text[])
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text := public.current_app_role();
  v_category text;
  v_categories text[] := array[]::text[];
begin
  if v_role is null or v_role not in ('admin', 'manager') then
    raise exception 'Only workspace managers and admins can manage expense categories.';
  end if;
  if p_categories is null or cardinality(p_categories) > 100 then
    raise exception 'Expense categories must be a list of up to 100 entries.';
  end if;

  for v_category in
    select btrim(category.value)
    from unnest(p_categories) as category(value)
  loop
    if v_category is null or length(v_category) not between 1 and 100 then
      raise exception 'Each expense category must contain 1 to 100 characters.';
    end if;
    if exists (
      select 1
      from unnest(v_categories) as saved_category(value)
      where lower(saved_category.value) = lower(v_category)
    ) then
      raise exception 'Expense categories must be unique.';
    end if;
    v_categories := array_append(v_categories, v_category);
  end loop;

  insert into public.company_settings (id, expense_categories, expense_categories_initialized, updated_at)
  values (true, v_categories, true, now())
  on conflict (id) do update
    set expense_categories = excluded.expense_categories,
        expense_categories_initialized = true,
        updated_at = now();
end;
$$;

create or replace function public.save_expense_category_mappings(p_mappings jsonb)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text := public.current_app_role();
  v_mapping jsonb;
  v_main_category text;
  v_expense_line_item text;
  v_mappings jsonb := '[]'::jsonb;
  v_categories text[] := array[]::text[];
begin
  if v_role is null or v_role not in ('admin', 'manager') then
    raise exception 'Only workspace managers and admins can manage expense categories.';
  end if;
  if p_mappings is null or jsonb_typeof(p_mappings) is distinct from 'array' then
    raise exception 'Expense categories must be a list of category and line-item pairs.';
  end if;
  if jsonb_array_length(p_mappings) > 500 then
    raise exception 'You can save up to 500 category and line-item pairs.';
  end if;

  for v_mapping in select value from jsonb_array_elements(p_mappings)
  loop
    if jsonb_typeof(v_mapping) is distinct from 'object'
      or jsonb_typeof(v_mapping->'mainCategory') is distinct from 'string'
      or jsonb_typeof(v_mapping->'expenseLineItem') is distinct from 'string' then
      raise exception 'Each category pair must contain a main category and an expense line item.';
    end if;
    v_main_category := btrim(v_mapping->>'mainCategory');
    v_expense_line_item := btrim(v_mapping->>'expenseLineItem');
    if length(v_main_category) not between 1 and 100
      or length(v_expense_line_item) not between 1 and 100 then
      raise exception 'Each category and line item must contain 1 to 100 characters.';
    end if;
    if exists (
      select 1
      from jsonb_array_elements(v_mappings) as saved(value)
      where lower(saved.value->>'mainCategory') = lower(v_main_category)
        and lower(saved.value->>'expenseLineItem') = lower(v_expense_line_item)
    ) then
      raise exception 'Main category and expense line item pairs must be unique.';
    end if;
    v_mappings := v_mappings || jsonb_build_array(jsonb_build_object(
      'mainCategory', v_main_category,
      'expenseLineItem', v_expense_line_item
    ));
    if not exists (
      select 1
      from unnest(v_categories) as saved(value)
      where lower(saved.value) = lower(v_expense_line_item)
    ) then
      v_categories := array_append(v_categories, v_expense_line_item);
    end if;
  end loop;

  insert into public.company_settings (
    id, expense_categories, expense_categories_initialized,
    expense_category_mappings, expense_category_mappings_initialized,
    expense_category_mappings_seed_version, updated_at
  )
  values (true, v_categories, true, v_mappings, true, 2, now())
  on conflict (id) do update
    set expense_categories = excluded.expense_categories,
        expense_categories_initialized = true,
        expense_category_mappings = excluded.expense_category_mappings,
        expense_category_mappings_initialized = true,
        expense_category_mappings_seed_version = 2,
        updated_at = now();
end;
$$;

create or replace function public.save_petty_cash_transaction(
  p_type text,
  p_date date,
  p_amount numeric,
  p_currency text,
  p_payment_method text,
  p_supplier_id uuid,
  p_payee text,
  p_main_category text,
  p_category text,
  p_description text,
  p_reference text,
  p_notes text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text := public.current_app_role();
  v_fund_currency text;
  v_opening_date date;
  v_transaction_id uuid;
begin
  if v_role is null or v_role not in ('admin', 'manager') then
    raise exception 'Only workspace managers can save petty cash transactions.';
  end if;
  if p_type is null or p_type not in ('opening_balance', 'cash_top_up', 'expense')
    or p_date is null or p_date > current_date then
    raise exception 'Choose a valid petty cash transaction type and date.';
  end if;
  if p_amount is null or p_amount < 0 or p_amount > 999999999999.99
    or round(p_amount, 2) <> p_amount then
    raise exception 'Enter a valid petty cash amount with no more than two decimal places.';
  end if;
  if p_currency is null or p_currency !~ '^[A-Z]{3}$'
    or p_payment_method is null
    or p_payment_method not in ('Cash', 'Card', 'Bank transfer') then
    raise exception 'Choose a valid currency and payment method.';
  end if;
  if length(coalesce(p_payee, '')) > 100
    or length(coalesce(p_main_category, '')) > 100
    or length(coalesce(p_category, '')) > 100
    or length(coalesce(p_description, '')) > 200
    or length(coalesce(p_reference, '')) > 100
    or length(coalesce(p_notes, '')) > 1000 then
    raise exception 'Petty cash details are too long.';
  end if;

  if p_type = 'opening_balance' then
    if p_payment_method <> 'Cash' or p_supplier_id is not null
      or length(btrim(coalesce(p_payee, ''))) > 0
      or length(btrim(coalesce(p_main_category, ''))) > 0
      or length(btrim(coalesce(p_category, ''))) > 0
      or length(btrim(coalesce(p_description, ''))) > 0 then
      raise exception 'An opening balance only needs a date, amount, and fund currency.';
    end if;
    if exists (
      select 1 from public.petty_cash_transactions
      where transaction_type = 'opening_balance' and status = 'Active'
    ) then
      raise exception 'An opening cash balance has already been set.';
    end if;
  else
    select transaction_date, currency
    into v_opening_date, v_fund_currency
    from public.petty_cash_transactions
    where transaction_type = 'opening_balance' and status = 'Active'
    for update;
    if not found then
      raise exception 'Set the opening cash balance before recording transactions.';
    end if;
    if p_date < v_opening_date then
      raise exception 'Transactions must be dated on or after the opening cash balance.';
    end if;
    if p_type = 'cash_top_up' then
      if p_amount <= 0 or p_payment_method <> 'Cash' or p_currency <> v_fund_currency
        or p_supplier_id is not null or length(btrim(coalesce(p_payee, ''))) > 0
        or length(btrim(coalesce(p_main_category, ''))) > 0
        or length(btrim(coalesce(p_category, ''))) > 0
        or length(btrim(coalesce(p_description, ''))) > 0 then
        raise exception 'Cash top-ups must be positive and use the cash fund currency.';
      end if;
    else
      if p_amount <= 0 or length(btrim(coalesce(p_payee, ''))) = 0
        or length(btrim(coalesce(p_main_category, ''))) = 0
        or length(btrim(coalesce(p_category, ''))) = 0
        or length(btrim(coalesce(p_description, ''))) = 0 then
        raise exception 'Expenses need a positive amount, payee, category, and description.';
      end if;
      if p_payment_method = 'Cash' and p_currency <> v_fund_currency then
        raise exception 'Cash expenses must use the cash fund currency.';
      end if;
    end if;
  end if;

  insert into public.petty_cash_transactions (
    transaction_type, transaction_date, amount, currency, payment_method, supplier_id,
    payee, main_category, category, description, reference, notes, created_by
  ) values (
    p_type, p_date, p_amount, p_currency, p_payment_method, p_supplier_id,
    coalesce(p_payee, ''), coalesce(p_main_category, ''), coalesce(p_category, ''), coalesce(p_description, ''),
    coalesce(p_reference, ''), coalesce(p_notes, ''), auth.uid()
  )
  returning id into v_transaction_id;
  return v_transaction_id;
end;
$$;

create or replace function public.save_petty_cash_transaction(
  p_type text,
  p_date date,
  p_amount numeric,
  p_currency text,
  p_payment_method text,
  p_supplier_id uuid,
  p_payee text,
  p_category text,
  p_description text,
  p_reference text,
  p_notes text
)
returns uuid
language sql
security definer
set search_path = public
as $$
  select public.save_petty_cash_transaction(
    p_type, p_date, p_amount, p_currency, p_payment_method, p_supplier_id,
    p_payee, p_category, p_category, p_description, p_reference, p_notes
  );
$$;

create or replace function public.record_petty_cash_source_payment(
  p_source_type text,
  p_source_id uuid,
  p_payment_date date
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text := public.current_app_role();
  v_invoice public.supplier_invoices%rowtype;
  v_purchase public.direct_purchases%rowtype;
  v_invoice_id uuid;
  v_direct_purchase_id uuid;
  v_supplier_id uuid;
  v_supplier_name text;
  v_invoice_status text;
  v_invoice_number text;
  v_currency text;
  v_amount numeric(14, 2);
  v_source_date date;
  v_fund_currency text;
  v_opening_date date;
  v_payee text;
  v_main_category text;
  v_category text;
  v_description text;
  v_reference text;
  v_existing_count integer;
  v_existing_id uuid;
  v_existing_invoice_id uuid;
  v_existing_invoice_previous_status text;
  v_existing_amount numeric(14, 2);
  v_existing_currency text;
  v_transaction_id uuid;
begin
  if v_role is null or v_role not in ('admin', 'manager') then
    raise exception 'Only workspace managers can record petty cash payments.';
  end if;
  if p_source_type is null or p_source_type not in ('invoice', 'direct_purchase') or p_source_id is null
    or p_payment_date is null or p_payment_date > current_date then
    raise exception 'Choose a valid invoice or direct purchase and payment date.';
  end if;

  if p_source_type = 'invoice' then
    select direct_purchase_id into v_direct_purchase_id
    from public.supplier_invoices
    where id = p_source_id;
    if not found then
      raise exception 'Supplier invoice not found.';
    end if;
    if v_direct_purchase_id is not null then
      select * into v_purchase
      from public.direct_purchases
      where id = v_direct_purchase_id
      for update;
      if not found then
        raise exception 'The invoice linked direct purchase could not be found.';
      end if;
    end if;
    select * into v_invoice
    from public.supplier_invoices
    where id = p_source_id
    for update;
    if not found or v_invoice.direct_purchase_id is distinct from v_direct_purchase_id then
      raise exception 'The invoice changed while preparing payment. Refresh and try again.';
    end if;
    v_invoice_id := v_invoice.id;
  elsif p_source_type = 'direct_purchase' then
    select * into v_purchase
    from public.direct_purchases
    where id = p_source_id
    for update;
    if not found then
      raise exception 'Direct purchase not found.';
    end if;
    v_direct_purchase_id := v_purchase.id;
    select * into v_invoice
    from public.supplier_invoices
    where direct_purchase_id = v_direct_purchase_id
    for update;
    if found then
      v_invoice_id := v_invoice.id;
    end if;
  end if;

  if v_invoice_id is not null then
    v_supplier_id := v_invoice.supplier_id;
    v_invoice_status := v_invoice.status;
    v_invoice_number := v_invoice.invoice_number;
    v_currency := v_invoice.currency;
    v_amount := v_invoice.total_amount;
    v_source_date := v_invoice.invoice_date;
    if v_purchase.id is not null then
      if v_purchase.supplier_id <> v_supplier_id or v_purchase.currency <> v_currency then
        raise exception 'The invoice and linked purchase do not match.';
      end if;
      v_source_date := greatest(v_source_date, v_purchase.purchase_date);
      v_main_category := v_purchase.main_category;
      v_category := v_purchase.category;
    else
      v_main_category := 'Invoice';
      v_category := 'Invoice';
    end if;
    v_description := 'Invoice ' || v_invoice_number;
    v_reference := v_invoice_number;
  else
    v_supplier_id := v_purchase.supplier_id;
    v_currency := v_purchase.currency;
    v_amount := v_purchase.amount;
    v_source_date := v_purchase.purchase_date;
    v_main_category := v_purchase.main_category;
    v_category := v_purchase.category;
    v_description := v_purchase.description;
    v_reference := coalesce(nullif(v_purchase.invoice_number, ''), v_purchase.reference);
  end if;

  if v_invoice_status in ('Voided', 'Disputed') then
    raise exception 'Voided or disputed invoices cannot be paid from petty cash.';
  end if;
  select company_name into v_supplier_name
  from public.suppliers
  where id = v_supplier_id;
  if not found or length(btrim(coalesce(v_supplier_name, ''))) not between 1 and 100 then
    raise exception 'The supplier name must be between 1 and 100 characters to record this payment.';
  end if;
  v_payee := btrim(v_supplier_name);

  select count(*) into v_existing_count
  from public.petty_cash_transactions
  where status = 'Active'
    and ((v_invoice_id is not null and source_invoice_id = v_invoice_id)
      or (v_direct_purchase_id is not null and source_direct_purchase_id = v_direct_purchase_id));
  if v_existing_count > 1 then
    raise exception 'More than one petty cash payment is linked to this purchase. Contact an administrator.';
  end if;
  if v_existing_count = 1 then
    select id, amount, currency, source_invoice_id, source_invoice_previous_status
    into v_existing_id, v_existing_amount, v_existing_currency,
      v_existing_invoice_id, v_existing_invoice_previous_status
    from public.petty_cash_transactions
    where status = 'Active'
      and ((v_invoice_id is not null and source_invoice_id = v_invoice_id)
        or (v_direct_purchase_id is not null and source_direct_purchase_id = v_direct_purchase_id))
    for update;
    if v_existing_amount <> v_amount or v_existing_currency <> v_currency then
      raise exception 'The existing petty cash payment amount or currency does not match this source record.';
    end if;
    if v_invoice_id is not null
      and v_existing_invoice_id is not null
      and v_existing_invoice_id <> v_invoice_id then
      raise exception 'This petty cash payment is already linked to another invoice.';
    end if;
    if v_invoice_id is not null and v_invoice_status = 'Paid'
      and v_existing_invoice_id is distinct from v_invoice_id then
      raise exception 'This invoice is already marked paid and has no linked petty cash payment.';
    end if;
    update public.petty_cash_transactions
    set source_invoice_id = coalesce(source_invoice_id, v_invoice_id),
        source_direct_purchase_id = coalesce(source_direct_purchase_id, v_direct_purchase_id),
        source_invoice_previous_status = case
          when v_invoice_id is not null and v_existing_invoice_id is null
            then v_invoice_status
          else v_existing_invoice_previous_status
        end
    where id = v_existing_id;
    if v_invoice_id is not null and v_invoice_status <> 'Paid' then
      update public.supplier_invoices
      set status = 'Paid', updated_at = now()
      where id = v_invoice_id;
    end if;
    return v_existing_id;
  end if;

  if v_invoice_status = 'Paid' then
    raise exception 'This invoice is already marked paid and has no linked petty cash payment.';
  end if;
  if p_payment_date < v_source_date then
    raise exception 'The payment date cannot be before the purchase or invoice date.';
  end if;
  select transaction_date, currency into v_opening_date, v_fund_currency
  from public.petty_cash_transactions
  where transaction_type = 'opening_balance' and status = 'Active'
  for update;
  if not found then
    raise exception 'Set the opening cash balance before recording a petty cash payment.';
  end if;
  if p_payment_date < v_opening_date then
    raise exception 'The payment date cannot be before the opening cash balance.';
  end if;
  if v_currency <> v_fund_currency then
    raise exception 'The source currency must match the petty cash fund currency.';
  end if;

  insert into public.petty_cash_transactions (
    transaction_type, transaction_date, amount, currency, payment_method, supplier_id,
    source_invoice_id, source_direct_purchase_id, source_invoice_previous_status,
    payee, main_category, category, description, reference, notes, created_by
  ) values (
    'expense', p_payment_date, v_amount, v_currency, 'Cash', v_supplier_id,
    v_invoice_id, v_direct_purchase_id,
    case when v_invoice_id is not null then v_invoice_status else null end,
    v_payee, v_main_category, v_category, v_description,
    coalesce(v_reference, ''), 'Recorded from ' || p_source_type, auth.uid()
  )
  returning id into v_transaction_id;
  if v_invoice_id is not null then
    update public.supplier_invoices
    set status = 'Paid', updated_at = now()
    where id = v_invoice_id;
  end if;
  return v_transaction_id;
end;
$$;

create or replace function public.update_petty_cash_transaction(
  p_transaction_id uuid,
  p_date date,
  p_amount numeric,
  p_currency text,
  p_payment_method text,
  p_supplier_id uuid,
  p_payee text,
  p_main_category text,
  p_category text,
  p_description text,
  p_reference text,
  p_notes text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text := public.current_app_role();
  v_transaction public.petty_cash_transactions%rowtype;
  v_fund_currency text;
  v_opening_date date;
begin
  if v_role is null or v_role not in ('admin', 'manager') then
    raise exception 'Only workspace managers can edit petty cash transactions.';
  end if;
  if p_transaction_id is null or p_date is null or p_date > current_date
    or p_amount is null or p_amount < 0 or p_amount > 999999999999.99
    or round(p_amount, 2) <> p_amount
    or p_currency is null or p_currency !~ '^[A-Z]{3}$'
    or length(coalesce(p_reference, '')) > 100
    or length(coalesce(p_notes, '')) > 1000 then
    raise exception 'Enter a valid date, amount, currency, reference, and notes.';
  end if;

  select * into v_transaction
  from public.petty_cash_transactions
  where id = p_transaction_id
  for update;
  if not found or v_transaction.status <> 'Active'
    or v_transaction.transaction_type not in ('opening_balance', 'cash_top_up', 'expense') then
    raise exception 'Only active petty cash transactions can be edited.';
  end if;
  if v_transaction.source_invoice_id is not null
    or v_transaction.source_direct_purchase_id is not null then
    raise exception 'A petty cash payment linked to a purchase cannot be edited.';
  end if;

  if v_transaction.transaction_type = 'opening_balance' then
    if length(btrim(coalesce(p_main_category, ''))) > 0
      or length(btrim(coalesce(p_category, ''))) > 0 then
      raise exception 'An opening balance cannot include expense categories.';
    end if;
  elsif v_transaction.transaction_type = 'cash_top_up' then
    select transaction_date, currency
    into v_opening_date, v_fund_currency
    from public.petty_cash_transactions
    where transaction_type = 'opening_balance' and status = 'Active'
    for update;
    if not found then
      raise exception 'Set the opening cash balance before editing a top-up.';
    end if;
    if p_date < v_opening_date or p_amount <= 0 or p_currency <> v_fund_currency
      or length(btrim(coalesce(p_main_category, ''))) > 0
      or length(btrim(coalesce(p_category, ''))) > 0 then
      raise exception 'Cash top-ups must be positive and use the cash fund currency on or after the opening date.';
    end if;
  else
    if p_amount <= 0
      or p_payment_method not in ('Cash', 'Card', 'Bank transfer')
      or length(coalesce(p_payee, '')) not between 1 and 100
      or length(coalesce(p_main_category, '')) not between 1 and 100
      or length(coalesce(p_category, '')) not between 1 and 100
      or length(coalesce(p_description, '')) not between 1 and 200 then
      raise exception 'Enter a valid expense amount, payment method, payee, category, and description.';
    end if;
    select transaction_date, currency
    into v_opening_date, v_fund_currency
    from public.petty_cash_transactions
    where transaction_type = 'opening_balance' and status = 'Active'
    for update;
    if not found or p_date < v_opening_date then
      raise exception 'Expense dates must be on or after the opening balance date.';
    end if;
  end if;

  if v_transaction.transaction_type = 'expense' then
    update public.petty_cash_transactions
    set transaction_date = p_date,
        amount = p_amount,
        currency = p_currency,
        payment_method = p_payment_method,
        supplier_id = p_supplier_id,
        payee = coalesce(p_payee, ''),
        main_category = coalesce(p_main_category, ''),
        category = coalesce(p_category, ''),
        description = coalesce(p_description, ''),
        reference = coalesce(p_reference, ''),
        notes = coalesce(p_notes, '')
    where id = p_transaction_id;
  else
    update public.petty_cash_transactions
    set transaction_date = p_date,
        amount = p_amount,
        currency = p_currency,
        reference = coalesce(p_reference, ''),
        notes = coalesce(p_notes, '')
    where id = p_transaction_id;
  end if;
  return p_transaction_id;
end;
$$;

create or replace function public.update_petty_cash_transaction(
  p_transaction_id uuid,
  p_date date,
  p_amount numeric,
  p_currency text,
  p_payment_method text,
  p_supplier_id uuid,
  p_payee text,
  p_category text,
  p_description text,
  p_reference text,
  p_notes text
)
returns uuid
language sql
security definer
set search_path = public
as $$
  select public.update_petty_cash_transaction(
    p_transaction_id, p_date, p_amount, p_currency, p_payment_method, p_supplier_id,
    p_payee, p_category, p_category, p_description, p_reference, p_notes
  );
$$;

create or replace function public.delete_petty_cash_transaction(p_transaction_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text := public.current_app_role();
  v_transaction public.petty_cash_transactions%rowtype;
begin
  if v_role is null or v_role not in ('admin', 'manager') then
    raise exception 'Only workspace managers can delete petty cash transactions.';
  end if;
  select * into v_transaction
  from public.petty_cash_transactions
  where id = p_transaction_id
  for update;
  if not found then
    raise exception 'Petty cash transaction not found.';
  end if;
  if v_transaction.source_invoice_id is not null
    or v_transaction.source_direct_purchase_id is not null then
    raise exception 'A petty cash payment linked to a purchase cannot be deleted.';
  end if;
  delete from public.petty_cash_transactions where id = p_transaction_id;
end;
$$;

create or replace function public.void_petty_cash_transaction(p_transaction_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text := public.current_app_role();
  v_transaction public.petty_cash_transactions%rowtype;
begin
  if v_role is null or v_role not in ('admin', 'manager') then
    raise exception 'Only workspace managers can void petty cash transactions.';
  end if;
  select * into v_transaction
  from public.petty_cash_transactions
  where id = p_transaction_id
  for update;
  if not found then
    raise exception 'Petty cash transaction not found.';
  end if;
  if v_transaction.status <> 'Active' then
    raise exception 'This petty cash transaction is already voided.';
  end if;
  if v_transaction.source_invoice_id is not null
    or v_transaction.source_direct_purchase_id is not null then
    raise exception 'A petty cash payment linked to a purchase cannot be voided.';
  end if;
  if v_transaction.transaction_type <> 'opening_balance' then
    perform 1
    from public.petty_cash_transactions
    where transaction_type = 'opening_balance' and status = 'Active'
    for update;
    if not found then
      raise exception 'The opening cash balance is missing.';
    end if;
  end if;
  if v_transaction.transaction_type = 'opening_balance'
    and (
      exists (
        select 1 from public.petty_cash_transactions
        where id <> v_transaction.id
          and status = 'Active'
          and transaction_type <> 'opening_balance'
      )
      or exists (select 1 from public.petty_cash_reconciliations)
    ) then
    raise exception 'The opening cash balance cannot be voided after transactions or reconciliations exist.';
  end if;
  update public.petty_cash_transactions
  set status = 'Voided', voided_at = now()
  where id = p_transaction_id;
end;
$$;

create or replace function public.undo_petty_cash_source_payment(
  p_transaction_id uuid,
  p_invoice_status text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text := public.current_app_role();
  v_transaction public.petty_cash_transactions%rowtype;
  v_invoice_status text;
  v_restore_invoice_status text;
begin
  if v_role is null or v_role not in ('admin', 'manager') then
    raise exception 'Only workspace managers can undo linked petty cash payments.';
  end if;
  if p_transaction_id is null then
    raise exception 'A linked petty cash payment is required.';
  end if;
  select * into v_transaction
  from public.petty_cash_transactions
  where id = p_transaction_id
  for update;
  if not found then
    raise exception 'Petty cash transaction not found.';
  end if;
  if v_transaction.status <> 'Active'
    or v_transaction.transaction_type <> 'expense'
    or v_transaction.payment_method <> 'Cash'
    or (v_transaction.source_invoice_id is null
      and v_transaction.source_direct_purchase_id is null) then
    raise exception 'Only active linked cash payments can be undone.';
  end if;

  if v_transaction.source_invoice_id is not null then
    select status into v_invoice_status
    from public.supplier_invoices
    where id = v_transaction.source_invoice_id
    for update;
    if not found then
      raise exception 'The linked invoice could not be found.';
    end if;
    if v_invoice_status <> 'Paid' then
      raise exception 'The linked invoice is no longer marked paid. Review it before undoing this payment.';
    end if;
    if v_transaction.source_invoice_previous_status is not null
      and p_invoice_status is not null
      and p_invoice_status <> v_transaction.source_invoice_previous_status then
      raise exception 'The invoice status does not match the status saved with this payment.';
    end if;
    v_restore_invoice_status := coalesce(
      v_transaction.source_invoice_previous_status,
      nullif(btrim(p_invoice_status), '')
    );
    if v_restore_invoice_status is null
      or v_restore_invoice_status not in ('Received', 'Under review', 'Approved') then
      raise exception 'Choose the invoice status to restore before undoing this payment.';
    end if;
    update public.supplier_invoices
    set status = v_restore_invoice_status, updated_at = now()
    where id = v_transaction.source_invoice_id;
  elsif nullif(btrim(p_invoice_status), '') is not null then
    raise exception 'An invoice status can only be restored for a payment linked to an invoice.';
  end if;

  update public.petty_cash_transactions
  set status = 'Voided', voided_at = now()
  where id = p_transaction_id;
end;
$$;

create or replace function public.create_petty_cash_reconciliation(
  p_date date,
  p_counted_cash numeric,
  p_notes text,
  p_denomination_counts jsonb
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text := public.current_app_role();
  v_fund_currency text;
  v_opening_date date;
  v_expected_cash numeric(14, 2);
  v_reconciliation_id uuid;
  v_denomination_row_count bigint;
  v_unique_denomination_count bigint;
  v_denomination_total numeric;
begin
  if v_role is null or v_role not in ('admin', 'manager') then
    raise exception 'Only workspace managers can reconcile petty cash.';
  end if;
  if p_date is null or p_date > current_date
    or p_counted_cash is null or p_counted_cash < 0
    or p_counted_cash > 999999999999.99 or round(p_counted_cash, 2) <> p_counted_cash
    or length(coalesce(p_notes, '')) > 1000
    or jsonb_typeof(p_denomination_counts) is distinct from 'array' then
    raise exception 'Enter a valid cash count date, amount, and notes.';
  end if;
  select transaction_date, currency
  into v_opening_date, v_fund_currency
  from public.petty_cash_transactions
  where transaction_type = 'opening_balance' and status = 'Active'
  for update;
  if not found then
    raise exception 'Set the opening cash balance before reconciling.';
  end if;
  if p_date < v_opening_date then
    raise exception 'The count date cannot be before the opening cash balance.';
  end if;
  if v_fund_currency = 'AED' and jsonb_array_length(p_denomination_counts) > 0 then
    if jsonb_array_length(p_denomination_counts) <> 11 then
      raise exception 'Provide a quantity for every AED denomination.';
    end if;
    if exists (
      select 1
      from jsonb_to_recordset(p_denomination_counts) as denomination(denomination numeric, quantity numeric)
      where denomination.denomination is null
        or denomination.denomination not in (1000, 500, 200, 100, 50, 20, 10, 5, 1, 0.50, 0.25)
        or denomination.quantity is null
        or denomination.quantity < 0
        or denomination.quantity <> trunc(denomination.quantity)
    ) then
      raise exception 'AED denomination quantities must be whole, non-negative numbers.';
    end if;
    select count(*), count(distinct denomination.denomination),
      round(coalesce(sum(denomination.denomination * denomination.quantity), 0), 2)
    into v_denomination_row_count, v_unique_denomination_count, v_denomination_total
    from jsonb_to_recordset(p_denomination_counts) as denomination(denomination numeric, quantity numeric);
    if v_denomination_row_count <> 11 or v_unique_denomination_count <> 11
      or v_denomination_total <> p_counted_cash then
      raise exception 'The AED denomination total must equal the physical cash counted.';
    end if;
  elsif v_fund_currency <> 'AED' and jsonb_array_length(p_denomination_counts) > 0 then
    raise exception 'Denomination counts are currently supported for AED cash funds only.';
  end if;
  select round(coalesce(sum(
    case when transaction_type in ('opening_balance', 'cash_top_up') then amount else -amount end
  ), 0), 2)
  into v_expected_cash
  from public.petty_cash_transactions
  where status = 'Active'
    and transaction_date <= p_date
    and (
      transaction_type in ('opening_balance', 'cash_top_up')
      or (transaction_type = 'expense' and payment_method = 'Cash' and currency = v_fund_currency)
    );

  insert into public.petty_cash_reconciliations (
    reconciliation_date, currency, expected_cash, counted_cash, variance,
    denomination_counts, notes, created_by
  ) values (
    p_date, v_fund_currency, v_expected_cash, p_counted_cash,
    round(p_counted_cash - v_expected_cash, 2), p_denomination_counts,
    coalesce(p_notes, ''), auth.uid()
  )
  returning id into v_reconciliation_id;
  return v_reconciliation_id;
end;
$$;

create or replace function public.create_petty_cash_reconciliation(
  p_date date,
  p_counted_cash numeric,
  p_notes text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
begin
  return public.create_petty_cash_reconciliation(p_date, p_counted_cash, p_notes, '[]'::jsonb);
end;
$$;

create or replace function public.save_direct_purchase(
  p_purchase_id uuid,
  p_supplier_id uuid,
  p_purchase_date date,
  p_currency text,
  p_invoice_number text,
  p_reference text,
  p_notes text,
  p_items jsonb
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text := public.current_app_role();
  v_purchase_id uuid;
  v_item jsonb;
  v_main_category text;
  v_category text;
  v_first_main_category text;
  v_description text;
  v_first_category text;
  v_first_description text;
  v_quantity numeric;
  v_unit_price numeric;
  v_line_total numeric(14, 2);
  v_total numeric := 0;
  v_item_number integer;
begin
  if v_role is null or v_role not in ('admin', 'manager') then
    raise exception 'Only workspace managers can save direct purchases.';
  end if;
  if p_supplier_id is null or p_purchase_date is null then
    raise exception 'A supplier and purchase date are required.';
  end if;
  if p_currency is null or p_currency !~ '^[A-Z]{3}$' then
    raise exception 'A valid three-letter currency code is required.';
  end if;
  if length(coalesce(p_invoice_number, '')) > 100
    or length(coalesce(p_reference, '')) > 100 or length(coalesce(p_notes, '')) > 1000 then
    raise exception 'Direct purchase reference or notes are too long.';
  end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' then
    raise exception 'Direct purchase items must be supplied as a list.';
  end if;
  if jsonb_array_length(p_items) < 1 or jsonb_array_length(p_items) > 100 then
    raise exception 'A direct purchase must have between 1 and 100 line items.';
  end if;

  for v_item_number in 1..jsonb_array_length(p_items)
  loop
    v_item := p_items->(v_item_number - 1);
    v_main_category := coalesce(nullif(btrim(v_item->>'main_category'), ''), nullif(btrim(v_item->>'mainCategory'), ''));
    v_category := nullif(btrim(v_item->>'category'), '');
    v_main_category := coalesce(v_main_category, v_category);
    v_description := nullif(btrim(v_item->>'description'), '');
    if coalesce(v_item->>'quantity', '') !~ '^[0-9]+([.][0-9]{1,3})?$'
      or coalesce(v_item->>'unit_price', '') !~ '^[0-9]+([.][0-9]{1,2})?$' then
      raise exception 'A direct purchase item has an invalid quantity or rate.';
    end if;
    begin
      v_quantity := (v_item->>'quantity')::numeric;
      v_unit_price := (v_item->>'unit_price')::numeric;
      v_line_total := round(v_quantity * v_unit_price, 2);
    exception
      when invalid_text_representation or numeric_value_out_of_range then
        raise exception 'A direct purchase item has an invalid quantity or rate.';
    end;
    if v_main_category is null or length(v_main_category) > 100
      or v_category is null or length(v_category) > 100
      or v_description is null or length(v_description) > 200
      or v_quantity <= 0 or v_quantity > 99999999999.999
      or v_unit_price < 0 or v_unit_price > 999999999999.99 then
      raise exception 'A direct purchase item has invalid details.';
    end if;
    if v_item_number = 1 then
      v_first_main_category := v_main_category;
      v_first_category := v_category;
      v_first_description := v_description;
    end if;
    v_total := v_total + v_line_total;
  end loop;

  if v_total <= 0 or v_total > 999999999999.99 then
    raise exception 'The direct purchase total must be greater than zero and within the supported amount.';
  end if;

  if p_purchase_id is null then
    insert into public.direct_purchases (
      supplier_id, purchase_date, main_category, category, description, amount, currency, invoice_number,
      reference, notes, created_by
    ) values (
      p_supplier_id, p_purchase_date, v_first_main_category, v_first_category, v_first_description, v_total,
      p_currency, coalesce(p_invoice_number, ''), coalesce(p_reference, ''), coalesce(p_notes, ''), auth.uid()
    )
    returning id into v_purchase_id;
  else
    perform 1
    from public.direct_purchases
    where id = p_purchase_id
    for update;
    if not found then
      raise exception 'Direct purchase not found.';
    end if;
    if exists (
      select 1 from public.petty_cash_transactions
      where source_direct_purchase_id = p_purchase_id and status = 'Active'
    ) then
      raise exception 'A direct purchase linked to petty cash cannot be edited.';
    end if;
    if exists (
      select 1
      from public.supplier_invoices as invoice
      join public.direct_purchases as purchase on purchase.id = invoice.direct_purchase_id
      where invoice.direct_purchase_id = p_purchase_id
        and (purchase.supplier_id <> p_supplier_id or purchase.currency <> p_currency)
    ) then
      raise exception 'The supplier and currency cannot change while this purchase has a linked invoice.';
    end if;
    update public.direct_purchases
    set supplier_id = p_supplier_id,
        purchase_date = p_purchase_date,
        main_category = v_first_main_category,
        category = v_first_category,
        description = v_first_description,
        amount = v_total,
        currency = p_currency,
        invoice_number = coalesce(p_invoice_number, ''),
        reference = coalesce(p_reference, ''),
        notes = coalesce(p_notes, '')
    where id = p_purchase_id
    returning id into v_purchase_id;
    if not found then
      raise exception 'Direct purchase not found.';
    end if;
    delete from public.direct_purchase_items where direct_purchase_id = v_purchase_id;
  end if;

  for v_item_number in 1..jsonb_array_length(p_items)
  loop
    v_item := p_items->(v_item_number - 1);
    v_main_category := coalesce(
      nullif(btrim(v_item->>'main_category'), ''),
      nullif(btrim(v_item->>'mainCategory'), ''),
      nullif(btrim(v_item->>'category'), '')
    );
    v_category := btrim(v_item->>'category');
    v_description := btrim(v_item->>'description');
    v_quantity := (v_item->>'quantity')::numeric;
    v_unit_price := (v_item->>'unit_price')::numeric;
    insert into public.direct_purchase_items (
      direct_purchase_id, line_number, main_category, category, description, quantity, unit_price, line_total
    ) values (
      v_purchase_id, v_item_number, v_main_category, v_category, v_description, v_quantity,
      v_unit_price, round(v_quantity * v_unit_price, 2)
    );
  end loop;
  return v_purchase_id;
end;
$$;

create or replace function public.delete_direct_purchase(p_purchase_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text := public.current_app_role();
begin
  if v_role is null or v_role not in ('admin', 'manager') then
    raise exception 'Only workspace managers can delete direct purchases.';
  end if;
  if p_purchase_id is null then
    raise exception 'A direct purchase is required.';
  end if;
  perform 1
  from public.direct_purchases
  where id = p_purchase_id
  for update;
  if not found then
    raise exception 'Direct purchase not found.';
  end if;
  if exists (
    select 1 from public.petty_cash_transactions
    where source_direct_purchase_id = p_purchase_id and status = 'Active'
  ) then
    raise exception 'A direct purchase linked to petty cash cannot be deleted.';
  end if;

  delete from public.direct_purchases
  where id = p_purchase_id;
  if not found then
    raise exception 'Direct purchase not found.';
  end if;
end;
$$;

create or replace function public.assign_purchase_order_number()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  v_number bigint;
begin
  if btrim(coalesce(new.po_number, '')) = '' then
    v_number := nextval('public.purchase_order_number_seq');
    new.po_number := 'PO-' || to_char(coalesce(new.order_date, current_date), 'YYYY') || '-'
      || case when v_number < 100000 then lpad(v_number::text, 5, '0') else v_number::text end;
  end if;
  return new;
end;
$$;

drop trigger if exists purchase_orders_number on public.purchase_orders;
create trigger purchase_orders_number
before insert on public.purchase_orders
for each row execute function public.assign_purchase_order_number();

create or replace function public.save_purchase_order(
  p_order_id uuid,
  p_supplier_id uuid,
  p_order_date date,
  p_expected_delivery_date date,
  p_currency text,
  p_status text,
  p_notes text,
  p_items jsonb
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text := public.current_app_role();
  v_current_status text;
  v_order_id uuid;
  v_item jsonb;
  v_main_category text;
  v_category text;
  v_description text;
  v_quantity numeric;
  v_unit_price numeric;
  v_total numeric(14, 2) := 0;
  v_can_edit_details boolean;
  v_item_number integer;
begin
  if v_role is null or v_role not in ('admin', 'manager') then
    raise exception 'Only workspace managers can save purchase orders.';
  end if;
  if p_status is null
    or p_status not in ('Draft', 'Pending approval', 'Approved', 'Ordered', 'Partially received', 'Received', 'Cancelled') then
    raise exception 'Invalid purchase order status.';
  end if;
  if p_supplier_id is null or p_order_date is null then
    raise exception 'A supplier and order date are required.';
  end if;
  if p_currency is null or p_currency !~ '^[A-Z]{3}$' then
    raise exception 'A valid three-letter currency code is required.';
  end if;
  if length(coalesce(p_notes, '')) > 2000 then
    raise exception 'Purchase order notes are too long.';
  end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' then
    raise exception 'Purchase order items must be supplied as a list.';
  end if;
  if jsonb_array_length(p_items) < 1 or jsonb_array_length(p_items) > 100 then
    raise exception 'A purchase order must have between 1 and 100 items.';
  end if;

  for v_item in select value from jsonb_array_elements(p_items)
  loop
    v_main_category := coalesce(
      nullif(btrim(v_item->>'main_category'), ''),
      nullif(btrim(v_item->>'mainCategory'), ''),
      nullif(btrim(v_item->>'category'), '')
    );
    v_category := nullif(btrim(v_item->>'category'), '');
    v_description := nullif(btrim(v_item->>'description'), '');
    if coalesce(v_item->>'quantity', '') !~ '^[0-9]+([.][0-9]{1,3})?$'
      or coalesce(v_item->>'unit_price', '') !~ '^[0-9]+([.][0-9]{1,2})?$' then
      raise exception 'A purchase order item has an invalid quantity or unit price.';
    end if;
    begin
      v_quantity := nullif(v_item->>'quantity', '')::numeric;
      v_unit_price := nullif(v_item->>'unit_price', '')::numeric;
    exception
      when invalid_text_representation or numeric_value_out_of_range then
        raise exception 'A purchase order item has an invalid quantity or unit price.';
    end;
    if length(coalesce(v_main_category, '')) > 100
      or length(coalesce(v_item->>'category', '')) > 100
      or v_description is null or length(v_description) > 200
      or v_quantity is null or v_quantity <= 0
      or v_quantity > 99999999999.999
      or v_unit_price is null or v_unit_price < 0
      or v_unit_price > 999999999999.99 then
      raise exception 'A purchase order item has invalid details.';
    end if;
    v_total := v_total + round(v_quantity * v_unit_price, 2);
  end loop;

  if p_order_id is null then
    if p_status <> 'Draft' then
      raise exception 'New purchase orders must start as drafts.';
    end if;
    insert into public.purchase_orders (
      supplier_id, order_date, expected_delivery_date, currency, status, notes, total_amount, created_by
    ) values (
      p_supplier_id, p_order_date, p_expected_delivery_date, p_currency, 'Draft',
      coalesce(p_notes, ''), v_total, auth.uid()
    )
    returning id into v_order_id;
    v_current_status := 'Draft';
    v_can_edit_details := true;
  else
    select status into v_current_status
    from public.purchase_orders
    where id = p_order_id
    for update;
    if not found then
      raise exception 'Purchase order not found.';
    end if;

    if p_status <> v_current_status and not (
      (v_current_status = 'Draft' and p_status in ('Pending approval', 'Cancelled'))
      or (v_current_status = 'Pending approval' and p_status in ('Draft', 'Cancelled'))
      or (v_current_status = 'Pending approval' and p_status = 'Approved' and v_role = 'admin')
      or (v_current_status = 'Approved' and p_status in ('Ordered', 'Cancelled'))
      or (v_current_status = 'Ordered' and p_status in ('Partially received', 'Received', 'Cancelled'))
      or (v_current_status = 'Partially received' and p_status in ('Received', 'Cancelled'))
    ) then
      raise exception 'That purchase order status transition is not allowed.';
    end if;

    v_order_id := p_order_id;
    v_can_edit_details := (v_current_status = 'Draft' and p_status in ('Draft', 'Pending approval'))
      or (v_current_status = 'Pending approval' and p_status = 'Draft');
    if not v_can_edit_details then
      update public.purchase_orders set status = p_status where id = v_order_id;
      return v_order_id;
    end if;

    update public.purchase_orders
    set supplier_id = p_supplier_id,
        order_date = p_order_date,
        expected_delivery_date = p_expected_delivery_date,
        currency = p_currency,
        status = p_status,
        notes = coalesce(p_notes, ''),
        total_amount = v_total
    where id = v_order_id;
  end if;

  if exists (
    select 1
    from jsonb_array_elements(p_items) as item(value)
    where coalesce(
      nullif(btrim(item.value->>'main_category'), ''),
      nullif(btrim(item.value->>'mainCategory'), ''),
      nullif(btrim(item.value->>'category'), '')
    ) is null
      or nullif(btrim(item.value->>'category'), '') is null
  ) then
    raise exception 'Every purchase order item must have a main category and an expense line item.';
  end if;

  delete from public.purchase_order_items where purchase_order_id = v_order_id;
  for v_item_number in 1..jsonb_array_length(p_items)
  loop
    v_item := p_items->(v_item_number - 1);
    v_main_category := coalesce(
      nullif(btrim(v_item->>'main_category'), ''),
      nullif(btrim(v_item->>'mainCategory'), ''),
      nullif(btrim(v_item->>'category'), '')
    );
    v_category := btrim(v_item->>'category');
    v_description := btrim(v_item->>'description');
    v_quantity := (v_item->>'quantity')::numeric;
    v_unit_price := (v_item->>'unit_price')::numeric;
    insert into public.purchase_order_items (
      purchase_order_id, line_number, main_category, category, description, quantity, unit_price, line_total
    ) values (
      v_order_id, v_item_number, v_main_category, v_category, v_description, v_quantity, v_unit_price,
      round(v_quantity * v_unit_price, 2)
    );
  end loop;
  return v_order_id;
end;
$$;

drop function if exists public.save_supplier_invoice(uuid, uuid, uuid, text, date, date, text, numeric, numeric, text, text, text);

create or replace function public.save_supplier_invoice(
  p_invoice_id uuid,
  p_supplier_id uuid,
  p_purchase_order_id uuid,
  p_direct_purchase_id uuid,
  p_invoice_number text,
  p_invoice_date date,
  p_due_date date,
  p_currency text,
  p_subtotal numeric,
  p_vat_amount numeric,
  p_status text,
  p_reference text,
  p_notes text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text := public.current_app_role();
  v_invoice_id uuid;
  v_order_supplier_id uuid;
  v_direct_purchase_supplier_id uuid;
  v_direct_purchase_currency text;
  v_existing_direct_purchase_id uuid;
  v_total numeric(14, 2);
begin
  if v_role is null or v_role not in ('admin', 'manager') then
    raise exception 'Only workspace managers can save supplier invoices.';
  end if;
  if p_supplier_id is null or p_invoice_date is null
    or nullif(btrim(coalesce(p_invoice_number, '')), '') is null
    or length(btrim(coalesce(p_invoice_number, ''))) > 100 then
    raise exception 'A supplier, invoice number, and invoice date are required.';
  end if;
  if p_due_date is not null and p_due_date < p_invoice_date then
    raise exception 'The invoice due date cannot be before its invoice date.';
  end if;
  if p_currency is null or p_currency !~ '^[A-Z]{3}$' then
    raise exception 'A valid three-letter currency code is required.';
  end if;
  if p_subtotal is null or p_vat_amount is null or p_subtotal < 0 or p_vat_amount < 0 then
    raise exception 'Invoice amounts must be zero or greater.';
  end if;
  if p_status is null
    or p_status not in ('Received', 'Under review', 'Approved', 'Paid', 'Disputed', 'Voided') then
    raise exception 'Invalid supplier invoice status.';
  end if;
  if length(coalesce(p_reference, '')) > 100 or length(coalesce(p_notes, '')) > 1000 then
    raise exception 'Invoice reference or notes are too long.';
  end if;
  v_total := round(p_subtotal, 2) + round(p_vat_amount, 2);
  if v_total <= 0 or v_total > 999999999999.99 then
    raise exception 'The invoice total must be greater than zero and within the supported amount.';
  end if;
  if p_invoice_id is not null then
    select direct_purchase_id into v_existing_direct_purchase_id
    from public.supplier_invoices
    where id = p_invoice_id;
    if not found then
      raise exception 'Supplier invoice not found.';
    end if;
  end if;
  if p_purchase_order_id is not null then
    select supplier_id into v_order_supplier_id
    from public.purchase_orders
    where id = p_purchase_order_id;
    if not found or v_order_supplier_id <> p_supplier_id then
      raise exception 'The linked purchase order must belong to the selected supplier.';
    end if;
  end if;
  if p_direct_purchase_id is not null then
    select supplier_id, currency
    into v_direct_purchase_supplier_id, v_direct_purchase_currency
    from public.direct_purchases
    where id = p_direct_purchase_id
    for update;
    if not found or v_direct_purchase_supplier_id <> p_supplier_id then
      raise exception 'The linked direct purchase must belong to the selected supplier.';
    end if;
    if v_direct_purchase_currency <> p_currency then
      raise exception 'The linked direct purchase and invoice must use the same currency.';
    end if;
    if p_purchase_order_id is not null then
      raise exception 'An invoice cannot be linked to both a purchase order and a direct purchase.';
    end if;
  end if;

  if p_invoice_id is null then
    insert into public.supplier_invoices (
      supplier_id, purchase_order_id, direct_purchase_id, invoice_number, invoice_date, due_date,
      currency, subtotal, vat_amount, total_amount, status, reference, notes, created_by
    ) values (
      p_supplier_id, p_purchase_order_id, p_direct_purchase_id, btrim(p_invoice_number), p_invoice_date, p_due_date,
      p_currency, round(p_subtotal, 2), round(p_vat_amount, 2), v_total, p_status,
      coalesce(p_reference, ''), coalesce(p_notes, ''), auth.uid()
    )
    returning id into v_invoice_id;
  else
    update public.supplier_invoices
    set supplier_id = p_supplier_id,
        purchase_order_id = p_purchase_order_id,
        direct_purchase_id = p_direct_purchase_id,
        invoice_number = btrim(p_invoice_number),
        invoice_date = p_invoice_date,
        due_date = p_due_date,
        currency = p_currency,
        subtotal = round(p_subtotal, 2),
        vat_amount = round(p_vat_amount, 2),
        total_amount = v_total,
        status = p_status,
        reference = coalesce(p_reference, ''),
        notes = coalesce(p_notes, '')
    where id = p_invoice_id
    returning id into v_invoice_id;
    if not found then
      raise exception 'Supplier invoice not found.';
    end if;
    if exists (
      select 1 from public.petty_cash_transactions
      where status = 'Active'
        and (source_invoice_id = p_invoice_id
          or (v_existing_direct_purchase_id is not null
            and source_direct_purchase_id = v_existing_direct_purchase_id))
    ) then
      raise exception 'An invoice or purchase linked to petty cash cannot be edited.';
    end if;
  end if;
  return v_invoice_id;
end;
$$;

alter table public.suppliers
  add column if not exists trade_name text not null default '',
  add column if not exists industry_type text not null default '',
  add column if not exists mobile text not null default '',
  add column if not exists street_address text not null default '',
  add column if not exists country text not null default '',
  add column if not exists vat_registration_number text not null default '',
  add column if not exists payment_terms text not null default '30 Days',
  add column if not exists currency text not null default 'AED',
  add column if not exists internal_notes text not null default '';

create or replace function public.set_supplier_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists suppliers_updated_at on public.suppliers;
create trigger suppliers_updated_at
before update on public.suppliers
for each row execute function public.set_supplier_updated_at();

drop trigger if exists supplier_monthly_spend_updated_at on public.supplier_monthly_spend;
create trigger supplier_monthly_spend_updated_at
before update on public.supplier_monthly_spend
for each row execute function public.set_supplier_updated_at();

drop trigger if exists supplier_contracts_updated_at on public.supplier_contracts;
create trigger supplier_contracts_updated_at
before update on public.supplier_contracts
for each row execute function public.set_supplier_updated_at();

drop trigger if exists direct_purchases_updated_at on public.direct_purchases;
create trigger direct_purchases_updated_at
before update on public.direct_purchases
for each row execute function public.set_supplier_updated_at();

drop trigger if exists purchase_orders_updated_at on public.purchase_orders;
create trigger purchase_orders_updated_at
before update on public.purchase_orders
for each row execute function public.set_supplier_updated_at();

drop trigger if exists supplier_invoices_updated_at on public.supplier_invoices;
create trigger supplier_invoices_updated_at
before update on public.supplier_invoices
for each row execute function public.set_supplier_updated_at();

alter table public.user_roles enable row level security;
alter table public.company_settings enable row level security;
alter table public.suppliers enable row level security;
alter table public.supplier_monthly_spend enable row level security;
alter table public.supplier_contracts enable row level security;
alter table public.direct_purchases enable row level security;
alter table public.direct_purchase_items enable row level security;
alter table public.purchase_orders enable row level security;
alter table public.purchase_order_items enable row level security;
alter table public.supplier_invoices enable row level security;
alter table public.petty_cash_transactions enable row level security;
alter table public.petty_cash_reconciliations enable row level security;

grant usage on schema public to authenticated;
grant select, insert, update, delete on public.user_roles to authenticated;
grant select on public.company_settings to authenticated;
revoke insert, update, delete on public.company_settings from authenticated;
grant select, insert, update on public.suppliers to authenticated;
grant select, insert, update on public.supplier_monthly_spend to authenticated;
grant select, insert, update, delete on public.supplier_contracts to authenticated;
grant select on public.direct_purchases, public.direct_purchase_items to authenticated;
revoke insert, update, delete on public.direct_purchases, public.direct_purchase_items from authenticated;
grant select on public.purchase_orders, public.purchase_order_items to authenticated;
grant select on public.supplier_invoices to authenticated;
grant select on public.petty_cash_transactions, public.petty_cash_reconciliations to authenticated;
revoke insert, update, delete on public.petty_cash_transactions, public.petty_cash_reconciliations from authenticated;
revoke insert, update, delete on public.supplier_invoices from authenticated;
revoke all on function public.current_app_role() from public;
grant execute on function public.current_app_role() to authenticated;
revoke all on function public.restore_workspace_backup(jsonb) from public;
grant execute on function public.restore_workspace_backup(jsonb) to authenticated;
revoke all on function public.save_company_settings(text, text, text, text, text, text, text) from public;
grant execute on function public.save_company_settings(text, text, text, text, text, text, text) to authenticated;
revoke all on function public.save_expense_categories(text[]) from public;
grant execute on function public.save_expense_categories(text[]) to authenticated;
revoke all on function public.save_expense_category_mappings(jsonb) from public;
grant execute on function public.save_expense_category_mappings(jsonb) to authenticated;
revoke all on function public.save_purchase_order(uuid, uuid, date, date, text, text, text, jsonb) from public;
grant execute on function public.save_purchase_order(uuid, uuid, date, date, text, text, text, jsonb) to authenticated;
revoke all on function public.save_direct_purchase(uuid, uuid, date, text, text, text, text, jsonb) from public;
grant execute on function public.save_direct_purchase(uuid, uuid, date, text, text, text, text, jsonb) to authenticated;
revoke all on function public.delete_direct_purchase(uuid) from public;
grant execute on function public.delete_direct_purchase(uuid) to authenticated;
revoke all on function public.save_supplier_invoice(uuid, uuid, uuid, uuid, text, date, date, text, numeric, numeric, text, text, text) from public;
grant execute on function public.save_supplier_invoice(uuid, uuid, uuid, uuid, text, date, date, text, numeric, numeric, text, text, text) to authenticated;
revoke all on function public.save_petty_cash_transaction(text, date, numeric, text, text, uuid, text, text, text, text, text) from public;
grant execute on function public.save_petty_cash_transaction(text, date, numeric, text, text, uuid, text, text, text, text, text) to authenticated;
revoke all on function public.save_petty_cash_transaction(text, date, numeric, text, text, uuid, text, text, text, text, text, text) from public;
grant execute on function public.save_petty_cash_transaction(text, date, numeric, text, text, uuid, text, text, text, text, text, text) to authenticated;
revoke all on function public.record_petty_cash_source_payment(text, uuid, date) from public;
grant execute on function public.record_petty_cash_source_payment(text, uuid, date) to authenticated;
revoke all on function public.update_petty_cash_transaction(uuid, date, numeric, text, text, uuid, text, text, text, text, text) from public;
grant execute on function public.update_petty_cash_transaction(uuid, date, numeric, text, text, uuid, text, text, text, text, text) to authenticated;
revoke all on function public.update_petty_cash_transaction(uuid, date, numeric, text, text, uuid, text, text, text, text, text, text) from public;
grant execute on function public.update_petty_cash_transaction(uuid, date, numeric, text, text, uuid, text, text, text, text, text, text) to authenticated;
revoke all on function public.delete_petty_cash_transaction(uuid) from public;
grant execute on function public.delete_petty_cash_transaction(uuid) to authenticated;
revoke all on function public.void_petty_cash_transaction(uuid) from public;
grant execute on function public.void_petty_cash_transaction(uuid) to authenticated;
revoke all on function public.undo_petty_cash_source_payment(uuid, text) from public;
grant execute on function public.undo_petty_cash_source_payment(uuid, text) to authenticated;
revoke all on function public.create_petty_cash_reconciliation(date, numeric, text) from public;
grant execute on function public.create_petty_cash_reconciliation(date, numeric, text) to authenticated;
revoke all on function public.create_petty_cash_reconciliation(date, numeric, text, jsonb) from public;
grant execute on function public.create_petty_cash_reconciliation(date, numeric, text, jsonb) to authenticated;

drop policy if exists "Users can read their own role" on public.user_roles;
create policy "Users can read their own role"
on public.user_roles for select
to authenticated
using (user_id = auth.uid() or public.current_app_role() = 'admin');

drop policy if exists "Admins can manage user roles" on public.user_roles;
create policy "Admins can manage user roles"
on public.user_roles for all
to authenticated
using (public.current_app_role() = 'admin')
with check (public.current_app_role() = 'admin');

drop policy if exists "Workspace members can read company settings" on public.company_settings;
create policy "Workspace members can read company settings"
on public.company_settings for select
to authenticated
using (public.current_app_role() in ('admin', 'manager', 'viewer'));

drop policy if exists "Workspace members can read suppliers" on public.suppliers;
create policy "Workspace members can read suppliers"
on public.suppliers for select
to authenticated
using (public.current_app_role() in ('admin', 'manager', 'viewer'));

drop policy if exists "Managers can add suppliers" on public.suppliers;
create policy "Managers can add suppliers"
on public.suppliers for insert
to authenticated
with check (public.current_app_role() in ('admin', 'manager'));

drop policy if exists "Managers can update suppliers" on public.suppliers;
create policy "Managers can update suppliers"
on public.suppliers for update
to authenticated
using (public.current_app_role() in ('admin', 'manager'))
with check (public.current_app_role() in ('admin', 'manager'));

drop policy if exists "Workspace members can read supplier contracts" on public.supplier_contracts;
create policy "Workspace members can read supplier contracts"
on public.supplier_contracts for select
to authenticated
using (
  public.current_app_role() in ('admin', 'manager', 'viewer')
  and exists (
    select 1 from public.suppliers
    where suppliers.id = supplier_contracts.supplier_id
  )
);

drop policy if exists "Managers can add supplier contracts" on public.supplier_contracts;
create policy "Managers can add supplier contracts"
on public.supplier_contracts for insert
to authenticated
with check (
  public.current_app_role() in ('admin', 'manager')
  and exists (
    select 1 from public.suppliers
    where suppliers.id = supplier_contracts.supplier_id
  )
);

drop policy if exists "Managers can update supplier contracts" on public.supplier_contracts;
create policy "Managers can update supplier contracts"
on public.supplier_contracts for update
to authenticated
using (public.current_app_role() in ('admin', 'manager'))
with check (
  public.current_app_role() in ('admin', 'manager')
  and exists (
    select 1 from public.suppliers
    where suppliers.id = supplier_contracts.supplier_id
  )
);

drop policy if exists "Managers can delete supplier contracts" on public.supplier_contracts;
create policy "Managers can delete supplier contracts"
on public.supplier_contracts for delete
to authenticated
using (public.current_app_role() in ('admin', 'manager'));

drop policy if exists "Workspace members can read monthly supplier spend" on public.supplier_monthly_spend;
create policy "Workspace members can read monthly supplier spend"
on public.supplier_monthly_spend for select
to authenticated
using (
  public.current_app_role() in ('admin', 'manager', 'viewer')
  and exists (
    select 1 from public.suppliers
    where suppliers.id = supplier_monthly_spend.supplier_id
  )
);

drop policy if exists "Managers can add monthly supplier spend" on public.supplier_monthly_spend;
create policy "Managers can add monthly supplier spend"
on public.supplier_monthly_spend for insert
to authenticated
with check (
  public.current_app_role() in ('admin', 'manager')
  and exists (
    select 1 from public.suppliers
    where suppliers.id = supplier_monthly_spend.supplier_id
  )
);

drop policy if exists "Managers can update monthly supplier spend" on public.supplier_monthly_spend;
create policy "Managers can update monthly supplier spend"
on public.supplier_monthly_spend for update
to authenticated
using (public.current_app_role() in ('admin', 'manager'))
with check (
  public.current_app_role() in ('admin', 'manager')
  and exists (
    select 1 from public.suppliers
    where suppliers.id = supplier_monthly_spend.supplier_id
  )
);

drop policy if exists "Workspace members can read direct purchases" on public.direct_purchases;
create policy "Workspace members can read direct purchases"
on public.direct_purchases for select
to authenticated
using (
  public.current_app_role() in ('admin', 'manager', 'viewer')
  and exists (
    select 1 from public.suppliers
    where suppliers.id = direct_purchases.supplier_id
  )
);

drop policy if exists "Managers can add direct purchases" on public.direct_purchases;
drop policy if exists "Managers can update direct purchases" on public.direct_purchases;

drop policy if exists "Workspace members can read direct purchase items" on public.direct_purchase_items;
create policy "Workspace members can read direct purchase items"
on public.direct_purchase_items for select
to authenticated
using (
  public.current_app_role() in ('admin', 'manager', 'viewer')
  and exists (
    select 1 from public.direct_purchases
    where direct_purchases.id = direct_purchase_items.direct_purchase_id
  )
);

do $$
begin
  alter publication supabase_realtime add table public.suppliers;
exception
  when duplicate_object then null;
end;
$$;

drop policy if exists "Workspace members can read purchase orders" on public.purchase_orders;
create policy "Workspace members can read purchase orders"
on public.purchase_orders for select
to authenticated
using (
  public.current_app_role() in ('admin', 'manager', 'viewer')
  and exists (
    select 1 from public.suppliers
    where suppliers.id = purchase_orders.supplier_id
  )
);

drop policy if exists "Workspace members can read purchase order items" on public.purchase_order_items;
create policy "Workspace members can read purchase order items"
on public.purchase_order_items for select
to authenticated
using (
  public.current_app_role() in ('admin', 'manager', 'viewer')
  and exists (
    select 1 from public.purchase_orders
    where purchase_orders.id = purchase_order_items.purchase_order_id
  )
);

drop policy if exists "Workspace members can read supplier invoices" on public.supplier_invoices;
create policy "Workspace members can read supplier invoices"
on public.supplier_invoices for select
to authenticated
using (
  public.current_app_role() in ('admin', 'manager', 'viewer')
  and exists (
    select 1 from public.suppliers
    where suppliers.id = supplier_invoices.supplier_id
  )
);

drop policy if exists "Workspace members can read petty cash transactions" on public.petty_cash_transactions;
create policy "Workspace members can read petty cash transactions"
on public.petty_cash_transactions for select
to authenticated
using (public.current_app_role() in ('admin', 'manager', 'viewer'));

drop policy if exists "Workspace members can read petty cash reconciliations" on public.petty_cash_reconciliations;
create policy "Workspace members can read petty cash reconciliations"
on public.petty_cash_reconciliations for select
to authenticated
using (public.current_app_role() in ('admin', 'manager', 'viewer'));

do $$
begin
  alter publication supabase_realtime add table public.supplier_monthly_spend;
exception
  when duplicate_object then null;
end;
$$;

do $$
begin
  alter publication supabase_realtime add table public.supplier_contracts;
exception
  when duplicate_object then null;
end;
$$;

do $$
begin
  alter publication supabase_realtime add table public.direct_purchases;
exception
  when duplicate_object then null;
end;
$$;

do $$
begin
  alter publication supabase_realtime add table public.direct_purchase_items;
exception
  when duplicate_object then null;
end;
$$;

do $$
begin
  alter publication supabase_realtime add table public.purchase_orders;
exception
  when duplicate_object then null;
end;
$$;

do $$
begin
  alter publication supabase_realtime add table public.purchase_order_items;
exception
  when duplicate_object then null;
end;
$$;

do $$
begin
  alter publication supabase_realtime add table public.supplier_invoices;
exception
  when duplicate_object then null;
end;
$$;

do $$
begin
  alter publication supabase_realtime add table public.petty_cash_transactions;
exception
  when duplicate_object then null;
end;
$$;

do $$
begin
  alter publication supabase_realtime add table public.company_settings;
exception
  when duplicate_object then null;
end;
$$;

do $$
begin
  alter publication supabase_realtime add table public.petty_cash_reconciliations;
exception
  when duplicate_object then null;
end;
$$;

notify pgrst, 'reload schema';
