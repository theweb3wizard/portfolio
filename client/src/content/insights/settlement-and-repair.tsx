import { Link } from "wouter";

export function StablecoinSettlementBankReconciliation() {
  return (
    <>
      <p>A customer pays 1,000 USDC. Your processor says the payment is complete. Two days later, your bank shows a deposit of $881. Where did the rest go?</p>
      <p>To reconcile stablecoin settlements against your bank account, connect three records: the original payment, the provider's conversion or payout statement, and the actual bank credit. Match the payout reference and currency, then account for each documented fee, conversion, hold and adjustment. A confirmed on-chain payment does not prove that the corresponding money has arrived at the bank.</p>

      <h2>How do you trace one payment into one bank deposit?</h2>
      <p>Imagine a provider that has agreed to convert USDC into dollars and settle to a merchant's bank account. This is a fictional example of the records a finance team might receive, not a fee schedule or exchange rate offered by any provider.</p>
      <table>
        <thead><tr><th scope="col">Evidence</th><th scope="col">Recorded movement</th><th scope="col">What it establishes</th></tr></thead>
        <tbody>
          <tr><td>Payment P-104</td><td>1,000 USDC received</td><td>Gross customer payment</td></tr>
          <tr><td>Conversion C-14</td><td>$1,000 gross USD proceeds</td><td>Provider's recorded conversion, not an assumed 1:1 rate</td></tr>
          <tr><td>Provider statement</td><td>$8 processing fee, $6 conversion fee</td><td>Net proceeds $986</td></tr>
          <tr><td>Hold H-3</td><td>$100 temporarily retained</td><td>$886 available to settle</td></tr>
          <tr><td>Payout S-72</td><td>$886 sent, transfer reference R-72</td><td>Provider payout instruction</td></tr>
          <tr><td>Bank statement</td><td>$881 received, reference R-72</td><td>Actual cash receipt; $5 still needs explanation</td></tr>
        </tbody>
      </table>
      <p>The provider-side arithmetic balances: $1,000 minus $8 minus $6 minus $100 equals $886. The cash-side difference is $5. Do not invent another fee to force the numbers to match. If the bank later documents a $5 deduction tied to R-72, the difference can be cleared. Until then, keep it open. Track the $100 hold separately until the provider documents its release or another agreed treatment.</p>
      <p>Now imagine another $886 payout sent on the same day. An amount-and-date spreadsheet match could allocate the bank deposit to the wrong payout. A durable provider reference or bank transfer reference is more useful than a matching number. When the reference is missing, keep the match provisional and request the missing evidence rather than guessing.</p>

      <h2>What should a settlement reconciliation export contain?</h2>
      <ul>
        <li><strong>Payment:</strong> merchant invoice or order ID, provider payment reference, chain and transaction evidence where applicable, received token and amount.</li>
        <li><strong>Conversion:</strong> actual input and output currencies, provider rate or quote ID, timestamp, and separately itemized charges. Never subtract a fee twice if it is already reflected in reported net proceeds.</li>
        <li><strong>Settlement:</strong> merchant account, payout or batch ID, member transaction IDs if supplied, value date, net amount, currency, destination account identifier and transfer reference.</li>
        <li><strong>Bank receipt:</strong> account and currency, bank reference, arrival date, actual credited amount and documented deductions.</li>
        <li><strong>Exception:</strong> source row references, expected and observed values, reason for any incomplete match, owner and next evidence request.</li>
      </ul>
      <p>Keep each currency in its own column. If you have stablecoin receipts and EUR bank credits, compare the recorded conversion between those currencies rather than summing the raw USDC and EUR numbers.</p>

      <h2>Can every payout be traced to a specific invoice?</h2>
      <p>Not necessarily. Some providers group dozens of payments and adjustments into one settlement. Some manual withdrawals come from a pooled balance without an explicit order-level allocation. In the second case, do not manufacture an invoice-to-payout relationship. Reconcile the provider balance and bank receipt, and record which attribution remains unavailable.</p>
      <p><a href="https://support.stripe.com/questions/find-what-transactions-were-included-in-or-impacted-a-payout-amount" target="_blank" rel="noopener noreferrer">Stripe's payout reporting documentation</a> is a useful example of this distinction: automatic payout breakdowns are available, while manual payout allocation may not be. It is an example of reporting semantics, not evidence that Stripe offers every stablecoin settlement route. <a href="https://docs.bvnk.com/bvnk/reconciliation/reconcile-transactions" target="_blank" rel="noopener noreferrer">BVNK's reconciliation documentation</a> describes transaction reports, balance snapshots, fees and currency conversions. Check the actual reporting features and terms of your provider.</p>

      <h2>What should a finance team ask an integration developer to deliver?</h2>
      <p>Start with one settlement account, one currency pair and a representative set of real, redacted provider and bank exports. The output should be a repeatable reconciliation table showing confirmed matches and unresolved exceptions. Before calling it done, run the same file twice without duplicating credits; test two equal-value payouts; test a partial deposit or delayed bank arrival; verify that a held amount is not treated as a fee; and prove that a missing source reference stays unresolved.</p>
      <p>A dashboard that says everything matches is not the deliverable. A report that shows why a match is supported, and why another is not, gives your finance team something it can review without opening a dozen tabs. Classification and accounting decisions remain with the business and its accountant.</p>
      <p>I build scoped payment reconciliation and transaction evidence workflows at The Web3 Wizard Labs. If you are still matching provider settlements to bank credits by hand, <Link href="/start?type=discovery">tell me which two records disagree</Link>. You do not need to send private keys or full bank statements to describe the problem. For the broader close process, see the <Link href="/insights/stablecoin-month-end-reconciliation">stablecoin month-end reconciliation checklist</Link>.</p>
    </>
  );
}

export function RepairStablecoinPaymentIntegration() {
  return (
    <>
      <p>Imagine your payment integration works for most customers. Then a successful payment fails to unlock an order, a retry generates two receipts, and the finance team has to correct last week's records by hand. The founder's first thought is to replace the payment provider or rebuild the entire checkout.</p>
      <p>You can often repair a stablecoin payment integration without replacing it if the provider has reliable payment identifiers, authoritative transaction records and a way to retrieve missed events or current status. Repair the layer where evidence is lost or applied twice. Consider replacement when the provider or the existing system cannot meet essential operating requirements, and a tested repair cannot close those gaps.</p>

      <h2>How do you know whether to repair or replace?</h2>
      <p>Start with a specific business action, such as marking an order paid, rather than the entire technology stack. Write down what should happen once and identify which record proves it happened.</p>
      <table>
        <thead><tr><th scope="col">Observation</th><th scope="col">Evidence to inspect</th><th scope="col">Likely next decision</th></tr></thead>
        <tbody>
          <tr><td>Payment complete at provider; order still pending</td><td>Provider payment status, notification history, order state</td><td>Repair missed delivery or internal mapping if confirmed</td></tr>
          <tr><td>One completed payment; two credits</td><td>Event IDs and the internal credit records</td><td>Repair duplicate business-action handling</td></tr>
          <tr><td>Provider report omits a required settlement identifier</td><td>Actual export/API capabilities and support response</td><td>Investigate alternate evidence; evaluate provider fit if unavailable</td></tr>
          <tr><td>Required chain, settlement currency or permissions unavailable</td><td>Current provider agreement and documented capabilities</td><td>Evaluate a migration if requirement is non-negotiable</td></tr>
        </tbody>
      </table>
      <p>The table gives investigation paths, not diagnoses from symptoms alone. The same missing credit can come from an old configuration, an interrupted worker, a wrong invoice association or a payment that never met your acceptance policy.</p>

      <h2>A small diagnostic example: what is really broken?</h2>
      <p>Consider a fictional sample of 40 paid orders. Thirty-six have exactly one credit. Two have none, and two have two credits each. The total credit count is 40, which looks correct at a glance.</p>
      <p>But the result is wrong for four customers. The right comparison is per order: expected credit count versus observed credit count, backed by the payment reference. Find the two missing records and the two extras. Keep the original records, and have an operator approve corrections before altering balances. Do not replay the entire batch against production.</p>
      <p>One possible implementation problem is that a notification is acknowledged before it is stored durably; another is that repeated deliveries trigger another credit. Providers expect retries, so a sound design must tolerate them. <a href="https://docs.bvnk.com/bvnk/api-explorer/bvnk-webhooks/bvnk-webhooks-api/" target="_blank" rel="noopener noreferrer">BVNK's webhooks documentation</a>, for example, describes signature authentication, acknowledgements, retries and duplicate-event handling. Check the specific provider's status semantics and security guidance. The receiving application must also prevent duplicate business actions, including when distinct events describe the same completed payment.</p>

      <h2>What should a payment integration diagnostic give you?</h2>
      <ol>
        <li>A map of the existing handoffs from provider to order, ledger, notification and fulfilment.</li>
        <li>A small evidence set identifying confirmed discrepancies, probable causes and missing evidence, kept separate from one another.</li>
        <li>A repair plan with a defined acceptance test, an owner for each external dependency, and a decision on whether the existing provider can stay.</li>
        <li>A safe path for any historical corrections, requiring business approval and an audit trail. No live money movement is required to diagnose the workflow.</li>
      </ol>
      <p>For implementation, I would agree on a test matrix before changing behaviour. A legitimate payment must unlock once. An authenticated duplicate must not add another credit. Missing events must be discoverable from authoritative records. An old or pending event must not silently overwrite verified completion; reversals or late-payment cases need their own policy. An interrupted worker must recover without reapplying the business action. Unmatched records must stay visible.</p>
      <p>This is also where a focused build can matter. The public <a href="https://github.com/theweb3wizard/Bursar/blob/main/recovery/CASE.md" target="_blank" rel="noopener noreferrer">Bursar Recovery case study</a> explores a related but narrower problem: an AI agent pays for an API result, loses the response, then retrieves the stored result with the original payment credential on Tempo testnet. The test showed no extra debit on retry and one worker execution after a service restart. It is prototype evidence for result recovery, not a claim about production payment integrations or a full machine restart.</p>

      <h2>What does a scoped repair cost?</h2>
      <p>The Web3 Wizard Labs offers a treasury and payout operations diagnostic from $750, usually three to five days, credited toward a related implementation sprint. An implementation sprint starts at $2,000 and typically runs seven to ten days for one agreed workflow. Final scope depends on access, history, provider behaviour and verification requirements. If the diagnostic shows a provider replacement is necessary, you should know the reason before committing to that larger build. It is not a formal audit or a promise that all historical data can be recovered.</p>
      <p>You can describe the problem with anonymized order identifiers, provider name, sample status history and where the records diverge. Keep keys and customer data out of the initial conversation. <Link href="/start?type=discovery">Request a focused diagnostic</Link>, or read how to <Link href="/insights/usdc-payment-confirmed-invoice-unpaid">trace a confirmed USDC payment that has not credited an invoice</Link> if you want to investigate the first record yourself.</p>
    </>
  );
}
