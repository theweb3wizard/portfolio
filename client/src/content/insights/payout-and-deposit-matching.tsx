import { Link } from "wouter";

export function StablecoinBatchPayoutReconciliation() {
  return (
    <>
      <p>Your treasury pays three contractors in a single Ethereum transaction. The explorer shows one successful transaction, but the finance report shows either one payment or three copies of the whole batch. How do you prove what each contractor actually received?</p>
      <p>Reconcile a stablecoin payout batch at the individual transfer level. One Ethereum-compatible transaction can emit several token transfer events. The transaction hash identifies the transaction, not an individual payment. Keep the approved payout ID, chain, transaction hash, receipt block hash, event index, verified token contract, sender, recipient and exact token quantity together. Link each supported transfer to the corresponding payout instruction without consuming the same evidence twice.</p>

      <h2>Why does a transaction hash alone cause reconciliation errors?</h2>
      <p>The <a href="https://eips.ethereum.org/EIPS/eip-20" target="_blank" rel="noopener noreferrer">ERC-20 standard</a> defines a Transfer event with the sender, recipient and amount. Ethereum's <a href="https://ethereum.org/developers/docs/apis/json-rpc/" target="_blank" rel="noopener noreferrer">JSON-RPC documentation</a> describes transaction receipts and the logs they contain, including the emitting address, transaction hash, block hash and log index. A batch contract can therefore create several distinct transfers under one hash. Treating that hash as a unique payout key can silently discard valid rows, even though the transaction succeeded.</p>

      <h2>A worked batch example: 720 USDC sent, 620 clearly attributable</h2>
      <p>Imagine four approved payout lines from a treasury with an authorized USDC batch workflow. These are fictional amounts and identifiers. The first two payments have the same wallet recipient, while the third and fourth use other wallets. All four instructions expect an approved USDC contract on the same chain.</p>
      <table>
        <thead><tr><th scope="col">Approved line</th><th scope="col">Expected transfer</th><th scope="col">Observed evidence</th><th scope="col">Review state</th></tr></thead>
        <tbody>
          <tr><td>P-201</td><td>220 USDC to wallet A</td><td>Hash H, log 41: 220 to A</td><td>Matched</td></tr>
          <tr><td>P-202</td><td>100 USDC to wallet A</td><td>Hash H, log 42: 100 to A</td><td>Matched</td></tr>
          <tr><td>P-203</td><td>300 USDC to wallet B</td><td>Hash H, log 43: 300 to B</td><td>Matched</td></tr>
          <tr><td>P-204</td><td>100 USDC to wallet C</td><td>Hash H, log 44: 100 to D</td><td>Unexpected destination</td></tr>
        </tbody>
      </table>
      <p>Both the expected batch and the four observed transfers total 720 USDC. Yet 100 USDC went to a destination different from the approved instruction. The report should show three matched payouts totaling 620 USDC, one outstanding 100 USDC payment, and one unexpected 100 USDC movement. That is not a net shortfall of 200 USDC: the last two entries describe different sides of the same discrepancy. Network gas belongs in a separate fee record.</p>
      <p>This is why I would not mark the entire batch paid on the strength of the total or a successful receipt. Nor would I automatically retry P-204. First investigate the unexpected movement, check the approved instruction and the execution evidence, then let the treasury owner decide the correction.</p>

      <h2>What if two payout lines are genuinely identical?</h2>
      <p>Suppose the batch includes two 100 USDC invoices for wallet A, and two matching transfer events. If the source batch provides an independently verifiable mapping from each line to an execution event, preserve it. Otherwise the receipt can show that wallet A received 200 USDC in two transfers, but cannot necessarily tell you which individual event paid which invoice. Keep the pair as a supported group with allocation unresolved until the operator provides the missing mapping. Do not assign invoice IDs based on arbitrary event order simply because the totals match.</p>
      <p>Check token identity as well as amount. A Transfer event can come from a different contract that uses the same ticker. <a href="https://developers.circle.com/wallets/tokens" target="_blank" rel="noopener noreferrer">Circle's token reference</a> lists supported USDC contract addresses by network. Use your approved chain and asset configuration, and compare quantities in integer token units before converting them for display.</p>

      <h2>What should the reconciliation workflow deliver?</h2>
      <ul>
        <li>Keep each approved payout instruction and the original batch file immutable, with the intended wallet, token and amount.</li>
        <li>Verify the transaction receipt, accepted chain, token contract and event data under an explicit confirmation policy. Record the source, block hash and log index; preserve older observations if a chain reorganization changes them.</li>
        <li>Allocate each observed transfer once. For multi-transfer invoices or shared recipients, require an evidence-backed allocation, not an invented one.</li>
        <li>Keep lifecycle states separate: approved, submitted, observed, verified, allocated, exception. A duplicate API delivery should not create another ledger entry.</li>
      </ul>
      <p>Before commissioning a build, ask to see a repeatable test with a wrong destination but correct total, a duplicate delivery, an ambiguous equal-amount pair, and a transaction no longer on the accepted chain. The report should preserve unresolved rows and support human review rather than move money. This guide is a fictional example of reconciliation logic, not proof of a live treasury deployment or an accounting opinion.</p>
      <p>I build focused transaction reconciliation workflows at The Web3 Wizard Labs. If your treasury is still using one transaction hash as one payment, <Link href="/start?type=discovery">tell me what your payout file and explorer export disagree about</Link>. Start with anonymized payout IDs and sample fields. For the close process, read the <Link href="/insights/stablecoin-month-end-reconciliation">month-end reconciliation checklist</Link>.</p>
    </>
  );
}

export function StablecoinDepositMemoReconciliation() {
  return (
    <>
      <p>Someone pays 250 USDC to the receiving account. The blockchain says it arrived, but your application cannot identify whose deposit it is. The payout team sees the funds; the support team sees an unpaid customer. What is missing?</p>
      <p>A shared deposit address may belong to many customers. On some payment flows, receiving funds and allocating them to a customer are two separate operations. A required memo, destination tag or muxed account identifier tells the recipient which balance or payment intent to credit. When that identifier is missing or wrong, preserve the transfer evidence and route it to a review queue. Do not credit a customer solely because the amount matches.</p>

      <h2>When does the deposit need another identifier?</h2>
      <p>It depends on your receiving platform and payment method. <a href="https://developers.stellar.org/docs/build/guides/transactions/pooled-accounts-muxed-accounts-memos" target="_blank" rel="noopener noreferrer">Stellar's pooled-account guidance</a> explains that services can use a single underlying account, then map payments to customers using memos or muxed addresses. A muxed address itself encodes an account identifier; use the exact instructions provided rather than adding a guessed memo.</p>
      <p>For a real stablecoin payment-provider example, <a href="https://developers.circle.com/cpn/stablecoin-payments/howtos/receive-stablecoin-payin" target="_blank" rel="noopener noreferrer">Circle's stablecoin payin documentation</a> says that its payment methods for memo-based networks can include an addressTag that the payer must include for payment-intent attribution. This is not a claim that all Circle products, all assets or all wallets use that field. Follow the provider's actual instructions for the chosen payment route.</p>
      <p>Do not treat the memo as the asset identity. On Stellar, an issued asset has both a code and an issuer, as <a href="https://developers.stellar.org/docs/learn/fundamentals/stellar-data-structures/assets" target="_blank" rel="noopener noreferrer">the asset documentation</a> explains. Your workflow must also check the correct network, asset and issuer, recipient and amount.</p>

      <h2>A worked example: 750 USDC received, only 250 allocated automatically</h2>
      <p>Imagine a fictional business has a shared receiving account and has issued three deposit instructions, each for 250 USDC. For this example the platform requires a distinct memo ID per intent.</p>
      <table>
        <thead><tr><th scope="col">Observed deposit</th><th scope="col">Memo ID</th><th scope="col">Matching evidence</th><th scope="col">Result</th></tr></thead>
        <tbody>
          <tr><td>D-31: 250 USDC</td><td>501</td><td>Open intent I-501, exact asset and destination</td><td>Allocate 250 USDC to I-501</td></tr>
          <tr><td>D-32: 250 USDC</td><td>None</td><td>No customer attribution</td><td>Hold for review</td></tr>
          <tr><td>D-33: 250 USDC</td><td>999</td><td>No valid intent for that memo</td><td>Hold for review</td></tr>
        </tbody>
      </table>
      <p>There are 750 USDC in observed deposits but only 250 USDC supported for automatic allocation. Preserve the other 500 USDC in an unallocated deposit report, subject to the business's accounting policy. Intents I-502 and I-503 remain open. Assigning the two unknown deposits to them merely to make the balances agree is not reconciliation.</p>
      <p>In a second scenario, a payer mistakenly supplies an identifier that does map to a different open intent. A valid-looking mapping is not necessarily proof the payer intended that account. If the expected sender or other agreed evidence conflicts, stop automatic allocation and flag the record. Never disclose another customer's account information to the requester.</p>

      <h2>What should support and finance retain for an uncredited deposit?</h2>
      <ol>
        <li>Save the issued payment intent or deposit instruction, including network, expected asset, address, exact identifier type and value, and amount if fixed. Preserve the original instruction when it changes.</li>
        <li>Record the received payment's transaction hash and particular payment operation, its asset, recipient, quantity, confirmation evidence and the actual on-chain memo or muxed destination. A private wallet note is not necessarily part of a transaction.</li>
        <li>Track provider deposit or payment ID, status history, credited customer ledger record (if any), and a redacted evidence request. Keep unavailable fields explicitly unknown.</li>
        <li>When attribution is resolved, retain who approved it, the reason and source links. A replay must not credit the same incoming deposit twice.</li>
      </ol>
      <p>For Stellar, traditional transactions can contain multiple operations and a memo is transaction-wide; see <a href="https://developers.stellar.org/docs/learn/fundamentals/transactions/operations-and-transactions" target="_blank" rel="noopener noreferrer">Stellar's transaction guidance</a>. Track the particular received payment operation, not just its hash, and do not apply a transaction-wide memo to unrelated operations without a defined rule.</p>

      <h2>Can a missing memo always be recovered?</h2>
      <p>No. If another business or a custodial platform controls the receiving account, it alone determines its recovery procedure. For example, <a href="https://help.coinbase.com/en/exchange/crypto-transfers/memo-not-included" target="_blank" rel="noopener noreferrer">Coinbase Exchange's missing-memo help page</a> explains that a deposit may not be recognized without the required identifier. It does not promise recovery. Sending a second payment will not change the first transaction. Ask the receiving provider through its official support channel, retain the transaction reference, and wait for confirmed instructions. An application should not collect seed phrases or private keys.</p>
      <p>If you operate a payment system, require a developer to demonstrate missing and incorrect identifiers, duplicate deliveries, valid-but-conflicting mappings and correctly attributed deposits using test data. Ask for a review queue that preserves all receipt evidence and an allocation log. The worked example is illustrative and does not claim that funds can be recovered or that any particular provider supports a given route.</p>
      <p>I build payment and reconciliation workflows for businesses moving money on-chain. If shared-address deposits are reaching you but not their intended customer records, <Link href="/start?type=discovery">describe one redacted mismatch</Link>. For other payment-state failures, see <Link href="/insights/usdc-payment-confirmed-invoice-unpaid">why a confirmed USDC payment may not credit an invoice</Link>.</p>
    </>
  );
}
