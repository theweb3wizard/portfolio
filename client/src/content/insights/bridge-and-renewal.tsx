import { Link } from "wouter";

export function StablecoinBridgeReconciliation() {
  return (
    <>
      <p>Your treasury starts the day with 5,000 USDC across two wallets. At closing time the dashboards say you have 4,000 USDC, but the team has made no vendor payments. A bridge transfer may explain why.</p>
      <p>To reconcile a cross-chain USDC transfer, record the source debit, the protocol message that connects it to the destination, and the verified destination credit separately. If the source debit is confirmed but there is no destination credit, keep the principal in a distinct in-flight or exception register. Do not treat it as available cash on either chain.</p>
      <h2>Why is the destination balance still zero?</h2>
      <p>Some bridges lock and release assets; others burn and mint them. Circle's Cross-Chain Transfer Protocol (CCTP) uses burn and mint for native USDC on supported chains. A successful source transaction is one stage. Its linked message needs an attestation, meaning the protocol's signed evidence, before it can be redeemed on the destination.</p>
      <p>In a <a className="inline-link" href="https://github.com/MystenLabs/sui/issues/28379">public Sui Bridge issue</a>, a user reported that an attestation was ready but the screen still showed an unfinished transfer. A contributor later linked a destination mint transaction and subsequent wallet activity. The thread is a useful reminder to verify the destination receipt rather than treat an unfinished screen as a financial loss.</p>
      <p>Circle's <a className="inline-link" href="https://developers.circle.com/cctp/howtos/troubleshoot-transfers">CCTP troubleshooting guide</a> separates burn confirmation, attestation and mint. A ready attestation alone does not prove that funds have reached the destination wallet.</p>
      <h2>A month-end example: 1,000 USDC still in transit</h2>
      <p>Imagine a company owns an Ethereum wallet with 4,000 USDC and a Base wallet with 1,000 USDC. It initiates a bridge of 1,000 USDC from Ethereum to Base. For this fictional example, the protocol charges 5 USDC out of the bridged amount; the expected mint is 995 USDC. The 1,000 principal has been debited before the reporting cutoff. The fee allocation is known from an agreed quote, but the final fee and receipt will be verified on completion.</p>
      <div className="my-6 rounded-lg border border-border bg-card p-4 overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="text-left font-semibold mb-2">Fictional treasury movement; all amounts in USDC</caption>
          <thead><tr><th scope="col">At cutoff</th><th scope="col">Ethereum</th><th scope="col">Base</th><th scope="col">In flight (expected net)</th><th scope="col">Fee reconciliation</th></tr></thead>
          <tbody>
            <tr><td>Before bridge</td><td>4,000</td><td>1,000</td><td>0</td><td>0</td></tr>
            <tr><td>Burn confirmed, mint absent</td><td>3,000</td><td>1,000</td><td>995</td><td>5 expected</td></tr>
            <tr><td>Mint verified next day</td><td>3,000</td><td>1,995</td><td>0</td><td>5 verified</td></tr>
          </tbody>
        </table>
      </div>
      <p>At cutoff the available wallet balance is 4,000 USDC, not 4,995. The 995 belongs in the open bridge register. Together with the expected 5 fee, the quantities account for the original 5,000. If the fee is unknown, leave the gross 1,000 debited units in review against the unverified net and fee; don't silently assign a fee to force the numbers to balance. Native gas paid in ETH belongs in an ETH balance reconciliation, not in the USDC calculation.</p>
      <p>The next morning the destination mint arrives. Close the bridge record using the actual destination receipt and fee evidence, and retain the original cutoff snapshot. Otherwise a later report will incorrectly suggest that cash was available the previous night.</p>
      <h2>How should a bridge record be matched?</h2>
      <p>Record one row per transfer request, including its source and destination network, token identifier and wallet ownership. A source transaction may contain multiple messages, so use each protocol message identity rather than joining only on a source transaction hash or on an amount.</p>
      <ul>
        <li>Source transaction and transfer or message index, confirmed debited amount and source timestamp.</li>
        <li>Protocol name and version, source and destination domain, unique message identifier and attestation status.</li>
        <li>Destination transaction and receipt identifier, actual token amount, verified beneficiary and destination timestamp.</li>
        <li>Quoted and actual fees, cutoff, review status and who owns the next action.</li>
      </ul>
      <p>Circle's <a className="inline-link" href="https://developers.circle.com/cctp/references/technical-guide">technical guide</a> specifies the source domain, destination domain, nonce and message body in CCTP V2. Other bridge protocols can use different identifiers. A transaction on the source chain and one on the destination do not necessarily share a hash. Link them only using the protocol's evidence and the actual transfer data. Verify the token and wallet rather than relying on a matching symbol or address format.</p>
      <h2>Before authorizing a second bridge</h2>
      <p>Ask your developer to demonstrate what the report does when the destination credit is absent; when an unrelated receipt has the same amount; and when the real destination event first arrives after cutoff. A duplicate import should keep only one linked receipt. A failed source transaction should not create a confirmed principal debit.</p>
      <p>If the first bridge has a confirmed debit, wait for verified protocol status or escalate through the official provider before approving another transfer. Never provide a seed phrase to someone claiming they can recover an unfinished bridge. The proper resolution depends on the bridge, its version and the actual message state.</p>
      <p>I can build a read-only exception view around your existing wallet data and bridge provider: linked movements, available balance and unresolved transfers, with evidence references. Your finance team decides the accounting treatment and authorized operators handle any recovery. <Link href="/services" className="inline-link">See the reconciliation service</Link> or <Link href="/start?type=discovery" className="inline-link">bring one problematic source and destination record</Link>. For adjacent financial records, see the <Link href="/insights/stablecoin-month-end-reconciliation" className="inline-link">stablecoin month-end checklist</Link>.</p>
    </>
  );
}

export function StablecoinSubscriptionCancelRenewal() {
  return (
    <>
      <p>Someone cancels their $49 monthly subscription at 9:58 AM. Two minutes later your scheduled renewal sends another payment request. When the payment update arrives, your application sets the customer back to active.</p>
      <p>To stop a stablecoin renewal after cancellation, persist the customer's cancellation and the effective renewal cutoff before any new attempt starts. Treat an existing payment attempt, the customer's paid access and their wallet spending permission as separate records. A late successful payment notification must record the actual money movement without silently restoring automatic billing.</p>
      <h2>Does canceling the subscription revoke the wallet approval?</h2>
      <p>It depends on how your payment system was built. Some products ask customers to pay each invoice manually; others use a limited on-chain spending authorization. A payment provider may also maintain a separate subscription cancellation process. An ERC-20 approval gives a spender permission to move certain tokens; it does not by itself record what service period a merchant sold.</p>
      <p>For example, <a className="inline-link" href="https://developers.cloudflare.com/billing/payment-methods/stablecoin-payments/">Cloudflare's stablecoin billing guide</a> describes permit-based recurring charges, failed payments when permissions are revoked, and possible fallback to a saved card. Revoking that wallet permission is therefore not the same as canceling the entire service. <a className="inline-link" href="https://docs.exodus.com/checkout/api-reference/subscriptions">Exodus Checkout's subscription API</a> documents a cancellation process with an in-progress state and refusal of charge requests during that state. The same documentation warns that a particular timeout can leave its subscription active, so a cancel request is not confirmation of a cancel result. Check the actual provider's contract and cancellation status rather than assuming all providers work alike.</p>
      <h2>What if cancellation and renewal happen at almost the same time?</h2>
      <p>Consider a fictional membership, SUB-42. December access is paid through Jan 1 at 10:00 UTC, with a 49 USDC renewal scheduled for that time. The customer requests cancellation effective at the end of the existing period at 09:58 UTC. The business policy says it will not collect the next period after that request and any already-settling payment must be reviewed. Here are four cases its support team should be able to distinguish.</p>
      <div className="my-6 rounded-lg border border-border bg-card p-4 overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="text-left font-semibold mb-2">Synthetic acceptance cases for SUB-42</caption>
          <thead><tr><th scope="col">Observed event order</th><th scope="col">Renewal</th><th scope="col">Access and money</th></tr></thead>
          <tbody>
            <tr><td>09:58 cancel; queued renewal begins 10:00</td><td>Reject new attempt</td><td>End access at 10:00; no new charge</td></tr>
            <tr><td>09:57 renewal already submitted; 09:58 cancel; 10:02 confirms</td><td>Keep renewal disabled</td><td>Record 49 received; hold for policy review; no automatic access extension</td></tr>
            <tr><td>09:57 attempt submitted; 09:58 cancel; attempt fails</td><td>Do not retry</td><td>No confirmed renewal payment; access ends at 10:00</td></tr>
            <tr><td>Same 49 success received twice after cancellation</td><td>Remain canceled</td><td>Record receipt once; one review case, no second charge or refund</td></tr>
          </tbody>
        </table>
      </div>
      <p>In the second case the money actually arrived. Dropping that message because the account is canceled would hide funds. Mark the receipt for review against the promised terms and applicable rules, then either return the payment through the authorized process or apply it to access only if that outcome is appropriate and agreed. Turning off access does not return USDC.</p>
      <h2>What should engineering store before the renewal runs?</h2>
      <p>Keep the account's renewal cancellation timestamp and effective date, the paid-through date, every charge attempt with the invoice ID and provider reference, and the payment permission's known status. Record the customer-facing confirmation alongside the cancellation.</p>
      <p>Give the charge worker a single attempt key per subscription and billing period, and recheck the cancellation before dispatch. Reserve that attempt atomically with the subscription's current version or equivalent concurrency control. This stops two local workers from making separate attempts for the same period and prevents a locally queued retry from treating an old subscription snapshot as permission to charge.</p>
      <p>There is still a gap between your database and the external payment system: a charge already submitted may settle after cancellation. Use the payment provider's documented cancellation and attempt-status interfaces. If an external attempt has an unknown outcome, reconcile it before retrying. Never assume a timeout means there was no charge. Where an external provider supports an idempotency key, reuse that exact key for a legitimate retry, not a freshly generated one.</p>
      <p>If you support multiple payment methods, check that cancellation stops fallback collection as well. Show the customer how to inspect or revoke relevant on-chain spending permission when their payment method requires it. Do not promise that clicking disconnect will revoke an approval; display whether revocation is confirmed separately.</p>
      <h2>What would I ask a developer to prove?</h2>
      <p>Run the cases above in staging with a deliberately delayed payment response, a restarted worker and replayed notifications. Show that the original paid-through date survives the cancellation, that future billing stays disabled, and that a confirmed late payment remains visible until someone resolves it. Verify the provider and any fallback method stopped future renewals before promising that to a customer.</p>
      <p>If you already collect subscriptions and the cancellations are unreliable, you may not need a new checkout. I can scope a repair around one existing billing flow, including the payment-to-access records, a review queue and regression tests. <Link href="/services" className="inline-link">See payment workflow services</Link> or <Link href="/start?type=discovery" className="inline-link">bring one redacted cancellation timeline</Link>. If your problem is confirming payment before granting access, start with <Link href="/insights/usdc-payment-confirmed-invoice-unpaid" className="inline-link">matching the receipt to the invoice</Link>.</p>
    </>
  );
}
