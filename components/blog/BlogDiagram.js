import { ArrowDown, ArrowRight, Lock } from "lucide-react";

function DiagramContainer({ title, children }) {
  return (
    <figure className="my-7 rounded-xl border border-slate-200 dark:border-neutral-800 bg-slate-50/70 dark:bg-neutral-900/70 p-4 sm:p-6">
      {title && (
        <figcaption className="mb-4 text-center font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          {title}
        </figcaption>
      )}
      {children}
    </figure>
  );
}

function JourneyDiagram() {
  const steps = [
    { label: "You type google.com", note: null },
    { label: "DNS lookup", note: '"What\'s the IP of google.com?"' },
    { label: "Routing", note: "Packets hop across routers" },
    { label: "TCP connection", note: "Reliable delivery" },
    { label: "TLS handshake", note: "Encryption" },
    { label: "HTTP request", note: '"GET /"' },
    { label: "Server responds", note: "HTML comes back" },
  ];

  return (
    <DiagramContainer title="The Request Journey">
      <div className="mx-auto flex max-w-md flex-col items-center">
        {steps.map((step, i) => (
          <div key={step.label} className="flex w-full flex-col items-center">
            <div className="grid w-full grid-cols-1 sm:grid-cols-2 items-center gap-1.5 sm:gap-4 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-4 py-2.5">
              <span className="font-mono text-[13px] font-semibold text-slate-900 dark:text-slate-100 text-center sm:text-left">
                {step.label}
              </span>
              {step.note ? (
                <span className="text-[12.5px] text-slate-500 dark:text-slate-400 text-center sm:text-right">
                  {step.note}
                </span>
              ) : (
                <span className="hidden sm:block" />
              )}
            </div>
            {i < steps.length - 1 && (
              <ArrowDown
                size={15}
                className="my-1.5 text-emerald-600 dark:text-emerald-400"
              />
            )}
          </div>
        ))}
      </div>
    </DiagramContainer>
  );
}

function NetworkPathDiagram() {
  const nodes = [
    "Laptop",
    "Wi-Fi router",
    "ISP",
    "many routers",
    "fiber cables",
    "data center",
    "server",
  ];

  return (
    <DiagramContainer title="Physical Network Path">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {nodes.map((node, i) => (
          <div key={node} className="flex items-center gap-2">
            <span className="rounded-md border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3 py-1.5 font-mono text-[12.5px] font-medium text-slate-800 dark:text-slate-200">
              {node}
            </span>
            {i < nodes.length - 1 && (
              <ArrowRight
                size={14}
                className="shrink-0 text-emerald-600 dark:text-emerald-400"
              />
            )}
          </div>
        ))}
      </div>
    </DiagramContainer>
  );
}

function RouterHopsDiagram() {
  const nodes = [
    { label: "Your PC", hop: null },
    { label: "Router", hop: "hop 1" },
    { label: "Router", hop: "hop 2" },
    { label: "Router", hop: "hop 3" },
    { label: "Router", hop: "hop 4" },
    { label: "Server", hop: null },
  ];

  return (
    <DiagramContainer title="Packet Hopping Across Routers">
      <div className="overflow-x-auto pb-1">
        <div className="mx-auto flex min-w-max items-start justify-center gap-2">
          {nodes.map((node, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="flex flex-col items-center">
                <span
                  className={`rounded-md border px-3 py-1.5 font-mono text-[12.5px] font-medium ${
                    node.hop
                      ? "border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-slate-800 dark:text-slate-200"
                      : "border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 font-semibold"
                  }`}
                >
                  {node.label}
                </span>
                {node.hop && (
                  <span className="mt-1.5 font-mono text-[11px] text-slate-400 dark:text-slate-500">
                    {node.hop}
                  </span>
                )}
              </div>
              {i < nodes.length - 1 && (
                <ArrowRight
                  size={14}
                  className="-mt-4 shrink-0 text-slate-400 dark:text-slate-500"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </DiagramContainer>
  );
}

function DnsHierarchyDiagram() {
  const levels = [
    { name: "Resolver", desc: "(asks on your behalf)" },
    { name: "Root servers", desc: '"Who handles .com?"' },
    { name: ".com servers", desc: '"Who handles google.com?"' },
    { name: "google.com's own server", desc: '"Here\'s the IP"' },
  ];

  return (
    <DiagramContainer title="DNS Resolution Hierarchy">
      <div className="mx-auto flex max-w-md flex-col items-center">
        {levels.map((level, i) => (
          <div key={level.name} className="flex w-full flex-col items-center">
            <div className="flex w-full flex-col sm:flex-row sm:items-center sm:justify-between gap-1 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-4 py-2.5">
              <span className="font-mono text-[13px] font-semibold text-slate-900 dark:text-slate-100">
                {level.name}
              </span>
              <span className="text-[12.5px] text-slate-500 dark:text-slate-400">
                {level.desc}
              </span>
            </div>
            {i < levels.length - 1 && (
              <div className="h-4 w-px bg-slate-300 dark:bg-neutral-700" />
            )}
          </div>
        ))}
      </div>
    </DiagramContainer>
  );
}

function TcpUdpDiagram() {
  return (
    <DiagramContainer title="TCP vs UDP Delivery">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="font-mono text-[12px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              TCP
            </span>
            <span className="text-[11px] text-slate-400">Reliable, ordered</span>
          </div>
          <div className="space-y-1.5 font-mono text-[12px] text-slate-700 dark:text-slate-300">
            <div>Send 1 → ACK</div>
            <div>Send 2 → ACK</div>
            <div>
              Send 3 → <span className="text-orange-600 dark:text-orange-400">(lost)</span> → resend 3 → ACK
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="font-mono text-[12px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              UDP
            </span>
            <span className="text-[11px] text-slate-400">Fast, fire-and-forget</span>
          </div>
          <div className="font-mono text-[12px] text-slate-700 dark:text-slate-300">
            Send 1, Send 2, Send 3, Send 4 ...
          </div>
        </div>
      </div>
    </DiagramContainer>
  );
}

function SequenceRow({ direction, label, sublabel, encrypted }) {
  const isRight = direction === "right";
  const isBoth = direction === "both";

  return (
    <div className="flex flex-col items-center py-2">
      <div className="mb-1 text-center font-mono text-[12px] font-medium text-slate-800 dark:text-slate-200">
        {encrypted && (
          <Lock
            size={12}
            className="mr-1.5 inline -mt-0.5 text-emerald-600 dark:text-emerald-400"
          />
        )}
        {label}
      </div>
      {sublabel && (
        <div className="mb-1 text-center font-mono text-[11px] text-slate-500 dark:text-slate-400">
          {sublabel}
        </div>
      )}
      <div className="relative flex w-full items-center">
        {isBoth ? (
          <div className="h-[3px] w-full rounded-full bg-emerald-500/70 dark:bg-emerald-400/70" />
        ) : (
          <div className="flex w-full items-center">
            {!isRight && (
              <span className="font-mono text-[12px] leading-none text-slate-500 dark:text-slate-400">
                ◀
              </span>
            )}
            <div className="h-px flex-1 bg-slate-300 dark:bg-neutral-700" />
            {isRight && (
              <span className="font-mono text-[12px] leading-none text-slate-500 dark:text-slate-400">
                ▶
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function TlsHandshakeDiagram() {
  return (
    <DiagramContainer title="TLS Handshake">
      <div className="mx-auto max-w-md">
        <div className="flex items-center justify-between font-mono text-[12.5px] font-bold text-slate-900 dark:text-white">
          <span className="rounded-md border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3 py-1">
            Browser
          </span>
          <span className="rounded-md border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3 py-1">
            Server
          </span>
        </div>

        <div className="mt-3 space-y-1 border-x border-dashed border-slate-300 dark:border-neutral-700 px-3 sm:px-5 py-2">
          <SequenceRow direction="right" label="ClientHello" />
          <SequenceRow direction="left" label="ServerHello + Certificate" />
          <SequenceRow direction="right" label="Key exchange" />
          <SequenceRow
            direction="both"
            label="Encrypted HTTP traffic"
            encrypted
          />
        </div>
      </div>
    </DiagramContainer>
  );
}

function HttpSequenceDiagram() {
  return (
    <DiagramContainer title="HTTP Request & Response">
      <div className="mx-auto max-w-md">
        <div className="flex items-center justify-between font-mono text-[12.5px] font-bold text-slate-900 dark:text-white">
          <span className="rounded-md border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3 py-1">
            Client
          </span>
          <span className="rounded-md border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3 py-1">
            Server
          </span>
        </div>

        <div className="mt-3 space-y-2 border-x border-dashed border-slate-300 dark:border-neutral-700 px-3 sm:px-5 py-2">
          <SequenceRow
            direction="right"
            label="GET / HTTP/1.1"
            sublabel="Host: example.com"
          />
          <SequenceRow
            direction="left"
            label="HTTP/1.1 200 OK"
            sublabel="Content-Type: text/html · <html>...</html>"
          />
        </div>
      </div>
    </DiagramContainer>
  );
}

function KeyValueTableDiagram({ title, rows, codeLeft = true }) {
  return (
    <DiagramContainer title={title}>
      <div className="divide-y divide-slate-200/80 dark:divide-neutral-800 rounded-lg border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950">
        {rows.map((row) => (
          <div
            key={row.left}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 px-4 py-2.5 text-[13px]"
          >
            <span
              className={`${
                codeLeft ? "font-mono font-semibold" : "font-medium"
              } text-slate-900 dark:text-slate-100`}
            >
              {row.left}
            </span>
            <span className="text-slate-500 dark:text-slate-400 sm:text-right">
              {row.right}
            </span>
          </div>
        ))}
      </div>
    </DiagramContainer>
  );
}

function DevtoolsDiagram() {
  const steps = ["F12", "Network tab", "reload the page", "click any request"];
  return (
    <DiagramContainer title="Browser DevTools">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {steps.map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            <span className="rounded-md border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3 py-1.5 font-mono text-[12.5px] font-medium text-slate-800 dark:text-slate-200">
              {step}
            </span>
            {i < steps.length - 1 && (
              <ArrowRight
                size={14}
                className="shrink-0 text-emerald-600 dark:text-emerald-400"
              />
            )}
          </div>
        ))}
      </div>
    </DiagramContainer>
  );
}

function ProductionArchDiagram() {
  return (
    <DiagramContainer title="Typical Production Request Flow">
      <div className="flex flex-col items-center gap-3">
        {/* Top horizontal chain */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {["Client", "DNS", "CDN / Load balancer"].map((node, i, arr) => (
            <div key={node} className="flex items-center gap-2">
              <span className="rounded-md border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3 py-1.5 font-mono text-[12.5px] font-medium text-slate-800 dark:text-slate-200">
                {node}
              </span>
              {i < arr.length - 1 && (
                <ArrowRight
                  size={14}
                  className="text-emerald-600 dark:text-emerald-400"
                />
              )}
            </div>
          ))}
        </div>

        <ArrowDown size={15} className="text-slate-400 dark:text-slate-500" />

        <span className="rounded-md border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3.5 py-1.5 font-mono text-[12.5px] font-medium text-slate-800 dark:text-slate-200">
          Reverse proxy
        </span>

        <ArrowDown size={15} className="text-slate-400 dark:text-slate-500" />

        {/* Backend -> Database & Cache */}
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center">
          <span className="rounded-md border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 px-3.5 py-1.5 font-mono text-[12.5px] font-semibold text-emerald-800 dark:text-emerald-300">
            Backend
          </span>

          <ArrowRight
            size={14}
            className="hidden sm:block text-slate-400 dark:text-slate-500"
          />
          <ArrowDown
            size={14}
            className="sm:hidden text-slate-400 dark:text-slate-500"
          />

          <div className="flex gap-2">
            <span className="rounded-md border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3 py-1.5 font-mono text-[12.5px] font-medium text-slate-800 dark:text-slate-200">
              Database
            </span>
            <span className="rounded-md border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3 py-1.5 font-mono text-[12.5px] font-medium text-slate-800 dark:text-slate-200">
              Cache
            </span>
          </div>
        </div>
      </div>
    </DiagramContainer>
  );
}

export default function BlogDiagram({ type }) {
  switch (type) {
    case "journey":
      return <JourneyDiagram />;
    case "network-path":
      return <NetworkPathDiagram />;
    case "router-hops":
      return <RouterHopsDiagram />;
    case "dns-hierarchy":
      return <DnsHierarchyDiagram />;
    case "tcp-udp":
      return <TcpUdpDiagram />;
    case "tls-handshake":
      return <TlsHandshakeDiagram />;
    case "http-sequence":
      return <HttpSequenceDiagram />;
    case "status-codes":
      return (
        <KeyValueTableDiagram
          title="HTTP Status Code Families"
          rows={[
            { left: "2xx", right: "it worked" },
            { left: "4xx", right: "the request was wrong (client side)" },
            { left: "5xx", right: "the server failed (server side)" },
          ]}
        />
      );
    case "terminal-os":
      return (
        <KeyValueTableDiagram
          title="Where to Run Commands"
          codeLeft={false}
          rows={[
            { left: "Windows", right: "Command Prompt or PowerShell" },
            { left: "macOS", right: "Terminal" },
            { left: "Linux", right: "Terminal" },
            { left: "Any OS", right: "Terminal inside VS Code" },
          ]}
        />
      );
    case "devtools":
      return <DevtoolsDiagram />;
    case "debugging-layers":
      return (
        <KeyValueTableDiagram
          title="Debugging by Layer"
          rows={[
            { left: "DNS resolution failed", right: "DNS problem" },
            { left: "Connection timed out", right: "Network or firewall" },
            { left: "Connection refused", right: "Nothing on that port" },
            { left: "Certificate error", right: "TLS problem" },
            { left: "404 Not Found", right: "Wrong route (HTTP)" },
            { left: "500 Server Error", right: "App code crashed" },
          ]}
        />
      );
    case "production-arch":
      return <ProductionArchDiagram />;
    default:
      return null;
  }
}
