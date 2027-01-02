import { Link } from "wouter";

export function StablecoinPayoutReturnedAfterCompletion() {
  return (
    <>
      <p>On Monday, your provider shows a $1,000 payout as completed. On Wednesday, the beneficiary's bank sends it back. The original payment remains in your records, but the supplier is still waiting for the $1,000.</p>
      <p>How do you reconcile a stablecoin-funded payout that was returned after completion? Keep the original payout, the bank return, the provider balance credit and any subsequent wallet refund separate. Link them using the provider's transaction references. Reopen the payment for review when the return is verified, and do not authorize a replacement until you know where the returned funds are.</p>
      <h2>Why completed does not necessarily mean permanently paid</h2>
      <p>This is a specific risk at the banking end of a crypto-to-fiat payment. It does not mean a confirmed blockchain transaction has been unwound. The bank can reject or return the fiat transfer after the provider initially recorded it as complete.</p>
      <p>In its <a className="inline-link" href="https://docs.bvnk.com/bvnk/use-cases/fiat/payout-overview/">fiat payout documentation</a>, BVNK explicitly allows a later returned state after provider completion. NOAH's <a className="inline-link" href="https://docs.noah.com/api-concepts/compliance-freezes-refunds-reversals/">reversal documentation</a> uses a different model: the old transaction stays settled, and a separate incoming record links back to it. In NOAH's documented two-step bank-return flow, a subsequent outgoing transaction can return crypto to the original sending wallet.</p>
      <p><a className="inline-link" href="https://docs.conduit.financial/guides/returns-and-recalls">Conduit's return guide</a> makes another important distinction. A return notification can arrive before funds have been credited to the customer's balance. A provider can also arrange a replacement payout. If your workflow creates its own new payout at that moment, the two instructions could overlap.</p>
      <h2>Follow the funds in a fictional $1,000 example</h2>
      <p>Suppose an approved supplier payout uses 1,000 USDC to send $1,000, at an assumed one-to-one conversion and with no original fees for this illustration. The bank later returns $970 after a $30 charge, and the provider credits 970 USDC at the same illustrative conversion. A separate wallet refund delivers 969.50 USDC; the provider record identifies the remaining 0.50 USDC as a withdrawal fee.</p>
      <div className="my-6 rounded-lg border border-border bg-card p-4 overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="text-left font-semibold mb-2">Synthetic payment history, not a real provider statement</caption>
          <thead><tr><th scope="col">Record</th><th scope="col">Movement</th><th scope="col">Supplier / treasury action</th></tr></thead>
          <tbody>
            <tr><td>PAY-81, initial payout</td><td>1,000 USDC funding; $1,000 sent</td><td>Original payout history retained</td></tr>
            <tr><td>RET-81, bank return</td><td>$970 returned; $30 charge evidenced</td><td>Supplier payment needs review</td></tr>
            <tr><td>CR-81, internal credit</td><td>970 USDC credited to provider balance</td><td>Provider balance, not external wallet receipt</td></tr>
            <tr><td>W-81, optional wallet refund</td><td>969.50 USDC received; 0.50 USDC fee</td><td>Refund hash matched to original flow</td></tr>
          </tbody>
        </table>
      </div>
      <p>These are linked movements, not four independent supplier payments. If the wallet refund has happened, counting both the 970 provider credit and the 969.50 wallet receipt as available would overstate cash. At the assumed conversion rate, the 969.50 returned units and the two evidenced charges account for the original 1,000. If the conversion rate or fees are unknown, retain the unexplained difference for review instead of inventing a balancing charge.</p>
      <p>In this example the supplier is still owed the original amount under the agreed payment arrangement. Your finance team should confirm the obligation and fee treatment. A new payout might require additional funding, even though some money came back.</p>
      <h2>What should the return register show?</h2>
      <ul>
        <li>The approved obligation ID, original payout reference, recipient, asset, fiat amount and any provider-side bank reference.</li>
        <li>The return reference, reason, currency, timestamp and amount actually returned. Keep the provider's original status history.</li>
        <li>The internal balance credit or replacement attempt, if one exists, with its own reference; any external wallet refund must also have independently verified receipt evidence.</li>
        <li>The remaining difference with known fees and conversion evidence, the person responsible for reviewing the exception, and whether a replacement has been approved.</li>
      </ul>
      <p>Use the relationships that the provider actually supplies. NOAH documents a <code>Reverses</code> reference for the old payout and an <code>AdjustmentFor</code> object for the separate crypto refund. Conduit documents <code>retryOf</code> for a replacement. An equal amount is not sufficient proof that two records belong together.</p>
      <h2>Test the process before you send money again</h2>
      <p>Take one redacted returned payout into staging or reproduce it with synthetic data. Deliver the return notification twice, replay the older completion update after it, and delay the provider balance credit. The system should preserve the old transaction, create only one return case, and avoid calling the payout API while the outcome is incomplete.</p>
      <p>Then simulate a real replacement issued by the provider. It should appear as its own attempt against the same obligation, rather than trigger a second payment. Make sure your report explains the amount difference even if the original provider screen still says settled.</p>
      <p>I can help build a read-only reconciliation view and human-reviewed return queue around an existing payment provider. The scope can include linked records, exception ownership and regression checks, without taking custody or authorizing transfers. <Link href="/start?type=discovery" className="inline-link">Bring one redacted return timeline</Link> or start with the <Link href="/insights/stablecoin-settlement-bank-reconciliation" className="inline-link">guide to settlement and bank matching</Link> if the original payout has not been reconciled yet.</p>
      <p className="text-sm text-muted-foreground">Research and drafting were AI-assisted; the worked amounts are illustrative.</p>
    </>
  );
}

export function StablecoinExpiredCheckoutLatePayment() {
  return (
    <>
      <p>A customer opens a 120 USDC checkout, gets distracted while sending the payment, then opens a fresh invoice after the first one expires. Two payments eventually arrive. Your shop has one order to fulfil, and support has 240 USDC to account for.</p>
      <p>If a stablecoin invoice is paid after expiration, preserve the receipt and its link to the original invoice, then check the status of the order and every replacement invoice before delivering the product or returning money. Expiration governs the checkout session. It does not erase a transfer that has already occurred.</p>
      <h2>What the expiry clock actually controls</h2>
      <p>A payment integration can have a price-lock deadline, a checkout deadline and a separate period for detecting payments. An on-chain send seen before the timer expires might still await confirmations. A send first detected afterwards needs a different review. The precise rules depend on your payment provider and configuration.</p>
      <p>A merchant using the BTCPay Server Shopify integration <a className="inline-link" href="https://github.com/btcpayserver/btcpayserver/issues/6021">reported late Bitcoin payments that were difficult to match automatically</a>, alongside expired orders that kept stock reserved. The thread reports a fix for the stock-release behaviour in version 1.13.2. The underlying question still matters when a shop uses stablecoins: what happens to a valid payment after the checkout has closed?</p>
      <p>The <a className="inline-link" href="https://github.com/btcpayserver-tether/BTCPayServer.Plugins.USDt/blob/master/README.md">BTCPay USDt plugin documentation</a> describes continuing to monitor expired invoice destinations during the store's configured monitoring period on supported chains. <a className="inline-link" href="https://docs.tillsafe.com/concepts/amounts/">Tillsafe's amount documentation</a> describes a different timing policy: it can credit stablecoin receipts inside a defined grace period, while later detected receipts become exceptions. Neither implies unlimited monitoring of an old address.</p>
      <h2>Two invoices, one order: a worked example</h2>
      <p>Here is a fictional checkout for order O-72. Invoice I-1 asks for 120 USDC and expires at 14:15 UTC. A customer opens replacement invoice I-2 at 14:16. Both invoices remain tied to O-72, although only I-2 is offered for a new payment. Assume the quantities below are confirmed receipts on the expected network, using the expected token, with fees paid separately.</p>
      <div className="my-6 rounded-lg border border-border bg-card p-4 overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="text-left font-semibold mb-2">Synthetic receipt and order history</caption>
          <thead><tr><th scope="col">Time (UTC)</th><th scope="col">What the payment evidence shows</th><th scope="col">Order decision</th></tr></thead>
          <tbody>
            <tr><td>14:15</td><td>I-1 expired; no receipt detected</td><td>No fulfilment</td></tr>
            <tr><td>14:16</td><td>I-2 opened</td><td>Keep I-1 linked to O-72</td></tr>
            <tr><td>14:18</td><td>120 USDC confirmed on I-1</td><td>Hold late receipt for review against terms and stock</td></tr>
            <tr><td>14:21</td><td>120 USDC confirmed on I-2</td><td>Apply 120 to O-72 once; retain I-1 receipt as an exception</td></tr>
          </tbody>
        </table>
      </div>
      <p>Assume the shop policy explicitly permits automatic fulfilment of I-2 at its confirmed amount, and the item is available. It owes one order, not two. It has received 240 USDC, allocated 120 and has a further 120 to resolve. If the business had instead accepted I-1 under its late-payment policy, I-2 would be the duplicate economic payment. The order remains fulfilled only once.</p>
      <p>Keep the extra receipt visible even if I-1 has an expired status. It may need a customer-agreed credit or an authorized refund under the shop's terms. Do not send funds back to an exchange deposit address or any unverified destination just because it appeared as the source of the transfer. Use the provider's documented refund process and confirm the customer and authorized destination.</p>
      <h2>How to keep late transfers from becoming lost records</h2>
      <p>Persist the order ID, both invoice IDs, creation and expiry timestamps, amount, token identifier, network and payment addresses. Retain retired invoice mappings and the actual provider monitoring scope. Store each confirmed receipt with a stable payment identifier or chain and transfer identity, and record how it was allocated.</p>
      <p>BTCPay's <a className="inline-link" href="https://docs.btcpayserver.org/Development/ecommerce-integration-guide/">ecommerce integration guide</a> instructs developers to check both the primary invoice status and its additional payment status. A single expired badge can omit information about a partial or late payment. Use authenticated notifications and query the authoritative invoice when its current state is uncertain.</p>
      <p>The order also needs its own fulfilment guard. A unique operation per order can stop two invoice updates from each creating a delivery. It cannot make a warehouse system reliable by itself: a delivery with an unknown response needs its own status check before a retry.</p>
      <h2>A useful checkout test</h2>
      <p>Use a sandbox or synthetic records to expire I-1, create I-2, then deliver the two valid payment records in the opposite order and repeat each notification. Confirm that the shop records each transfer exactly once, grants the order once, and leaves the excess in review. Repeat with no stock left when the first receipt appears late; the shop should keep the customer informed without promising an unavailable product.</p>
      <p>If the provider does not monitor a retired address indefinitely, give support a documented route for investigating payments reported outside that window. Don't tell someone to pay again until their earlier transfer has been checked.</p>
      <p>I can scope a checkout repair that keeps your existing provider, preserves payment history, and makes the handoff to fulfilment unambiguous. <Link href="/start?type=discovery" className="inline-link">Bring one expired invoice and its replacement in a redacted timeline</Link>. If the issue is a received amount that differs from the invoice, see <Link href="/insights/stablecoin-partial-overpayment-refunds" className="inline-link">the partial-payment and refund guide</Link>.</p>
      <p className="text-sm text-muted-foreground">Research and drafting were AI-assisted; the worked order is fictional.</p>
    </>
  );
}
