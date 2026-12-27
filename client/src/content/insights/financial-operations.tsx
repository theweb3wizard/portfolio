import { Link } from "wouter";

export function UsdcPaymentConfirmedInvoiceUnpaid() {
  return (
    <>
      <p>
        You receive a message from a customer saying they paid 600 USDC. They send a transaction hash. You open the explorer and it says the transaction succeeded. Your invoice dashboard still says unpaid.
      </p>
      <p>
        A confirmed USDC transfer can leave an invoice unpaid when the payment cannot be matched to the expected network, token, recipient, amount or invoice reference. The blockchain can tell you that a transfer happened. Your billing system must establish what it paid for. Those are two separate jobs.
      </p>

      <h2>What should you check before marking the invoice paid?</h2>
      <p>
        Start with the original invoice, not the screenshot from the customer. Write down the expected amount, network, token contract, receiving address and invoice ID. Then retrieve the transaction receipt on the network you actually accept and compare it with that record.
      </p>
      <ol>
        <li><strong>Network:</strong> Did the transfer happen on the chain this invoice accepts? The same looking wallet address on another EVM network does not make it the same payment.</li>
        <li><strong>Token:</strong> Check the emitting token contract, not just the symbol in a block explorer. A different token can use the same name.</li>
        <li><strong>Recipient:</strong> Look at the recipient of the actual token transfer. The transaction's outer destination may be a payment contract or a router.</li>
        <li><strong>Amount:</strong> Compare integers in the token's smallest units. Check whether the invoice allows installments or overpayments before allocating them.</li>
        <li><strong>Confirmation:</strong> Verify execution succeeded and the receipt meets your chain-specific confirmation policy. A transaction that was merely submitted is not sufficient evidence.</li>
        <li><strong>Invoice association:</strong> Use an invoice-specific payment address, verified provider payment ID, or supported reference tied to the invoice. Check that the same transfer event has not already been credited.</li>
      </ol>
      <p>
        For EVM token transfers, the <a className="inline-link" href="https://eips.ethereum.org/EIPS/eip-20">ERC-20 standard</a> describes the Transfer event. The <a className="inline-link" href="https://ethereum.org/developers/docs/apis/json-rpc/">Ethereum JSON-RPC reference</a> describes transaction receipts and their logs. Circle's <a className="inline-link" href="https://developers.circle.com/sdks/modular/web-sdk">wallet SDK documentation</a> lists supported USDC contract addresses by chain. Use the current issuer or provider documentation for your actual payment rail rather than copying an old address from a tutorial.
      </p>

      <h2>A worked example: two invoices worth 600 USDC each</h2>
      <p>
        Imagine an agency has two open invoices, INV-101 and INV-102. Both request 600 USDC on Base using the same receiving wallet. One customer submits a hash. The following hypothetical receipts show why checking the amount alone cannot settle the question.
      </p>
      <div className="my-6 rounded-lg border border-border bg-card p-4 overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="text-left font-semibold mb-2">Illustrative outcomes; not live payments</caption>
          <thead><tr><th scope="col">Receipt</th><th scope="col">Decision</th><th scope="col">Why</th></tr></thead>
          <tbody>
            <tr><td>600 USDC on Base, other recipient</td><td>Do not credit</td><td>Wrong destination</td></tr>
            <tr><td>600 lookalike tokens on Base, right wallet</td><td>Do not credit</td><td>Wrong token contract</td></tr>
            <tr><td>600 USDC on Ethereum, right wallet</td><td>Review separately</td><td>Wrong network for this invoice</td></tr>
            <tr><td>599 USDC on Base, right wallet, INV-101 reference</td><td>Keep balance open</td><td>1 USDC short, assuming verified association and partial payments permitted</td></tr>
            <tr><td>600 USDC on Base, right wallet, no usable reference</td><td>Hold for review</td><td>Two possible invoices</td></tr>
            <tr><td>600 USDC on Base, right wallet, verified INV-102 association</td><td>Credit INV-102 once</td><td>All terms match, if confirmation policy is met</td></tr>
          </tbody>
        </table>
      </div>
      <p>Do not automatically ask the user to pay again. If funds arrived on an unexpected network or rail, first establish where they went and whether the provider or authorized wallet owner can resolve the exception. Recovery is not guaranteed.</p>

      <h2>What if the payment webhook was delayed or delivered twice?</h2>
      <p>
        Separate confirmation, invoice allocation and order fulfillment. A webhook may arrive late, out of order or more than once. Store the provider event ID, then identify the specific transfer independently. On an EVM rail that may mean chain ID, transaction hash and log index, rather than the hash alone. Use an atomic allocation record so two workers cannot spend the same receipt twice, and a durable fulfillment record so a retry cannot issue the product or credits twice.
      </p>
      <p>
        Keep a reconciliation job that can replay recent confirmed activity against unpaid invoices. Review ambiguous matches and record corrections, including who approved them. The customer receives an explanation rather than a silent status that never changes.
      </p>

      <h2>What can you inspect before paying for a new system?</h2>
      <p>
        I worked on <a className="inline-link" href="https://github.com/theweb3wizard/Bursar">Bursar</a>, an open-source payment verification prototype on Tempo Moderato testnet. Its offline demo uses synthetic receipts and keeps an invoice open when the token recipient is wrong, even when the amount and memo match. <a className="inline-link" href="https://github.com/theweb3wizard/Bursar/pull/7">PR #7</a> records 18 offline test passes covering receipt and middleware cases. The prototype uses an in-memory ledger, not production-grade durable fulfillment. It is a way to inspect the verification logic, not evidence of a live client payment system.
      </p>
      <p>
        If you are evaluating your own integration, ask the team to show one normal payment, one wrong recipient, one short payment, one ambiguous match and a repeated event. The acceptance criteria should say which invoices stay open and why. The final step is demonstrating that a retry after restart cannot grant credits again.
      </p>
      <p>
        If your team already has these controls, you may only need a better exception screen. If it does not, the <Link href="/services" className="inline-link">payment reconciliation and workflow repair service</Link> can be scoped around the existing stack, without replacing your provider or asking for custody of funds. Bring one redacted invoice and one example receipt to the <Link href="/start?intent=fit-call" className="inline-link">fit conversation</Link>.
      </p>
      <p>
        For month-end records after payments have been matched, see <Link href="/insights/prepare-crypto-transaction-records-accountant" className="inline-link">how to prepare crypto transaction records for your accountant</Link>.
      </p>
    </>
  );
}

export function PrepareCryptoTransactionRecordsAccountant() {
  return (
    <>
      <p>
        Imagine handing your accountant four exchange exports, three wallet addresses and a folder of payment screenshots. The balances may look right, but they still cannot explain where a particular deposit came from. One exchange shows a withdrawal, another wallet shows an incoming transfer, and the accounting file lists both.
      </p>
      <p>
        To prepare missing crypto transaction records for an accountant, start with a list of every relevant account and wallet. Recover original statements and on-chain transaction evidence, link records that describe the same movement, and document what remains unknown. Give your accountant a traceable transaction history, not a spreadsheet that hides unresolved questions.
      </p>

      <h2>What records should you collect first?</h2>
      <p>
        Make one inventory row per exchange account, custodian or wallet, including accounts no longer used. Label which business or individual controlled each account, the relevant dates and the supported networks. Obtain only the data needed for the agreed reporting period, including the opening records needed to interpret it.
      </p>
      <ul>
        <li><strong>Exchange exports:</strong> Original trade or fill reports, deposits, withdrawals, fees and account statements. Keep the export date, source account and period with the file.</li>
        <li><strong>Blockchain records:</strong> Public wallet addresses, chain names, transaction hashes, event or instruction identifiers, token identifiers, raw quantities and timestamps.</li>
        <li><strong>Business records:</strong> Invoices, payroll or payout registers, bank statements and provider payment IDs that establish the purpose of particular transfers.</li>
        <li><strong>Earlier reports:</strong> Previous exports and any acquisition or valuation records already reviewed by your accountant. A derived report does not replace the original evidence.</li>
      </ul>
      <p>
        For example, <a className="inline-link" href="https://help.coinbase.com/en/coinbase/taxes/tools/statements">Coinbase's own statement guide</a> describes how to request account records; check the actual export options for each platform you used. Never send a seed phrase, private key, exchange password or API key with withdrawal permission to someone preparing transaction data.
      </p>

      <h2>How do you distinguish a transfer from two independent transactions?</h2>
      <p>
        Here is an entirely fictional movement between two accounts controlled by the same business. Both source rows matter, but the wallet-to-wallet movement should be linked rather than blindly counted twice.
      </p>
      <div className="my-6 rounded-lg border border-border bg-card p-4 overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="text-left font-semibold mb-2">Synthetic data for an accountant handoff</caption>
          <thead><tr><th scope="col">Source record</th><th scope="col">Observed evidence</th><th scope="col">Review decision</th></tr></thead>
          <tbody>
            <tr><td>Exchange A, withdrawal row 18</td><td>500 USDC withdrawn; hash H1</td><td>Link to wallet receipt if verified</td></tr>
            <tr><td>Wallet B, transfer event 0 of H1</td><td>495 USDC received; same confirmed transfer</td><td>Linked movement; confirm separate 5 USDC fee</td></tr>
            <tr><td>Wallet B, transfer H2</td><td>100 USDC received; no invoice or source entry</td><td>Unclassified; purpose not established</td></tr>
            <tr><td>Exchange A, trade row 44</td><td>Asset disposal documented; acquisition record absent</td><td>Missing acquisition evidence; ask accountant</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        The first two rows would only be linked after checking the network, token, recipient, quantity and actual account ownership. If the exchange reported 500 withdrawn and the chain shows 495 received, the difference is a question until a fee record or other evidence explains it. The 100 USDC receipt is real in this example, but its source and business purpose are not established. A block explorer cannot tell you whether it was a sale, payment, own-account transfer or something else.
      </p>

      <h2>What should a clean transaction export contain?</h2>
      <p>
        Keep original source files untouched. Put a source file and row reference on every normalized record so a reviewer can trace the normalized data back to the original. Useful fields include:
      </p>
      <ul>
        <li>Internal record ID, source platform, source file and export row or provider ID.</li>
        <li>Account or wallet ID, legal owner if verified, network, transaction hash and event index where available.</li>
        <li>Asset name plus contract or mint where relevant, exact quantity in source units, timestamp in UTC and separately documented fees.</li>
        <li>Candidate purpose, matched counterpart record, evidence link, review status and a note of unresolved questions.</li>
      </ul>
      <p>
        Retain multiple transfer events when a transaction contains several distinct movements. Deduplicate repeat imports of the same event, not all rows sharing a transaction hash. Reconcile opening balances plus documented inflows less documented outflows to closing balances per account and asset. Explain any residual difference rather than editing the balance to zero.
      </p>

      <h2>Can missing acquisition cost be recovered from a wallet address?</h2>
      <p>
        Sometimes blockchain history can reveal when and how many units arrived, but it may not show what you paid off-chain or which legal entity owned them. Check original exchange trade records, confirmations, agreed prices and prior reports for earlier acquisitions. Record conflicts and distinguish known amounts from estimates. Never invent a cost, fee, date or classification just to make a report look complete.
      </p>
      <p>
        US readers can consult the <a className="inline-link" href="https://www.irs.gov/filing/digital-assets">IRS digital assets record-keeping guidance</a>; use the rules for your jurisdiction and have a qualified accountant or tax professional determine classifications, basis methods, valuations and filing obligations. This article is about technical evidence preparation, not tax or accounting advice.
      </p>

      <h2>When is transaction cleanup finished?</h2>
      <p>Ask for these four outputs before approving the handoff:</p>
      <ol>
        <li>A source inventory with coverage gaps and the original evidence.</li>
        <li>A documented, reconciled transaction dataset with reproducible references.</li>
        <li>A reconciliation summary showing balances and linked movements.</li>
        <li>An exception list that names the missing evidence, the owner of the next question and the decision still needed.</li>
      </ol>
      <p>
        If your team has a complete transaction history, your existing crypto accounting software may be enough. If you are spending days correcting duplicate rows and disconnected wallet exports, I can help prepare a technical <Link href="/services" className="inline-link">transaction data cleanup</Link> engagement for your finance team or accountant. I do not file returns, give tax advice or take custody. The first useful input is a redacted sample of the problem, not private wallet access. <Link href="/start?intent=fit-call" className="inline-link">Describe the data gap</Link> and we can establish what evidence is available before committing to a scope.
      </p>
      <p>
        If the immediate problem is an unmatched payment, start with <Link href="/insights/usdc-payment-confirmed-invoice-unpaid" className="inline-link">matching a confirmed USDC payment to its invoice</Link>.
      </p>
    </>
  );
}
