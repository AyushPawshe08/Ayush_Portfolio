export const whatReallyHappensArticle = {
  slug: "what-really-happens-when-you-type-google-com",
  title: "What Really Happens When You Type google.com and Press Enter",
  description:
    "A practical journey through DNS, routing, TCP, TLS, HTTP, packets, and what really happens when you open a website.",
  date: "Nov 24, 2026",
  publishedTime: "2026-11-23T19:25:56Z",
  readingTime: "6 min read",
  tags: ["Networking", "Backend", "Web", "Software Engineering"],
  coverImage: "/blogs/networking/cover.svg",
  mediumUrl:
    "https://medium.com/@ayushpawshedev/what-really-happens-when-you-type-google-com-and-press-enter-9814bce9b7dc",
  blocks: [
    // Introduction
    {
      type: "paragraph",
      content: [
        { type: "text", value: "You type " },
        { type: "code", value: "google.com" },
        { type: "text", value: ", press Enter, and a page shows up in under a second." },
      ],
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "It feels instant, but your request just got turned into an IP address, chopped into packets, passed through a bunch of routers, wrapped in encryption, and answered by a server that might be in another country.",
        },
      ],
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "In this post, we’ll follow that request step by step. No definitions to memorize. Just run a few commands and see it yourself.",
        },
      ],
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value: "Here’s the whole journey in one picture. We’ll go through each step.",
        },
      ],
    },
    { type: "diagram", variant: "journey" },

    // Section: The Internet is not a cloud
    { type: "heading", text: "The Internet is not a cloud" },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "We draw the Internet as a cloud with laptops and servers around it. It’s a nice picture, but misleading.",
        },
      ],
    },
    {
      type: "paragraph",
      content: [{ type: "text", value: "Your request actually travels through real things:" }],
    },
    { type: "diagram", variant: "network-path" },
    {
      type: "paragraph",
      content: [
        { type: "text", value: "And a lot of intercontinental traffic doesn’t go through satellites. It goes through " },
        { type: "strong", value: "fiber-optic cables lying on the ocean floor" },
        { type: "text", value: ", carrying data as pulses of light." },
      ],
    },
    {
      type: "paragraph",
      content: [
        { type: "text", value: "Don’t take my word for it. Open the " },
        {
          type: "link",
          label: "Submarine Cable Map by TeleGeography",
          href: "https://www.submarinecablemap.com",
        },
        {
          type: "text",
          value: " and zoom out. After that, “the cloud” is hard to unsee as a physical network.",
        },
      ],
    },

    // Section: Packets and routers: how data finds its way
    { type: "heading", text: "Packets and routers: how data finds its way" },
    {
      type: "paragraph",
      content: [
        { type: "text", value: "Your data doesn’t travel as one big block. It’s split into small " },
        { type: "strong", value: "packets" },
        { type: "text", value: ", and each packet carries the destination IP address (like " },
        { type: "code", value: "142.250.195.14" },
        { type: "text", value: ")." },
      ],
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "No one decides the full path in advance. Each router looks at the destination address, checks its routing table, and forwards the packet to the next router. That repeats until the packet arrives.",
        },
      ],
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "Think of road junctions. You don’t need the whole route planned, you just need a sign at every turn.",
        },
      ],
    },
    { type: "diagram", variant: "router-hops" },
    {
      type: "paragraph",
      content: [{ type: "text", value: "See the hops yourself:" }],
    },
    {
      type: "code",
      language: "bash",
      code: "traceroute google.com     # Linux / macOS\ntracert google.com        # Windows",
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "Each line is one hop. Some routers won’t respond, so you won’t see every one, but you’ll get the idea: the Internet is a network of networks, passing your packets along.",
        },
      ],
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value: "But there’s a problem. You typed a name, not an IP address.",
        },
      ],
    },

    // Section: DNS: turning names into IP addresses
    { type: "heading", text: "DNS: turning names into IP addresses" },
    {
      type: "paragraph",
      content: [
        { type: "text", value: "Humans remember " },
        { type: "code", value: "google.com" },
        { type: "text", value: ". Routers only understand IP addresses. " },
        { type: "strong", value: "DNS" },
        { type: "text", value: " is the system that translates one into the other." },
      ],
    },
    {
      type: "code",
      language: "bash",
      code: "nslookup google.com",
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "You’ll get back one or more IPs. Yours may differ from mine, since DNS answers depend on location and load balancing.",
        },
      ],
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "The phonebook analogy only goes so far, though. There’s no single giant server holding every domain. DNS is a hierarchy:",
        },
      ],
    },
    { type: "diagram", variant: "dns-hierarchy" },
    {
      type: "paragraph",
      content: [
        { type: "text", value: "And it’s not just IPs. DNS also stores mail servers (" },
        { type: "code", value: "MX" },
        { type: "text", value: "), aliases (" },
        { type: "code", value: "CNAME" },
        { type: "text", value: "), verification text (" },
        { type: "code", value: "TXT" },
        { type: "text", value: ") and more. Try " },
        { type: "code", value: "nslookup -type=MX gmail.com" },
        { type: "text", value: "." },
      ],
    },
    {
      type: "paragraph",
      content: [
        { type: "text", value: "Would this make every page load slow? No, because answers get " },
        { type: "strong", value: "cached" },
        {
          type: "text",
          value:
            " in your browser, OS, router and resolver. Most lookups never travel the full chain.",
        },
      ],
    },

    // Section: TCP vs UDP: what if packets get lost?
    { type: "heading", text: "TCP vs UDP: what if packets get lost?" },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "The network is unreliable. Packets can be delayed, arrive out of order, or vanish. So you have two choices:",
        },
      ],
    },
    {
      type: "paragraph",
      content: [
        { type: "strong", value: "TCP" },
        {
          type: "text",
          value:
            " checks everything. The receiver acknowledges what it got, missing packets are re-sent, and data is delivered in order. It’s slower but safe. Web pages, file downloads and most APIs use it.",
        },
      ],
    },
    {
      type: "paragraph",
      content: [
        { type: "strong", value: "UDP" },
        {
          type: "text",
          value:
            " just sends and doesn’t look back. No acknowledgments, no retries. It’s fast and light. Video calls and games use it, because a dropped frame is better than freezing the whole call to wait for it.",
        },
      ],
    },
    { type: "diagram", variant: "tcp-udp" },
    {
      type: "paragraph",
      content: [
        { type: "text", value: "If you download " },
        { type: "code", value: "report.pdf" },
        { type: "text", value: ", you want TCP. You don't want " },
        { type: "code", value: "repor.pdf" },
        { type: "text", value: "." },
      ],
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "(Newer HTTP/3 runs over QUIC, which is built on UDP but adds its own reliability. Same goal, different route.)",
        },
      ],
    },

    // Section: HTTPS: how your password stays private
    { type: "heading", text: "HTTPS: how your password stays private" },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "Your packets pass through many networks you don’t control. If a password went through as plain text, anyone along the path could read it.",
        },
      ],
    },
    {
      type: "paragraph",
      content: [
        { type: "strong", value: "TLS" },
        { type: "text", value: " fixes this. HTTPS is just HTTP running inside a TLS connection:" },
      ],
    },
    { type: "callout", label: "Secure Transport", text: "HTTP + TLS = HTTPS" },
    {
      type: "paragraph",
      content: [
        { type: "text", value: "But encryption alone isn’t enough. You also need to know you’re talking to the real " },
        { type: "code", value: "example.com" },
        { type: "text", value: " and not someone pretending to be it. That's what " },
        { type: "strong", value: "certificates" },
        {
          type: "text",
          value:
            " are for. The server presents one, signed by a Certificate Authority your browser trusts, and the browser checks that it matches the domain.",
        },
      ],
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "Before any HTTP data moves, the two sides do a quick handshake to agree on keys:",
        },
      ],
    },
    { type: "diagram", variant: "tls-handshake" },
    {
      type: "paragraph",
      content: [
        { type: "text", value: "One common misunderstanding: the lock icon means " },
        { type: "em", value: "the connection is encrypted and the certificate is valid" },
        { type: "text", value: ". It does " },
        { type: "strong", value: "not" },
        { type: "text", value: " mean the website is trustworthy. Scam sites can have HTTPS too." },
      ],
    },

    // Section: HTTP: finally talking to the server
    { type: "heading", text: "HTTP: finally talking to the server" },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "Now the actual conversation happens. HTTP is simple: the client sends a request, the server sends a response.",
        },
      ],
    },
    { type: "diagram", variant: "http-sequence" },
    {
      type: "paragraph",
      content: [{ type: "text", value: "Want to see a real one? Run:" }],
    },
    {
      type: "code",
      language: "bash",
      code: "curl -v https://example.com",
    },
    {
      type: "paragraph",
      content: [
        { type: "text", value: "The " },
        { type: "code", value: "-v" },
        {
          type: "text",
          value:
            " flag shows you everything: the DNS result, the TCP connection, the TLS handshake, the request headers, and the response. Basically, this whole post in one terminal output.",
        },
      ],
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "You already know the basics (methods like GET and POST, status codes like 200 and 404). The one thing worth remembering is that the ",
        },
        { type: "strong", value: "status code family tells you who to blame" },
        { type: "text", value: ":" },
      ],
    },
    { type: "diagram", variant: "status-codes" },

    // Section: Try it yourself
    { type: "heading", text: "Try it yourself" },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "All the commands in this post run in a normal terminal. Nothing to install for most of them.",
        },
      ],
    },
    { type: "diagram", variant: "terminal-os" },
    {
      type: "paragraph",
      content: [{ type: "text", value: "Run them in this order and you’ll replay the journey:" }],
    },
    {
      type: "code",
      language: "bash",
      code: "nslookup google.com            # DNS: name to IP\ntraceroute google.com          # Routing: the hops (tracert on Windows)\ncurl -I https://example.com    # HTTP: response headers\ncurl -v https://example.com    # Everything: DNS, TCP, TLS, HTTP",
    },
    {
      type: "paragraph",
      content: [{ type: "text", value: "Prefer clicking over typing? Use the browser:" }],
    },
    { type: "diagram", variant: "devtools" },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "You’ll see the same headers, status codes and timing for each request the page makes. If ",
        },
        { type: "code", value: "traceroute" },
        {
          type: "text",
          value: " isn't found on Linux, install it with your package manager.",
        },
      ],
    },

    // Section: Why this matters when you write code
    { type: "heading", text: "Why this matters when you write code" },
    {
      type: "paragraph",
      content: [{ type: "text", value: "This line of Python hides everything we just covered:" }],
    },
    {
      type: "code",
      language: "python",
      code: 'response = requests.get("https://api.example.com/users")',
    },
    {
      type: "paragraph",
      content: [
        { type: "text", value: "The real value of knowing this is " },
        { type: "strong", value: "debugging" },
        { type: "text", value: ". When an API call fails, the error message tells you which layer broke:" },
      ],
    },
    { type: "diagram", variant: "debugging-layers" },
    {
      type: "paragraph",
      content: [
        { type: "text", value: "Before touching your code, ask: " },
        { type: "strong", value: "at which layer did this fail?" },
        { type: "text", value: " That one question can save hours." },
      ],
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "And real apps rarely go straight from client to server. A typical request looks more like this:",
        },
      ],
    },
    { type: "diagram", variant: "production-arch" },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "Every arrow is a network call, and every arrow can be slow or fail. Even a simple AI app (frontend -> FastAPI -> LLM API -> vector DB) is the same story, just with different boxes.",
        },
      ],
    },

    // Section: Wrapping up
    { type: "heading", text: "Wrapping up" },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "Next time a page loads, remember what just happened: a name became an address, packets hopped through routers and maybe under an ocean, a secure channel was set up, and HTTP carried the actual request.",
        },
      ],
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          value:
            "You don’t need to memorize every protocol. You just need to know what’s happening when your code talks to another machine. Once you do, APIs, backends and cloud setups stop feeling like magic and start feeling like plumbing you can debug.",
        },
      ],
    },
  ],
};
