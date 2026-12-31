# Vendora setup

The app can run as a local demo, or connect to Supabase so signed-in users see the same supplier records on different devices.

## Create the shared database

1. Create a project at [Supabase](https://supabase.com/).
2. In the project, open **SQL Editor**, paste in `supabase-schema.sql`, and run it. If you already set up the database earlier, run the updated SQL again; it safely adds company settings, spend, direct purchase, contract, purchase order, invoice, and petty-cash tables, backup restore, permissions, and realtime updates.
3. In **Authentication → Settings**, turn off public sign-ups so only accounts you create can access the app.
4. In **Authentication → Users**, create the first user. Copy that user's ID.
5. In **SQL Editor**, give that user the administrator role. Replace the example ID:

   ```sql
   insert into public.user_roles (user_id, role)
   values ('PASTE-USER-ID-HERE', 'admin');
   ```

6. In **Project Settings → API**, copy the Project URL and the public anon/publishable key. Add both to `supabase-config.js`:

   ```js
   window.VENDORA_CONFIG = {
     supabaseUrl: "YOUR_PROJECT_URL",
     supabaseAnonKey: "YOUR_PUBLIC_ANON_OR_PUBLISHABLE_KEY"
   };
   ```

   The browser key is public. Never put a service-role/secret key in this app or share one in chat. The database policies in `supabase-schema.sql` enforce access.

## User permissions

Assign roles in `public.user_roles`:

- `admin`: manage suppliers and user roles, company settings, record spend, direct purchases, and contracts, approve purchase orders, record/update invoices, and restore cloud backups.
- `manager`: manage suppliers, company settings, spend, direct purchases, and contracts; create purchase orders, submit them for approval, update delivery statuses, and record/update invoices.
- `viewer`: view company settings, suppliers, spend, direct purchases, contracts, purchase orders, and invoices only.

Create each person's account under **Authentication → Users**, then assign their user ID and role:

```sql
insert into public.user_roles (user_id, role)
values ('USER-ID-HERE', 'viewer');
```

To change a person's role, run:

```sql
update public.user_roles
set role = 'manager'
where user_id = 'USER-ID-HERE';
```

## Put the app online

The HTML, JavaScript, and config files need to be hosted together on a static web host (for example, Netlify or Vercel). Then add the hosted address to Supabase's **Authentication → URL Configuration** as the Site URL and an allowed redirect URL. Open that hosted address on each device and sign in; supplier records are stored in the shared database.

## Company settings

Open **Settings** in the sidebar to set the company profile and manage expense category pairs. Each pair has a **Main Category** and an **Expense Line Item**; add, edit, or remove pairs there. Both fields appear as dependent dropdowns on Direct Purchase items, Purchase Order items, and Petty Cash expenses. The schema update seeds the starter pairs shown in the category list and migrates existing categories without changing historical entries. The logo can be a PNG, JPG, or WebP image up to 500 KB. The company name and logo appear in workspace branding; company details are included on printed reports. In local-demo mode, settings stay in the current browser. In a shared Supabase workspace, settings are shared with all workspace users; admins and managers can edit them, while viewers can review them. This app currently uses one shared company profile per Supabase project.

The company selector in the top bar opens these workspace details; it does not switch between workspaces. The notification bell shows current in-app alerts for overdue invoices, purchase orders awaiting approval or past expected delivery, suppliers pending review, and high-risk suppliers. Alerts are derived from current records, are not marked read/unread, and do not send email or push notifications. Contract renewal reminders are not included.

Until the Supabase URL and public key are entered, the app stays in local-demo mode and saves data only in the current browser. The local supplier list now starts empty; old built-in demo supplier rows are removed on reload, while suppliers you added are kept. Existing local suppliers are not automatically uploaded to the new database.

To update an existing live deployment with monthly spend, purchases, contracts, purchase orders, invoices, or petty cash, first run the updated `supabase-schema.sql` in Supabase, then upload the updated app files to the same hosting project.

## Import suppliers from Excel

In Supplier Management, choose **Download Excel Template**, then add one supplier per row and import the saved workbook. Each row needs a company name and either a supplier category or an industry/type name. If the category is blank but an industry/type name is provided, the app treats the category as **Other**. When the category is explicitly **Other**, the industry/type name is required.

## Record and review monthly spend

In **Supplier Management**, select a supplier and choose **Record Monthly Spend**. Enter a month up to the current month and an amount in that supplier's currency. Each supplier has one amount per month; saving the same supplier and month again replaces the previous amount. Admins and managers can record spend; viewers can only see it.

The Overview month selector shows recorded spend for the selected month. **Spend by category** and **Spend by supplier** use the same selected month. Different currencies are displayed separately and are never added together. The Annual spend metric and each supplier's Annual spend show entries from the last 12 months. Newly imported suppliers have no spend until amounts are recorded.

On the Overview page, choose **Download Excel** beside the spend period to download an Excel workbook for the selected 6 or 12 months. It contains a month-and-currency summary and detail rows for monthly totals, direct purchase line items, and active petty-cash expenses, including their payment methods. Invoices and purchase orders are not included in this spend report. Different currencies remain separate.

Choose **Download Backup** on the Overview or Settings page to download a JSON backup of company settings, supplier records, monthly spend, direct purchases, contracts, purchase orders, invoices, petty-cash transactions, and cash reconciliations. In cloud mode it fetches all monthly spend history, not only the months shown on the dashboard. This is a manual download, not an automatic or scheduled backup; store the file securely because it includes company and supplier contact details, contract details, the company logo, and internal notes. Local-demo backups include only data saved in the current browser.

To restore a cloud workspace, first run the latest `supabase-schema.sql` in your Supabase project and sign in as an **admin**. Open **Settings → Restore Backup**, select a Vendora cloud backup (format version 2, up to 25 MB), review the record counts, confirm that you downloaded a fresh backup of the current workspace, and type `RESTORE`. Restore replaces the shared business records and company settings; it does not change user accounts or roles. The database performs the replacement atomically, so a failed restore does not leave a partially replaced workspace. Local-demo backups and older or incomplete backup formats cannot be restored. Legacy Sourcewise backups remain supported. Keep the current backup somewhere separate; this action cannot be undone in the app.

## Record purchases without a purchase order

Open **Direct Purchases** in the sidebar and choose **Record Direct Purchase**. Enter the supplier, purchase date, currency, and one or more line items. Choose each line's category from the list managed in **Settings**, then enter its description, quantity, and rate; line totals and the purchase total are calculated automatically. An invoice number, invoice/receipt reference, and notes are optional. The register shows the entered invoice number, or the linked invoice number and its VAT amount when available. Admins and managers can add, edit, and delete records; viewers can only see them. Deleting asks for confirmation. If the purchase has a linked invoice, the invoice stays in **Invoices** but is unlinked from the deleted purchase. In shared mode, run the updated `supabase-schema.sql` to enable these fields and purchase deletion.

Direct purchases appear in the spend overview, category breakdown, and supplier annual spend. Use **Record Monthly Spend** only for a combined monthly total. Record each expense in only one place—Direct Purchases, Petty Cash, or a monthly total that already includes it—or it will be counted twice. Different currencies remain separate. In local-demo mode, records stay in the current browser; in shared mode, they are stored in Supabase. Choose **Track invoice** on a purchase to open a prefilled invoice form. The supplier, purchase date, currency, entered invoice number, reference, and purchase amount are carried over, and the line items are shown for reference. Confirm the amount against the supplier invoice, then enter its due date and actual VAT. The invoice form supports VAT shown separately or VAT included in the total at 5%; it stores the pre-VAT amount and VAT amount, while the linked invoice details do not add to spend a second time.

The supplier total, active count, and attention count are calculated from saved supplier records. “Needs attention” counts suppliers marked **Pending** or **In review**.

Choose **Performance** to jump to the Overview’s spend chart, category breakdown, and supplier spend summary. **Risk & compliance** summarizes each supplier’s existing risk rating and workflow status; it does not track compliance certificates or documents. Update risk ratings and statuses in Supplier Management.

## Purchase orders

Open **Purchase orders** in the sidebar and choose **Create Purchase Order**. Select a supplier, set the order and expected delivery dates, and add line items with a category selected from the Settings list, description, quantity, and unit price. Line totals and the order total are calculated automatically in the selected currency.

New orders start as **Draft**. A manager can submit a draft for approval; an admin approves it. After approval, a manager or admin can mark it **Ordered**, **Partially received**, or **Received**. Orders can also be cancelled. Submitted and approved order details are locked; a pending order can be returned to Draft for changes. Viewers have read-only access.

Open an approved purchase order and choose **Print LPO / Save as PDF** to print or save a supplier-ready local purchase order. The LPO shows your company and supplier addresses, VAT numbers, order and delivery dates, item prices, the standard Terms & Conditions, and a computer-generated notice. Draft, pending-approval, and cancelled orders cannot be printed as an LPO.

Purchase orders are shared through Supabase when the app is configured for cloud mode. In local-demo mode, they are saved only in the current browser.

## Contracts

Open **Contracts** to keep a shared register of supplier contract references, start and end dates, optional value and currency, status, and internal notes. An **Active** contract whose end date has passed is displayed as **Expired**. Admins and managers can add, edit, and delete contract records; viewers can review them. This MVP does not store contract files or send renewal reminders. In local-demo mode, records stay in the current browser; in shared mode, run the updated `supabase-schema.sql` before using the register.

## Record and review supplier invoices

Open **Invoices** and choose **Record Invoice**. Select the supplier, enter the invoice number and dates, and choose the currency. If VAT is shown separately, enter the amount before VAT and the VAT amount shown. If the invoice total already includes UAE standard-rate VAT, choose **VAT included in total (5%)**, then enter the invoice total; the app separates the VAT amount automatically. A purchase order link is optional; use the purchase reference field for a receipt or a direct purchase reference. Invoice numbers must be unique per supplier. Invoices started from a direct purchase are linked to that purchase; use **Open invoice** on the purchase to review or update its invoice. The direct purchase total is not copied into the invoice, and invoices remain excluded from spend reports to avoid double-counting.

Invoices start as **Received**. Admins and managers can update the status to **Under review**, **Approved**, **Paid**, or **Disputed**, or choose **Void** to keep the invoice record while removing it from overdue and outstanding totals. Voiding preserves any link to a direct purchase; it does not permanently delete the invoice. **Paid** is only a record of payment status; the app does not send payments, submit tax returns, or validate tax treatment. This first version does not store invoice attachments or integrate with an eInvoicing service. Invoices are kept out of spend reports to avoid double-counting purchases already recorded there.

Invoices are stored in the current browser in local-demo mode, or shared through Supabase in cloud mode. Before using invoice links in a shared workspace, run the updated `supabase-schema.sql` in Supabase.

## Petty cash and expenses

Open **Petty Cash** in the sidebar. First choose **Set opening cash** and enter the amount of physical cash in the fund, its currency, and the date you are starting the ledger. After that, record expenses paid by **Cash**, **Card**, or **Bank transfer**, selecting a **Main Category** and then its **Expense Line Item** from the Settings list; record cash top-ups when money is added to the fund. Cash expenses must use the fund currency; card and bank-transfer expenses can use another listed currency.

The expected cash balance is calculated as opening cash plus cash top-ups minus cash-paid expenses. Card and bank-transfer expenses appear in spend reports but do not change the physical cash balance. Choose **Count and reconcile cash** to compare expected cash with the physical count. For AED funds, enter the quantity of each note and coin; the app calculates the total and saves the denomination breakdown with the reconciliation. Other currencies use direct amount entry.

From **Direct Purchases** or **Invoice Management**, managers can use **Record petty cash** to record the full source amount as a linked cash expense. The invoice is marked paid; a direct purchase and its linked cash expense are counted only once in spend reports. The source currency must match the petty-cash fund, and partial payments are not supported. This linked action is cash-only. For card payments, record the direct purchase once and mark the invoice **Paid** manually; use a separate Petty Cash **Card** expense only when the same purchase is not already recorded elsewhere. To correct a linked payment, use **Undo payment** in the Petty Cash ledger. The payment is retained as **Voided**, and the invoice returns to its prior status so the corrected payment can be recorded again. Older linked payments prompt you to choose the invoice status to restore.

Petty-cash expenses are included once in the Overview and Reports spend totals. Record an ordinary expense in one place; for a purchase also listed in **Direct Purchases**, use the linked **Record petty cash** action instead of entering it again. Admins and managers can edit unlinked active transactions and delete unlinked active or previously voided transactions; deletion permanently removes that transaction. Linked payments cannot be edited or deleted, but managers can void them with **Undo payment** while preserving the ledger history. Viewers can review the ledger.

In a shared workspace, run the latest `supabase-schema.sql` in Supabase and upload the updated app files before using these features. This adds saved AED denomination breakdowns, linked petty-cash payments, and refreshes the Supabase API schema cache. If recording an expense fails with a `v_transaction` error, run `supabase-petty-cash-save-fix.sql` in the Supabase SQL Editor, confirm it completes successfully, then refresh the app. Local-demo records stay in the current browser.

The Petty Cash page includes a report filtered by start and end date, with separate transaction and cash-reconciliation tables. Choose **Download Petty Cash Excel** to export those two reports, including descriptions and transaction status.

## Reports

Open **Reports** in the sidebar and choose the last 6 or 12 months. The page includes monthly spend by supplier/payee and category, direct purchases, invoices and due dates, purchase orders and statuses, and a supplier summary with status, risk, and period spend. The Excel workbook also includes petty-cash transactions and cash reconciliations. Spend is kept separate by currency. Invoices are shown in the invoice report, including **Overdue** and **Voided** status, but are excluded from spend totals to avoid counting purchases twice. The cloud workspace currently loads up to 12 months of monthly spend for these reports.

Choose **Download Excel workbook** for one workbook with a worksheet for each report. Choose **Print / Save as PDF**, then select **Save as PDF** in your browser's print dialog. The PDF print layout is landscape and includes the currently selected period.

## Preview on this computer

In VS Code, open a terminal in the project folder and run:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8000` in your browser. Leave the terminal running while you use the preview; press **Ctrl+C** to stop it.
