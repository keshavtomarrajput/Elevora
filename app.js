const h = React.createElement;

const services = [
  {
    icon: "01",
    title: "Launch planning",
    text: "Turn rough ideas into a prioritized roadmap with milestones, owners, and decision points."
  },
  {
    icon: "02",
    title: "Product design",
    text: "Shape clean interfaces, reusable components, and clear user journeys for everyday workflows."
  },
  {
    icon: "03",
    title: "Web development",
    text: "Build responsive React experiences with Bootstrap utilities, Tailwind styling, and polished interactions."
  }
];

const workItems = [
  {
    title: "Studio Operations Hub",
    tag: "Dashboard",
    type: "Product",
    img: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "Local Makers Marketplace",
    tag: "Commerce",
    type: "Brand",
    img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "Wellness Booking System",
    tag: "Booking",
    type: "Product",
    img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80"
  }
];

function App() {
  const [filter, setFilter] = React.useState("All");
  const [sent, setSent] = React.useState(false);
  const visibleWork = filter === "All" ? workItems : workItems.filter((item) => item.type === filter);

  function submitForm(event) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
    window.setTimeout(() => setSent(false), 4000);
  }

  return h("main", { className: "app-shell" },
    h(Nav),
    h(Hero),
    h(Metrics),
    h(Services),
    h(Work, { filter, setFilter, items: visibleWork }),
    h(Process),
    h(Contact, { sent, submitForm }),
    h(Footer)
  );
}

function Nav() {
  return h("nav", { className: "navbar navbar-expand-lg fixed-top nav-glass" },
    h("div", { className: "container py-2" },
      h("a", { className: "navbar-brand d-flex align-items-center gap-2 fw-bold", href: "#home" },
        h("span", { className: "brand-mark" }, "N"),
        h("span", null, "Elevora")
      ),
      h("button", {
        className: "navbar-toggler",
        type: "button",
        "data-bs-toggle": "collapse",
        "data-bs-target": "#mainNav",
        "aria-controls": "mainNav",
        "aria-expanded": "false",
        "aria-label": "Toggle navigation"
      }, h("span", { className: "navbar-toggler-icon" })),
      h("div", { className: "collapse navbar-collapse", id: "mainNav" },
        h("div", { className: "navbar-nav ms-auto align-items-lg-center gap-lg-2" },
          h("a", { className: "nav-link fw-semibold", href: "#services" }, "Services"),
          h("a", { className: "nav-link fw-semibold", href: "#work" }, "Work"),
          h("a", { className: "nav-link fw-semibold", href: "#process" }, "Process"),
          h("a", { className: "btn btn-dark rounded-2 fw-bold ms-lg-2 px-3", href: "#contact" }, "Start Project")
        )
      )
    )
  );
}

function Hero() {
  return h("section", { className: "hero", id: "home" },
    h("div", { className: "container hero-content" },
      h("p", { className: "eyebrow mb-3" }, "React + Bootstrap + Tailwind"),
      h("h1", { className: "hero-title mb-4" }, "Elevora"),
      h("p", { className: "hero-copy mb-4" },
        "A responsive studio website for teams that want a sharp web presence, clear service pages, and an easy way for clients to start a project."
      ),
      h("div", { className: "d-flex flex-column flex-sm-row gap-3" },
        h("a", { className: "btn-main text-decoration-none text-center", href: "#contact" }, "Book a build"),
        h("a", { className: "btn-ghost text-decoration-none text-center", href: "#work" }, "View projects")
      )
    )
  );
}

function Metrics() {
  const metrics = [
    ["24", "responsive sections shipped"],
    ["98%", "client handoff satisfaction"],
    ["3x", "faster prototype cycles"]
  ];

  return h("section", { className: "metric-strip" },
    h("div", { className: "container" },
      h("div", { className: "row g-3" },
        metrics.map(([value, label]) =>
          h("div", { className: "col-md-4", key: label },
            h("div", { className: "metric-item p-4 rounded-2" },
              h("div", { className: "metric-value" }, value),
              h("div", { className: "text-secondary fw-semibold" }, label)
            )
          )
        )
      )
    )
  );
}

function Services() {
  return h("section", { className: "section-band", id: "services" },
    h("div", { className: "container" },
      h("div", { className: "row align-items-end mb-4 g-4" },
        h("div", { className: "col-lg-7" },
          h("h2", { className: "section-title" }, "Everything needed to move from idea to polished website.")
        ),
        h("div", { className: "col-lg-5" },
          h("p", { className: "section-copy mb-0" },
            "The layout uses Bootstrap's grid, Tailwind utility classes, custom CSS, and React components for a clean, maintainable front end."
          )
        )
      ),
      h("div", { className: "row g-3" },
        services.map((service) =>
          h("div", { className: "col-md-4", key: service.title },
            h("article", { className: "service-card h-100" },
              h("div", { className: "service-icon mb-4" }, service.icon),
              h("h3", { className: "h5 fw-bold" }, service.title),
              h("p", { className: "text-secondary mb-0" }, service.text)
            )
          )
        )
      )
    )
  );
}

function Work({ filter, setFilter, items }) {
  const filters = ["All", "Product", "Brand"];

  return h("section", { className: "section-band bg-white", id: "work" },
    h("div", { className: "container" },
      h("div", { className: "d-flex flex-column flex-lg-row justify-content-between gap-3 mb-4" },
        h("div", null,
          h("h2", { className: "section-title mb-3" }, "Selected work"),
          h("p", { className: "section-copy mb-0" },
            "Filter the project cards to see how React state changes the page without reloading."
          )
        ),
        h("div", { className: "d-flex align-items-start gap-2 flex-wrap" },
          filters.map((item) =>
            h("button", {
              className: `filter-btn ${filter === item ? "active" : ""}`,
              type: "button",
              onClick: () => setFilter(item),
              key: item
            }, item)
          )
        )
      ),
      h("div", { className: "row g-3" },
        items.map((item) =>
          h("div", { className: "col-lg-4 col-md-6", key: item.title },
            h("article", { className: "work-card h-100" },
              h("img", { src: item.img, alt: item.title }),
              h("div", { className: "p-4" },
                h("span", { className: "badge text-bg-light border mb-3" }, item.tag),
                h("h3", { className: "h5 fw-bold mb-2" }, item.title),
                h("p", { className: "text-secondary mb-0" },
                  "Built around fast navigation, clear calls to action, and reusable page sections."
                )
              )
            )
          )
        )
      )
    )
  );
}

function Process() {
  const steps = [
    ["Discover", "Define the audience, goals, content needs, and technical direction."],
    ["Design", "Create the page structure, visual system, responsive states, and interactions."],
    ["Build", "Implement the website with React components, Bootstrap behavior, Tailwind utilities, and CSS polish."],
    ["Launch", "Test the experience, tune details, and hand off a clean project folder."]
  ];

  return h("section", { className: "section-band", id: "process" },
    h("div", { className: "container" },
      h("div", { className: "row g-5 align-items-start" },
        h("div", { className: "col-lg-5" },
          h("h2", { className: "section-title mb-3" }, "A simple build process"),
          h("p", { className: "section-copy" },
            "Each step keeps the site practical: quick to understand, easy to edit, and ready to grow."
          )
        ),
        h("div", { className: "col-lg-7" },
          h("div", { className: "timeline" },
            steps.map(([title, text]) =>
              h("div", { className: "timeline-step", key: title },
                h("h3", { className: "h5 fw-bold" }, title),
                h("p", { className: "text-secondary mb-0" }, text)
              )
            )
          )
        )
      )
    )
  );
}

function Contact({ sent, submitForm }) {
  return h("section", { className: "section-band bg-white", id: "contact" },
    h("div", { className: "container" },
      h("div", { className: "row g-4 align-items-start" },
        h("div", { className: "col-lg-5" },
          h("h2", { className: "section-title mb-3" }, "Start your next website."),
          h("p", { className: "section-copy" },
            "Send a few details and the form will respond instantly with a React-powered confirmation."
          )
        ),
        h("div", { className: "col-lg-7" },
          h("div", { className: "contact-panel" },
            sent && h("div", { className: "toast-note p-3 rounded-2 mb-3 fw-semibold" },
              "Message received. Your project brief is ready for review."
            ),
            h("form", { onSubmit: submitForm },
              h("div", { className: "row g-3" },
                h(FormField, { id: "name", label: "Name", placeholder: "Your name", required: true }),
                h(FormField, { id: "email", label: "Email", type: "email", placeholder: "you@example.com", required: true }),
                h(SelectField, { id: "budget", label: "Budget", options: ["Starter", "Business", "Custom"] }),
                h(SelectField, { id: "timeline", label: "Timeline", options: ["2-4 weeks", "1-2 months", "Flexible"] }),
                h("div", { className: "col-12" },
                  h("label", { className: "form-label fw-semibold", htmlFor: "message" }, "Project details"),
                  h("textarea", {
                    className: "form-control",
                    id: "message",
                    rows: "4",
                    placeholder: "Tell us what you want to build",
                    required: true
                  })
                ),
                h("div", { className: "col-12" },
                  h("button", { className: "btn-main w-100", type: "submit" }, "Send brief")
                )
              )
            )
          )
        )
      )
    )
  );
}

function FormField({ id, label, type = "text", placeholder, required }) {
  return h("div", { className: "col-md-6" },
    h("label", { className: "form-label fw-semibold", htmlFor: id }, label),
    h("input", { className: "form-control", id, type, placeholder, required })
  );
}

function SelectField({ id, label, options }) {
  return h("div", { className: "col-md-6" },
    h("label", { className: "form-label fw-semibold", htmlFor: id }, label),
    h("select", { className: "form-select", id, defaultValue: options[0] },
      options.map((option) => h("option", { key: option }, option))
    )
  );
}

function Footer() {
  return h("footer", { className: "site-footer py-4" },
    h("div", { className: "container d-flex flex-column flex-md-row justify-content-between gap-2" },
      h("span", null, "Elevora"),
      h("span", null, "Built with HTML, CSS, JavaScript, React, Bootstrap, and Tailwind.")
    )
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));
