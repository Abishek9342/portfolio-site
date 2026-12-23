import { useEffect, useState } from 'react';
import { useSteps } from './useSteps';

// Rebuilt from the real screens' structure with invented data. Never put company data, vendor names or screenshots here.

const AREAS: Record<string, [string, string][]> = {
  Payables: [['Vendor ledger check', 'Weekly'], ['Goods received, bill pending', 'Daily'], ['Tax deducted at source', 'Monthly']],
  Receivables: [['Card settlements', 'Daily'], ['Toll and fuel accounts', 'Weekly'], ['Tax credit from customers', 'Quarterly']],
  GST: [['Input tax credit match', 'Monthly'], ['Reverse charge', 'Monthly'], ['Sales return check', 'Monthly']],
  Treasury: [['Bank statement check', 'Daily'], ['Payment gateways', 'Daily'], ['Gift cards', 'Weekly']],
  'Inter-company': [['Ledger to ledger match', 'Monthly'], ['Manual match, audited', 'On demand']],
};
const RUN = ['Reading files', 'Checking totals', 'Matching', 'Report ready'];

export function PlatformView() {
  const [area, setArea] = useState('Payables');
  const [done, setDone] = useState<Record<string, number>>({});
  const active = Object.keys(done).find((k) => done[k] < RUN.length - 1);

  useEffect(() => {
    if (!active) return;
    const t = window.setTimeout(() => setDone((d) => ({ ...d, [active]: d[active] + 1 })), 650);
    return () => clearTimeout(t);
  }, [active, done]);

  return (
    <div className="win win-side">
      <nav aria-label="Finance areas">
        {Object.keys(AREAS).map((a) => (
          <button type="button" key={a} aria-pressed={a === area} onClick={() => setArea(a)}>
            {a}
          </button>
        ))}
      </nav>
      <div className="win-body">
        <p className="win-title">{area}</p>
        <ul className="tasks">
          {AREAS[area].map(([name, often]) => {
            const at = done[name];
            const finished = at === RUN.length - 1;
            return (
              <li key={name}>
                <div>
                  <b>{name}</b>
                  <small>{at === undefined ? often : RUN[at]}</small>
                </div>
                <button type="button" className={finished ? 'mini is-done' : 'mini'} disabled={at !== undefined || !!active} onClick={() => setDone((d) => ({ ...d, [name]: 0 }))}>
                  {finished ? 'Done' : at !== undefined ? 'Running' : 'Run'}
                </button>
                {at !== undefined && <i className="task-bar" style={{ width: `${((at + 1) / RUN.length) * 100}%` }} />}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

type Bill = { who: string; ours: [string, number]; portal?: [string, number] };
const BILLS: Bill[] = [
  { who: 'Supplier A', ours: ['4471', 9450], portal: ['4471', 9450] },
  { who: 'Supplier B', ours: ['INV/0231', 18000], portal: ['INV-231', 18000] },
  { who: 'Supplier C', ours: ['BL-1020', 12615.4], portal: ['BL-1020', 12615] },
  { who: 'Supplier D', ours: ['8807', 27900] },
];
const plain = (no: string) => no.replace(/[^A-Z0-9]/gi, '').replace(/([A-Z])0+/gi, '$1');
const money = (n: number) => `₹${n.toLocaleString('en-IN', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

function verdict({ ours, portal }: Bill): [string, boolean] {
  if (!portal) return ['Not filed by supplier, notice drafted', false];
  if (ours[0] === portal[0] && ours[1] === portal[1]) return ['Exact match', true];
  if (plain(ours[0]) !== plain(portal[0])) return ['Different bill', false];
  const gap = Math.abs(ours[1] - portal[1]);
  if (gap === 0) return ['Same bill, number typed differently', true];
  return gap <= 1 ? [`Rounding, ${Math.round(gap * 100)} paise`, true] : ['Amount differs', false];
}

export function ReconView() {
  const { ref, step, replay } = useSteps<HTMLDivElement>(BILLS.length + 1, 380);
  const safe = BILLS.filter((b) => verdict(b)[1]).reduce((t, b) => t + (b.portal?.[1] ?? 0), 0);
  return (
    <div className="win" ref={ref}>
      <div className="recon">
        <div className="recon-head">
          <span>Our books</span>
          <span>Tax portal</span>
        </div>
        {BILLS.map((b, i) => {
          const [text, ok] = verdict(b);
          return (
            <div key={b.who} className={`recon-row${step > i ? (ok ? ' is-ok' : ' is-bad') : ''}`}>
              <div>
                <b>{b.ours[0]}</b>
                <span>{money(b.ours[1])}</span>
              </div>
              <div>
                {b.portal ? (
                  <>
                    <b>{b.portal[0]}</b>
                    <span>{money(b.portal[1])}</span>
                  </>
                ) : (
                  <span>Nothing found</span>
                )}
              </div>
              <p>
                {b.who}: {step > i ? text : 'waiting'}
              </p>
            </div>
          );
        })}
      </div>
      <footer className={step > BILLS.length ? 'win-foot is-on' : 'win-foot'}>
        <span>
          Tax credit safe to claim on <b>{money(safe)}</b>
        </span>
        <button type="button" className="mini" onClick={replay}>
          Run again
        </button>
      </footer>
    </div>
  );
}

export function AssistantView() {
  const { ref, step } = useSteps<HTMLDivElement>(3, 480);
  const [sent, setSent] = useState<'no' | 'test' | 'armed' | 'yes'>('no');
  return (
    <div className="win chat" ref={ref}>
      <p className="bubble me">Which tax mismatch should I look at first?</p>
      <p className={step > 0 ? 'call is-on' : 'call'}>
        <code>get_latest_run(area="gst")</code> read 4 bills
      </p>
      <p className={step > 1 ? 'bubble is-on' : 'bubble is-off'}>
        Supplier D. The bill for <b>₹27,900</b> is in our books, but the supplier has not filed it. The other three match.
      </p>
      <div className={step > 2 ? 'card-ask is-on' : 'card-ask'}>
        <b>Email Supplier D about bill 8807</b>
        <small>
          {sent === 'yes' ? 'Sent. Logged with your name.' : sent === 'test' ? 'Test copy sent to you. The supplier has not been contacted.' : 'Nothing is sent until you press a button.'}
        </small>
        {sent !== 'yes' && (
          <div>
            <button type="button" className="mini" onClick={() => setSent('test')} disabled={sent === 'test'}>
              Send a test to me
            </button>
            <button type="button" className="mini solid" onClick={() => setSent(sent === 'armed' ? 'yes' : 'armed')}>
              {sent === 'armed' ? 'Press again to send' : 'Send to supplier'}
            </button>
          </div>
        )}
      </div>
      <p className="win-note">Code works out every figure. The model only explains it.</p>
    </div>
  );
}

const AGENT_STEPS = ["Pulled yesterday's pending receipts from the ERP", 'Cleaned the file in a Python sandbox with no internet', 'Built pending-receipts.xlsx, 3 sheets'];

export function AgentView() {
  const { ref, step, replay } = useSteps<HTMLDivElement>(AGENT_STEPS.length + 1, 420);
  const [answer, setAnswer] = useState<'yes' | 'no' | null>(null);
  return (
    <div className="win chat" ref={ref}>
      <p className="bubble me">Email me yesterday's pending receipts as an Excel file, every morning at 9.</p>
      <ol className="ticks">
        {AGENT_STEPS.map((s, i) => (
          <li key={s} className={step > i ? 'is-on' : undefined}>
            {s}
          </li>
        ))}
      </ol>
      <div className={step > AGENT_STEPS.length ? 'card-ask is-on' : 'card-ask'}>
        <b>{answer === 'yes' ? 'Sent, and set for 9:00 every day' : answer === 'no' ? 'Stopped. Nothing was sent.' : 'Allow this email?'}</b>
        <small>To: you. Attached: pending-receipts.xlsx. Repeats daily at 9:00.</small>
        <div>
          {answer ? (
            <button
              type="button"
              className="mini"
              onClick={() => {
                setAnswer(null);
                replay();
              }}
            >
              Run again
            </button>
          ) : (
            <>
              <button type="button" className="mini solid" onClick={() => setAnswer('yes')}>
                Approve
              </button>
              <button type="button" className="mini" onClick={() => setAnswer('no')}>
                Decline
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
