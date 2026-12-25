
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Bell,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  FileCheck2,
  LayoutDashboard,
  LockKeyhole,
  Plus,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { getAgreement } from "./stellar";

type AgreementData = {
  amount: string | number | bigint;
  client: unknown;
  worker: unknown;
  funded: boolean;
  submitted: boolean;
  paid: boolean;
  evidence_hash?: unknown;
};

function shortAddress(value: unknown) {
  const address = String(value ?? "");
  if (address.length < 12) return address || "Unavailable";
  return `${address.slice(0, 4)}...${address.slice(-4)}`;
}

function App() {
  const [agreement, setAgreement] = useState<AgreementData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAgreement()
      .then((data) => {
        setAgreement(data as AgreementData);
        setError("");
      })
      .catch((err: unknown) => {
        setError(
          err instanceof Error ? err.message : "Could not load the agreement."
        );
      })
      .finally(() => setLoading(false));
  }, []);

  const amount = agreement
    ? Number(String(agreement.amount)) / 10_000_000
    : 0;

  const steps = [
    {
      label: "Agreement created",
      detail: "Terms recorded on-chain",
      done: true,
    },
    {
      label: "Escrow funded",
      detail: "Funds deposited",
      done: agreement?.funded ?? false,
    },
    {
      label: "Work submitted",
      detail: "Evidence hash recorded",
      done: agreement?.submitted ?? false,
    },
    {
      label: "Payment released",
      detail: "Worker received payment",
      done: agreement?.paid ?? false,
    },
  ];

  const completedSteps = steps.filter((step) => step.done).length;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#">
          <div className="brand-mark">
            <ShieldCheck size={23} />
          </div>
          <span>
            fairwork<span className="brand-dot">.</span>
          </span>
        </a>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="side-nav">
          <a className="nav-link active" href="#">
            <LayoutDashboard size={18} /> Dashboard
          </a>
          <a className="nav-link" href="#agreement">
            <BriefcaseBusiness size={18} /> Agreements
          </a>
          <a className="nav-link" href="#activity">
            <Clock3 size={18} /> Activity
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="network-card">
            <span className="network-indicator" />
            <div>
              <strong>Stellar Testnet</strong>
              <small>Connected network</small>
            </div>
          </div>

          <div className="profile">
            <div className="avatar">F</div>
            <div className="profile-info">
              <strong>FAIRWORK Demo</strong>
              <small>Client workspace</small>
            </div>
            <ChevronDown size={16} />
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> Dashboard
          </div>

          <div className="topbar-actions">
            <span className="testnet-pill">
              <span /> TESTNET
            </span>
            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
            </button>
            <div className="top-avatar">F</div>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow">YOUR FREELANCE WORKSPACE</div>
              <h1>
                Good work deserves <span>fair payment.</span>
              </h1>
              <p>
                Manage agreements, secure payments, and build trust with every
                project.
              </p>
            </div>

            <button
              className="primary-button"
              disabled
              title="Creating additional agreements is not enabled in this demo."
            >
              <Plus size={18} /> New agreement
            </button>
          </section>

          {loading && (
            <div className="agreement-card">
              Loading agreement from Stellar Testnet...
            </div>
          )}

          {error && (
            <div className="agreement-card">
              <h3>Unable to load agreement</h3>
              <p>{error}</p>
              <button
                className="text-button"
                onClick={() => window.location.reload()}
              >
                Try again
              </button>
            </div>
          )}

          {!loading && !error && agreement && (
            <>
              <section className="stats-grid">
                <div className="stat-card">
                  <div className="stat-top">
                    <span>Total escrowed</span>
                    <div className="stat-icon purple">
                      <LockKeyhole size={19} />
                    </div>
                  </div>
                  <div className="stat-value">
                    {agreement.funded && !agreement.paid
                      ? amount.toFixed(2)
                      : "0.00"}{" "}
                    <small>XLM</small>
                  </div>
                  <div className="stat-note">
                    {agreement.paid
                      ? "No funds currently locked"
                      : "Funds held by the contract"}
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>Payments released</span>
                    <div className="stat-icon green">
                      <CircleDollarSign size={19} />
                    </div>
                  </div>
                  <div className="stat-value">
                    {agreement.paid ? amount.toFixed(2) : "0.00"}{" "}
                    <small>XLM</small>
                  </div>
                  <div className="stat-note positive">
                    <Check size={14} />
                    {agreement.paid ? "Successfully paid" : "Awaiting release"}
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>Active agreements</span>
                    <div className="stat-icon blue">
                      <FileCheck2 size={19} />
                    </div>
                  </div>
                  <div className="stat-value">
                    {agreement.paid ? "0" : "1"}
                  </div>
                  <div className="stat-note">
                    {agreement.paid
                      ? "All demo work completed"
                      : "Agreement in progress"}
                  </div>
                </div>
              </section>

              <section className="section-heading" id="agreement">
                <div>
                  <h2>Recent agreement</h2>
                  <p>Live agreement data retrieved from Stellar.</p>
                </div>
                <span className="text-button">On-chain record</span>
              </section>

              <section className="agreement-card">
                <div className="agreement-header">
                  <div className="agreement-title">
                    <div className="agreement-icon">
                      <BriefcaseBusiness size={20} />
                    </div>
                    <div>
                      <h3>Freelance development project</h3>
                      <p>Agreement #FW-0001 · Stellar Testnet</p>
                    </div>
                  </div>

                  <span className="status-pill">
                    <Check size={14} />
                    {agreement.paid ? "Payment complete" : "In progress"}
                  </span>
                </div>

                <div className="agreement-details">
                  <div>
                    <span className="detail-label">AGREEMENT VALUE</span>
                    <strong className="amount">
                      {amount.toFixed(2)} <small>XLM</small>
                    </strong>
                  </div>

                  <div>
                    <span className="detail-label">CLIENT</span>
                    <strong>{shortAddress(agreement.client)}</strong>
                  </div>

                  <div>
                    <span className="detail-label">FREELANCER</span>
                    <strong>{shortAddress(agreement.worker)}</strong>
                  </div>

                  <div>
                    <span className="detail-label">PAYMENT STATUS</span>
                    <strong className="paid-text">
                      {agreement.paid ? (
                        <>
                          <Check size={15} /> Released
                        </>
                      ) : (
                        "Pending"
                      )}
                    </strong>
                  </div>
                </div>

                <div className="progress-section">
                  <div className="progress-heading">
                    <strong>Agreement progress</strong>
                    <span>{completedSteps} of 4 steps complete</span>
                  </div>

                  <div className="progress-track">
                    <div
                      style={{
                        width: `${(completedSteps / 4) * 100}%`,
                      }}
                    />
                  </div>

                  <div className="steps-list">
                    {steps.map((step) => (
                      <div className="step" key={step.label}>
                        <div
                          className="step-check"
                          style={
                            step.done
                              ? {}
                              : {
                                  background: "#f0f1f5",
                                  color: "#a0a2af",
                                }
                          }
                        >
                          {step.done ? <Check size={14} /> : "•"}
                        </div>
                        <div>
                          <strong>{step.label}</strong>
                          <small>{step.detail}</small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="agreement-footer">
                  <span>
                    <ShieldCheck size={16} /> Secured by Stellar Soroban
                  </span>
                  <a
                    href="https://stellar.expert/explorer/testnet/tx/adb2aebbf3e77ebfd91771fb21287ac9a5757cd52fa518b4935cc6a01eee5808"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View payment transaction <ArrowUpRight size={15} />
                  </a>
                </div>
              </section>
            </>
          )}

          <section className="bottom-grid" id="activity">
            <div className="info-card">
              <div className="info-icon">
                <Wallet size={20} />
              </div>
              <div>
                <h3>Your funds, your control.</h3>
                <p>
                  Payments are held by a Soroban smart contract and released
                  according to the agreement workflow.
                </p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon green">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h3>Transparent by design.</h3>
                <p>
                  Every important escrow action is recorded on the Stellar
                  blockchain and can be independently verified.
                </p>
              </div>
            </div>
          </section>

          <footer className="page-footer">
            <span>© 2026 FAIRWORK</span>
            <span>
              Built on Stellar <span className="footer-star">✦</span>
            </span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
