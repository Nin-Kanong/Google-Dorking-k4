// Google Dorking K4 - Main Application
class GoogleDorkingTool {
  constructor() {
    this.dorks = {};
    this.categories = [];
    this.searchHistory = [];
    this.favorites = [];
    this.settings = {
      theme: "dark",
      fontSize: "medium",
      proxy: null,
      rateLimit: 1,
      notifications: true,
      autoSave: true,
    };
    this.isEnabled = false;

    // Enhanced Operator options database based on your dorks.json
    this.operatorOptions = {
      "site:": [
        { value: "example.com", label: "Specific domain (example.com)" },
        { value: "*.edu", label: "All .edu (education)" },
        { value: "*.gov", label: "All .gov (government)" },
        { value: "*.mil", label: "All .mil (military)" },
        { value: "*.org", label: "All .org (organizations)" },
        { value: "*.com", label: "All .com domains" },
        { value: "*.net", label: "All .net domains" },
        { value: "*.io", label: "Tech startups (.io)" },
        { value: "*.cloud", label: "Cloud-based services" },
        { value: "*.in", label: "India (.in)" },
        { value: "*.uk", label: "United Kingdom (.uk)" },
        { value: "*.de", label: "Germany (.de)" },
        { value: "*.fr", label: "France (.fr)" },
        { value: "*.jp", label: "Japan (.jp)" },
        { value: "*.kh", label: "Cambodia (.kh)" },
        { value: "dev.", label: "Development subdomains" },
        { value: "test.", label: "Test environments" },
        { value: "staging.", label: "Staging environments" },
        { value: "beta.", label: "Beta environments" },
        { value: "country specific", label: "Country TLD (like .in, .uk, .de)" },
        // Platform-specific site options
        { value: "*.wordpress.com", label: "WordPress.com sites" },
        { value: "*.blogspot.com", label: "Blogger/Blogspot sites" },
        { value: "*.ghost.io", label: "Ghost publishing platform" },
        { value: "*.medium.com", label: "Medium publications" },
        { value: "*.tumblr.com", label: "Tumblr blogs" },
        { value: "*.shopify.com", label: "Shopify stores" },
        { value: "*.squarespace.com", label: "Squarespace websites" },
        { value: "*.wixsite.com", label: "Wix websites" },
        { value: "*.weebly.com", label: "Weebly websites" },
        { value: "*.webflow.io", label: "Webflow websites" },
        { value: "*.bubbleapps.io", label: "Bubble.io apps" },
        { value: "*.github.io", label: "GitHub Pages (Jekyll, Hugo, etc.)" },
        { value: "*.netlify.app", label: "Netlify sites (SSG deployments)" },
        { value: "*.vercel.app", label: "Vercel deployments (Next.js, etc.)" },
        { value: "*.firebaseapp.com", label: "Firebase apps" },
        { value: "*.herokuapp.com", label: "Heroku deployments" },
        { value: "*.aws.amazon.com", label: "AWS deployments" },
        { value: "*.azurewebsites.net", label: "Azure App Service" },
        { value: "*.cloudflare.com", label: "Cloudflare Workers/Pages" },
      ],

      "intitle:": [
        { value: '"login"', label: "Login (exact phrase)" },
        { value: "login", label: "Login keyword" },
        { value: "signin", label: "Signin page" },
        { value: "admin", label: "Admin panel" },
        { value: '"admin panel"', label: "Admin panel (exact)" },
        { value: "dashboard", label: "Dashboard interface" },
        { value: "control panel", label: "Control panel" },
        { value: '"index of"', label: "Directory listing" },
        { value: '"index of /"', label: "Open directory root" },
        { value: '"parent directory"', label: "Parent directory listing" },
        { value: "phpMyAdmin", label: "phpMyAdmin DB tool" },
        { value: "Adminer", label: "Adminer database tool" },
        { value: "Grafana", label: "Grafana dashboards" },
        { value: "Kibana", label: "Kibana analytics" },
        { value: "Jenkins", label: "Jenkins CI panel" },
        { value: "password", label: "Password-related pages" },
        { value: "credentials", label: "Credential pages" },
        { value: "secrets", label: "Secrets exposure" },
        { value: '"webcamXP"', label: "WebcamXP camera feed" },
        { value: '"Network Camera"', label: "IP camera interface" },
        { value: '"Live View"', label: "Live camera stream" },
        // Platform-specific intitle options
        { value: '"WordPress"', label: "WordPress in title" },
        { value: '"Joomla"', label: "Joomla in title" },
        { value: '"Drupal"', label: "Drupal in title" },
        { value: '"Shopify"', label: "Shopify store" },
        { value: '"Magento"', label: "Magento store" },
        { value: '"Next.js"', label: "Next.js application" },
        { value: '"React"', label: "React app" },
        { value: '"Vue"', label: "Vue.js app" },
        { value: '"Angular"', label: "Angular app" },
        { value: '"Laravel"', label: "Laravel app" },
        { value: '"Django"', label: "Django app" },
      ],

      "allintitle:": [
        { value: '"index of" backup', label: "Backup directories" },
        { value: '"index of" private', label: "Private directories" },
        { value: '"index of" confidential', label: "Confidential files" },
        { value: '"index of" password', label: "Password-related files" },
        { value: '"index of" database', label: "Database files" },
        { value: "admin login", label: "Admin login pages" },
        { value: "admin dashboard", label: "Admin dashboards" },
        { value: "user login", label: "User login pages" },
        { value: "camera live view", label: "Live camera feeds" },
        { value: "network camera", label: "Network camera panels" },
        { value: "error stack trace", label: "Application errors" },
        { value: "exception occurred", label: "Unhandled exceptions" },
      ],

      "inurl:": [
        { value: "/admin/", label: "Admin directory" },
        { value: "admin", label: "Admin keyword in URL" },
        { value: "administrator", label: "Administrator panel" },
        { value: "login", label: "Login page" },
        { value: "signin", label: "Sign-in page" },
        { value: "auth", label: "Authentication endpoint" },
        { value: "dashboard", label: "Dashboard interface" },
        { value: "panel", label: "Control panel" },
        { value: "phpmyadmin", label: "phpMyAdmin interface" },
        { value: "pma", label: "phpMyAdmin short path" },
        { value: "adminer.php", label: "Adminer DB tool" },
        { value: "dbadmin", label: "Database admin panel" },
        { value: "sql", label: "SQL-related endpoint" },
        { value: "config", label: "Configuration file path" },
        { value: "config.php", label: "PHP config file" },
        { value: "web.config", label: ".NET configuration file" },
        { value: ".env", label: "Environment variables file" },
        { value: "backup", label: "Backup directory or file" },
        { value: ".bak", label: "Backup file extension" },
        { value: ".old", label: "Old file backup" },
        { value: "wp-admin", label: "WordPress admin panel" },
        { value: "wp-login", label: "WordPress login page" },
        { value: "wp-content", label: "WordPress content directory" },
        { value: "administrator/index.php", label: "Joomla admin panel" },
        { value: "user/login", label: "Drupal login page" },
        { value: "index.php", label: "Index PHP file" },
        { value: "index.html", label: "Index HTML file" },
        { value: "uploads", label: "Uploads directory" },
        { value: "files", label: "Files directory" },
        { value: "download", label: "Download endpoint" },
        { value: "error", label: "Error-related path" },
        { value: "debug", label: "Debug mode enabled" },
        { value: "logs", label: "Log directory" },
        { value: "trace", label: "Stack trace endpoint" },
        { value: "/view.shtml", label: "Camera live feed (view.shtml)" },
        { value: "viewerframe", label: "IP camera viewer frame" },
        { value: "videostream", label: "Video streaming endpoint" },
        { value: "live.sdp", label: "Live stream SDP file" },
        { value: ".git/config", label: "Exposed Git repository config" },
        { value: ".git/", label: "Git repository directory" },
        { value: "test", label: "Test environment path" },
        { value: "dev", label: "Development environment" },
        { value: "staging", label: "Staging environment" },
        { value: "passwd", label: "Password-related file reference" },
        { value: "credentials", label: "Credentials file reference" },
        { value: "secrets", label: "Secrets reference" },
        { value: "key", label: "Key-related path" },
        // Extended platform-specific inurl options
        { value: "/wp-", label: "WordPress paths" },
        { value: "/wp-admin", label: "WordPress admin" },
        { value: "/wp-content", label: "WordPress content" },
        { value: "/wp-includes", label: "WordPress includes" },
        { value: "/administrator", label: "Joomla admin" },
        { value: "/user", label: "Drupal user paths" },
        { value: "/admin", label: "CMS admin panels" },
        { value: "/graphql", label: "GraphQL endpoints" },
        { value: "/api/graphql", label: "GraphQL API" },
        { value: "/oauth", label: "OAuth endpoints" },
        { value: "/auth", label: "Authentication endpoints" },
        { value: "/.well-known", label: "Well-known configuration" },
        { value: "/.git", label: "Git repositories" },
        { value: "/.env", label: "Environment files" },
        { value: "/config", label: "Configuration directories" },
        { value: "/assets", label: "Assets directories" },
        { value: "/static", label: "Static files" },
        { value: "/public", label: "Public directories" },
        { value: "/dist", label: "Distribution/build files" },
        { value: "/build", label: "Build directories" },
        { value: "/node_modules", label: "Node.js modules" },
        { value: "/vendor", label: "PHP vendor directories" },
        { value: "/packages", label: "Package directories" },
        { value: "/components", label: "Component directories" },
        { value: "/modules", label: "Module directories" },
        { value: "/plugins", label: "Plugin directories" },
        { value: "/themes", label: "Theme directories" },
        { value: "/templates", label: "Template directories" },
        { value: "/layouts", label: "Layout directories" },
        { value: "/views", label: "View directories" },
        { value: "/controllers", label: "Controller directories" },
        { value: "/models", label: "Model directories" },
        { value: "/migrations", label: "Migration files" },
        { value: "/seeds", label: "Database seeds" },
        { value: "/tests", label: "Test directories" },
        { value: "/specs", label: "Specification files" },
        { value: "/docs", label: "Documentation" },
        { value: "/swagger", label: "Swagger/OpenAPI docs" },
        { value: "/redoc", label: "ReDoc documentation" },
        { value: "/api-docs", label: "API documentation" },
        { value: "/health", label: "Health check endpoints" },
        { value: "/status", label: "Status endpoints" },
        { value: "/metrics", label: "Metrics endpoints" },
        { value: "/debug", label: "Debug endpoints" },
        { value: "/log", label: "Log endpoints" },
        { value: "/monitor", label: "Monitoring endpoints" },
        { value: "/ping", label: "Ping endpoints" },
        { value: "/ready", label: "Readiness probes" },
        { value: "/live", label: "Liveness probes" },
        { value: "/actuator", label: "Spring Boot Actuator" },
        { value: "/phpmyadmin", label: "phpMyAdmin" },
        { value: "/adminer", label: "Adminer" },
        { value: "/webmin", label: "Webmin" },
        { value: "/cpanel", label: "cPanel" },
        { value: "/whm", label: "WHM" },
        { value: "/plesk", label: "Plesk" },
        { value: "/directadmin", label: "DirectAdmin" },
        { value: "/vcenter", label: "vCenter" },
        { value: "/vsphere", label: "vSphere" },
        { value: "/jenkins", label: "Jenkins" },
        { value: "/gitlab", label: "GitLab" },
        { value: "/bitbucket", label: "Bitbucket" },
        { value: "/grafana", label: "Grafana" },
        { value: "/kibana", label: "Kibana" },
        { value: "/elastic", label: "Elasticsearch" },
        { value: "/prometheus", label: "Prometheus" },
        { value: "/consul", label: "Consul" },
        { value: "/vault", label: "Vault" },
        { value: "/nomad", label: "Nomad" },
        { value: "/docker", label: "Docker" },
        { value: "/kubernetes", label: "Kubernetes" },
        { value: "/openshift", label: "OpenShift" },
        { value: "/rancher", label: "Rancher" },
        { value: "/mesos", label: "Mesos" },
        { value: "/swarm", label: "Docker Swarm" },
        { value: "/portainer", label: "Portainer" },
        { value: "/traefik", label: "Traefik" },
        { value: "/nginx", label: "Nginx" },
        { value: "/apache", label: "Apache" },
        { value: "/iis", label: "IIS" },
        { value: "/tomcat", label: "Tomcat" },
        { value: "/jetty", label: "Jetty" },
        { value: "/jboss", label: "JBoss" },
        { value: "/weblogic", label: "WebLogic" },
        { value: "/websphere", label: "WebSphere" },
        { value: "/glassfish", label: "GlassFish" },
      ],

      "allinurl:": [
        { value: "admin login php", label: "admin login php" },
        { value: "wp-content uploads", label: "wp-content uploads" },
        { value: "admin panel", label: "Admin panel paths" },
        { value: "wp-includes js", label: "WordPress JS includes" },
        { value: "config backup", label: "Config backup files" },
        { value: "database dump sql", label: "Database dump paths" },
        { value: "api v1", label: "API version 1 endpoints" },
        { value: "api v2", label: "API version 2 endpoints" },
      ],

      "intext:": [
        { value: '"password"', label: "Password keyword (exact)" },
        { value: "password", label: "Password keyword" },
        { value: '"username"', label: "Username keyword" },
        { value: '"login failed"', label: "Login failure messages" },
        { value: "database", label: "Database keyword" },
        { value: '"DB_PASSWORD"', label: "Database password variable" },
        { value: "error", label: "Generic error message" },
        { value: '"SQL syntax"', label: "SQL syntax errors" },
        { value: '"stack trace"', label: "Stack trace leakage" },
        { value: '"api_key"', label: "API key reference" },
        { value: '"secret_key"', label: "Secret key reference" },
        { value: '"access_token"', label: "Access token leakage" },
      ],

      "allintext:": [
        { value: '"error" "warning" "fatal"', label: "PHP error stack" },
        { value: '"database" "connection" "failed"', label: "Database connection failure" },
        { value: '"username" "password" "login"', label: "Credential-related pages" },
        { value: '"access denied" "permission"', label: "Authorization failures" },
      ],

      "filetype:": [
        { value: "pdf", label: "PDF documents" },
        { value: "doc", label: "Word documents" },
        { value: "docx", label: "Word documents (DOCX)" },
        { value: "xls", label: "Excel spreadsheets" },
        { value: "xlsx", label: "Excel spreadsheets (XLSX)" },
        { value: "sql", label: "SQL database dumps" },
        { value: "env", label: "Environment files" },
        { value: "log", label: "Log files" },
        { value: "txt", label: "Text files" },
        { value: "json", label: "JSON files" },
        { value: "xml", label: "XML files" },
        { value: "yml", label: "YAML files" },
        { value: "pem", label: "Private key files" },
        { value: "key", label: "Key files" },
        { value: "conf", label: "Configuration files" },
      ],

      "ext:": [
        { value: "sql", label: "SQL files" },
        { value: "bak", label: "Backup files" },
        { value: "old", label: "Old files" },
        { value: "zip", label: "ZIP archives" },
        { value: "rar", label: "RAR archives" },
        { value: "7z", label: "7-Zip archives" },
        { value: "tar.gz", label: "Compressed TAR archives" },
        { value: "env", label: "Environment files" },
        { value: "log", label: "Log files" },
        { value: "cfg", label: "Configuration files" },
      ],

      "cache:": [
        { value: "example.com", label: "Cached version of example.com" },
        { value: "github.com", label: "Cached GitHub pages" },
        { value: "stackoverflow.com", label: "Cached StackOverflow pages" },
      ],

      "related:": [
        { value: "github.com", label: "Sites related to GitHub" },
        { value: "gitlab.com", label: "Sites related to GitLab" },
        { value: "stackoverflow.com", label: "Sites related to Stack Overflow" },
      ],

      "info:": [
        { value: "example.com", label: "Site information (example.com)" },
        { value: "wikipedia.org", label: "Wikipedia info" },
        { value: "openai.com", label: "OpenAI site info" },
      ],

      "inanchor:": [
        { value: '"click here"', label: "Click here anchor text" },
        { value: '"download now"', label: "Download links" },
        { value: '"login"', label: "Login anchor text" },
        { value: '"admin"', label: "Admin anchor text" },
      ],

      "allinanchor:": [
        { value: '"download free"', label: "Free download anchors" },
        { value: '"register account"', label: "Registration anchors" },
        { value: '"reset password"', label: "Password reset anchors" },
      ],

      "inpostauthor:": [
        { value: '"John Doe"', label: "Posts by John Doe" },
        { value: '"admin"', label: "Posts by admin user" },
        { value: '"wordpress"', label: "WordPress author posts" },
      ],

      "source:": [
        { value: "BBC", label: "BBC News" },
        { value: "CNN", label: "CNN News" },
        { value: "Reuters", label: "Reuters News" },
      ],

      "stocks:": [
        { value: "AAPL", label: "Apple Inc. (AAPL)" },
        { value: "GOOGL", label: "Alphabet Inc. (GOOGL)" },
        { value: "MSFT", label: "Microsoft (MSFT)" },
      ],

      "define:": [
        { value: "cybersecurity", label: "Cybersecurity definition" },
        { value: "API", label: "API definition" },
        { value: "vulnerability", label: "Vulnerability definition" },
        { value: "OSINT", label: "OSINT definition" },
      ],

      "map:": [
        { value: "New York", label: "Map of New York" },
        { value: "Tokyo", label: "Map of Tokyo" },
        { value: "London", label: "Map of London" },
      ],

      "weather:": [
        { value: "London", label: "Weather in London" },
        { value: "Paris", label: "Weather in Paris" },
        { value: "Tokyo", label: "Weather in Tokyo" },
      ],

      "movie:": [
        { value: '"Inception"', label: "Inception movie" },
        { value: '"The Matrix"', label: "The Matrix movie" },
        { value: "2024", label: "Movies released in 2024" },
      ],
    };

    // Special operators that need custom handling
    this.specialOperators = {
      "-": { type: "exclude", placeholder: "term to exclude" },
      OR: { type: "logical", placeholder: "alternative term" },
      '""': { type: "phrase", placeholder: "exact phrase" },
      "*": { type: "wildcard", placeholder: "wildcard term" },
      "..": { type: "range", placeholder: "number range" },
      "AROUND()": { type: "proximity", placeholder: "proximity search" },
    };

    // Current operator being used
    this.currentOperator = null;
    this.operatorValues = {};

    // DOM Elements
    this.targetInput = document.getElementById("target");
    this.categorySelect = document.getElementById("category");
    this.dorksSelect = document.getElementById("dorks");
    this.dorkPreview = document.getElementById("dorkPreview");
    this.searchBtn = document.getElementById("searchBtn");
    this.randomBtn = document.getElementById("randomBtn");
    this.copyBtn = document.getElementById("copyBtn");
    this.clearBtn = document.getElementById("clearBtn");
    this.acceptDisclaimer = document.getElementById("acceptDisclaimer");
    this.acceptBtn = document.getElementById("acceptBtn");
    this.quickDorksContainer = document.getElementById("quickDorks");
    this.totalDorksSpan = document.getElementById("totalDorks");
    this.totalCategoriesSpan = document.getElementById("totalCategories");
    this.operatorOptionsGroup = document.getElementById("operatorOptionsGroup");
    this.operatorOptionsContainer = document.getElementById("operatorOptions");

    // Initialize
    this.init();
  }

  async init() {
    this.setupEventListeners();
    await this.loadDorks();
    this.populateCategories();
    this.setupQuickDorks();
    this.updateStats();
    this.setupHackerText();
    this.setupMatrixBackground();

    // Check if user has already accepted disclaimer
    const accepted = localStorage.getItem("dorkingDisclaimerAccepted");
    if (accepted === "true") {
      this.isEnabled = true;
      this.acceptDisclaimer.checked = true;
      this.acceptBtn.disabled = false;
      document.querySelectorAll("input, select, button").forEach((el) => {
        if (el.id !== "acceptBtn") el.disabled = false;
      });
    }
  }

  setupEventListeners() {
    // Target input
    this.targetInput.addEventListener("input", () => this.updatePreview());

    // Category select
    this.categorySelect.addEventListener("change", (e) => {
      this.populateDorks(e.target.value);
      this.updatePreview();
      // Hide operator options when category changes
      this.operatorOptionsGroup.style.display = "none";
      this.currentOperator = null;
      this.operatorValues = {};
    });

    // Dorks select
    this.dorksSelect.addEventListener("change", () => {
      this.handleDorkSelection();
      this.updatePreview();
    });

    // Buttons
    this.searchBtn.addEventListener("click", () => this.searchGoogle());
    this.randomBtn.addEventListener("click", () => this.randomDork());
    this.copyBtn.addEventListener("click", () => this.copyDork());
    this.clearBtn.addEventListener("click", () => this.clearAll());

    // Disclaimer
    this.acceptDisclaimer?.addEventListener("change", (e) => {
      this.acceptBtn.disabled = !e.target.checked;
    });

    this.acceptBtn?.addEventListener("click", () => {
      localStorage.setItem("dorkingDisclaimerAccepted", "true");
      this.isEnabled = true;
      alert("Tool enabled! Remember to use responsibly.");
      document.querySelectorAll("input, select, button").forEach((el) => {
        if (el.id !== "acceptBtn") el.disabled = false;
      });
    });

    // Update preview on any change
    this.targetInput.addEventListener("keyup", () => this.updatePreview());
  }

  async loadDorks() {
    try {
      const response = await fetch("data/dorks.json");
      this.dorks = await response.json();

      // Convert object to array of categories
      this.categories = Object.keys(this.dorks);

      // Calculate total dorks
      this.totalDorks = this.categories.reduce((total, category) => {
        return total + this.dorks[category].length;
      }, 0);
    } catch (error) {
      console.error("Failed to load dorks:", error);
      // Fallback to default dorks if file fails to load
      this.loadDefaultDorks();
    }
  }

  loadDefaultDorks() {
    // Default dorks if JSON fails to load
    this.dorks = {
      "CORE GOOGLE SEARCH OPERATORS (Expanded)": [
        {
          dork: "site:example.com",
          description: "Restrict to domain/subdomain",
        },
        { dork: 'intitle:"login"', description: "Page title contains word" },
      ],
    };
    this.categories = Object.keys(this.dorks);
    this.totalDorks = 2;
  }

  populateCategories() {
    this.categorySelect.innerHTML =
      '<option value="">-- SELECT CATEGORY --</option>';

    this.categories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      this.categorySelect.appendChild(option);
    });
  }

  populateDorks(category) {
    this.dorksSelect.innerHTML = '<option value="">-- SELECT DORK --</option>';

    if (category && this.dorks[category]) {
      this.dorksSelect.disabled = false;

      this.dorks[category].forEach((item, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = `${item.dork} - ${item.description}`;
        option.title = item.description; // Tooltip with full description

        // Store additional metadata
        option.dataset.dork = item.dork;
        option.dataset.description = item.description;
        if (item.operator) option.dataset.operator = item.operator;
        if (item.type) option.dataset.type = item.type;
        if (item.example) option.dataset.example = item.example;
        if (item.notes) option.dataset.notes = item.notes;

        this.dorksSelect.appendChild(option);
      });
    } else {
      this.dorksSelect.disabled = true;
    }
  }

  handleDorkSelection() {
    const category = this.categorySelect.value;
    const dorkIndex = this.dorksSelect.value;

    if (!category || dorkIndex === "" || !this.dorks[category]) {
      this.operatorOptionsGroup.style.display = "none";
      this.currentOperator = null;
      this.operatorValues = {};
      return;
    }

    const selectedDork = this.dorks[category][dorkIndex].dork;

    // Extract operators from the dork
    const operators = this.extractOperators(selectedDork);

    if (operators.length > 0) {
      this.showOperatorOptions(operators, selectedDork);
    } else {
      this.operatorOptionsGroup.style.display = "none";
      this.currentOperator = null;
      this.operatorValues = {};
    }
  }

  extractOperators(dork) {
    const operators = [];

    // Regular operators with colons
    const colonOperators = [
      "site:",
      "intitle:",
      "allintitle:",
      "inurl:",
      "allinurl:",
      "intext:",
      "allintext:",
      "filetype:",
      "ext:",
      "cache:",
      "link:",
      "related:",
      "info:",
      "inanchor:",
      "allinanchor:",
      "inpostauthor:",
      "source:",
      "stocks:",
      "define:",
      "map:",
      "weather:",
      "movie:",
    ];

    colonOperators.forEach((op) => {
      if (dork.includes(op)) {
        operators.push(op);
      }
    });

    // Platform-specific patterns
    const platformPatterns = [
      "WordPress", "Joomla", "Drupal", "Shopify", "Magento",
      "React", "Vue", "Angular", "Laravel", "Django",
      "GraphQL", "OAuth", "API", "REST", "SOAP"
    ];
    
    platformPatterns.forEach((pattern) => {
      if (dork.includes(pattern)) {
        if (!operators.includes("intext:")) operators.push("intext:");
        if (!operators.includes("intitle:")) operators.push("intitle:");
      }
    });

    // Special operators
    const specialOps = ["-", "OR", '"', "*", "..", "AROUND("];
    specialOps.forEach((op) => {
      if (dork.includes(op)) {
        if (op === '"') operators.push('""');
        else if (op === "AROUND(") operators.push("AROUND()");
        else operators.push(op);
      }
    });

    return operators;
  }

  showOperatorOptions(operators, fullDork) {
    this.operatorOptionsGroup.style.display = "block";
    this.operatorOptionsContainer.innerHTML = "";

    // Add operator explanation
    const explanation = document.createElement("div");
    explanation.className = "operator-explanation";
    explanation.innerHTML = `
            <p><i class="fas fa-info-circle"></i> This dork contains operators. Customize their values below:</p>
        `;
    this.operatorOptionsContainer.appendChild(explanation);

    operators.forEach((operator, index) => {
      const operatorDiv = document.createElement("div");
      operatorDiv.className = "operator-option";

      // Extract the part after operator in the original dork for context
      let context = "";
      const opIndex = fullDork.indexOf(operator);
      if (opIndex !== -1) {
        let afterOp = fullDork.substring(opIndex + operator.length).trim();
        const nextSpace = afterOp.indexOf(" ");
        if (nextSpace !== -1) {
          afterOp = afterOp.substring(0, nextSpace);
        }
        context = afterOp;
      }

      const label = document.createElement("label");
      label.innerHTML = `<strong>${operator}</strong>`;
      if (context) {
        label.innerHTML += ` <span class="context">(current: ${context})</span>`;
      }
      label.htmlFor = `operator-${index}`;

      const operatorType = this.specialOperators[operator]?.type || "standard";

      if (operatorType === "standard" && this.operatorOptions[operator]) {
        // Standard operator with dropdown
        const select = document.createElement("select");
        select.id = `operator-${index}`;
        select.className = "operator-select";
        select.dataset.operator = operator;

        // Add default option
        const defaultOption = document.createElement("option");
        defaultOption.value = "";
        defaultOption.textContent = `-- Select ${operator} value --`;
        select.appendChild(defaultOption);

        // Add options from database
        this.operatorOptions[operator].forEach((opt) => {
          const option = document.createElement("option");
          option.value = opt.value;
          option.textContent = opt.label;
          select.appendChild(option);
        });

        // Add custom option
        const customOption = document.createElement("option");
        customOption.value = "custom";
        customOption.textContent = "Custom value...";
        select.appendChild(customOption);

        // Add event listener
        select.addEventListener("change", (e) =>
          this.handleOperatorValueChange(e),
        );

        operatorDiv.appendChild(label);
        operatorDiv.appendChild(select);
      } else {
        // Special operator or no predefined options
        const input = document.createElement("input");
        input.type = "text";
        input.id = `operator-${index}`;
        input.className = "operator-input";
        input.dataset.operator = operator;

        // Set placeholder based on operator type
        if (this.specialOperators[operator]) {
          input.placeholder = this.specialOperators[operator].placeholder;
        } else if (context) {
          input.placeholder = `Current: ${context}`;
        } else {
          input.placeholder = `Enter value for ${operator}`;
        }

        // Add event listener
        input.addEventListener("input", (e) =>
          this.handleSpecialOperatorInput(e),
        );

        operatorDiv.appendChild(label);
        operatorDiv.appendChild(input);
      }

      // Add help text for operator
      const help = document.createElement("div");
      help.className = "operator-help";

      switch (operator) {
        case "site:":
          help.textContent = "Search within a specific domain or subdomain";
          break;
        case "intitle:":
          help.textContent =
            "Search for pages with specific words in the title";
          break;
        case "inurl:":
          help.textContent = "Search for pages with specific words in the URL";
          break;
        case "filetype:":
          help.textContent = "Search for specific file types";
          break;
        case "-":
          help.textContent = "Exclude pages containing this term";
          break;
        case "OR":
          help.textContent = "Logical OR operator (must be uppercase)";
          break;
        case '"':
          help.textContent = "Exact phrase match";
          break;
        case "*":
          help.textContent = "Wildcard for one or more words";
          break;
        case "..":
          help.textContent = "Numeric range (e.g., price 100..200)";
          break;
        case "AROUND()":
          help.textContent =
            'Proximity search (e.g., "password" AROUND(5) "reset")';
          break;
      }

      if (help.textContent) {
        operatorDiv.appendChild(help);
      }

      this.operatorOptionsContainer.appendChild(operatorDiv);
    });

    this.currentOperator = operators[0];
  }

  handleOperatorValueChange(event) {
    const select = event.target;
    const operator = select.dataset.operator;
    const value = select.value;

    if (value === "custom") {
      // Show input for custom value
      this.showCustomInput(select, operator);
    } else if (value) {
      this.operatorValues[operator] = value;
      this.updatePreview();
    } else {
      delete this.operatorValues[operator];
      this.updatePreview();
    }
  }

  handleSpecialOperatorInput(event) {
    const input = event.target;
    const operator = input.dataset.operator;
    const value = input.value.trim();

    if (value) {
      this.operatorValues[operator] = value;
    } else {
      delete this.operatorValues[operator];
    }
    this.updatePreview();
  }

  showCustomInput(select, operator) {
    // Create input next to select
    const parent = select.parentElement;
    const existingInput = parent.querySelector(".custom-operator-input");

    if (existingInput) {
      existingInput.style.display = "inline-block";
      existingInput.focus();
      return;
    }

    const input = document.createElement("input");
    input.type = "text";
    input.className = "custom-operator-input";
    input.placeholder = `Enter ${operator} value`;

    input.addEventListener("keyup", (e) => {
      if (e.key === "Enter" || e.keyCode === 13) {
        this.operatorValues[operator] = input.value;
        select.value = input.value;
        this.updatePreview();
        input.style.display = "none";
      }
    });

    input.addEventListener("blur", () => {
      if (input.value) {
        this.operatorValues[operator] = input.value;
        select.value = input.value;
        this.updatePreview();
      }
      input.style.display = "none";
    });

    parent.appendChild(input);
    input.style.display = "inline-block";
    input.focus();
  }

  updatePreview() {
    const target = this.targetInput.value.trim();
    const category = this.categorySelect.value;
    const dorkIndex = this.dorksSelect.value;

    let preview = "";

    if (target) {
      preview = `site:${target}`;

      if (category && dorkIndex !== "" && this.dorks[category]) {
        const selectedDork = this.dorks[category][dorkIndex].dork;
        let processedDork = selectedDork;

        // Replace operator placeholders with selected values
        for (const [operator, value] of Object.entries(this.operatorValues)) {
          if (operator === '"') {
            // Handle quotes specially
            const quotedValue = `"${value}"`;
            processedDork = processedDork.replace(
              /\"([^\"]*)\"/g,
              (match, p1) => {
                return quotedValue;
              },
            );
          } else if (operator === "AROUND()") {
            // Handle AROUND() specially
            processedDork = processedDork.replace(
              /AROUND\(\d+\)/g,
              `AROUND(${value})`,
            );
          } else if (operator === "..") {
            // Handle range operator
            processedDork = processedDork.replace(/\d+\.\.\d+/g, value);
          } else {
            // Standard operator replacement
            const regex = new RegExp(
              `(${operator.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})([^\\s]*)`,
              "g",
            );
            processedDork = processedDork.replace(regex, `${operator}${value}`);
          }
        }

        preview += ` ${processedDork}`;
      }
    } else {
      preview = "site:example.com inurl:admin";
    }

    this.dorkPreview.innerHTML = `<code>${this.escapeHtml(preview)}</code>`;
  }

  searchGoogle() {
    if (!this.isEnabled) {
      alert("Please accept the disclaimer first!");
      showTab("disclaimer");
      return;
    }

    const target = this.targetInput.value.trim();
    if (!target) {
      alert("Please enter a target domain");
      this.targetInput.focus();
      return;
    }

    const category = this.categorySelect.value;
    const dorkIndex = this.dorksSelect.value;

    let query = `site:${target}`;

    if (category && dorkIndex !== "" && this.dorks[category]) {
      const selectedDork = this.dorks[category][dorkIndex].dork;
      let processedDork = selectedDork;

      // Replace operator placeholders with selected values
      for (const [operator, value] of Object.entries(this.operatorValues)) {
        if (operator === '"') {
          const quotedValue = `"${value}"`;
          processedDork = processedDork.replace(
            /\"([^\"]*)\"/g,
            (match, p1) => {
              return quotedValue;
            },
          );
        } else if (operator === "AROUND()") {
          processedDork = processedDork.replace(
            /AROUND\(\d+\)/g,
            `AROUND(${value})`,
          );
        } else if (operator === "..") {
          processedDork = processedDork.replace(/\d+\.\.\d+/g, value);
        } else {
          const regex = new RegExp(
            `(${operator.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})([^\\s]*)`,
            "g",
          );
          processedDork = processedDork.replace(regex, `${operator}${value}`);
        }
      }

      query += ` ${processedDork}`;
    }

    // Encode for URL
    const encodedQuery = encodeURIComponent(query);
    const googleUrl = `https://www.google.com/search?q=${encodedQuery}`;

    // Open in new tab
    window.open(googleUrl, "_blank");

    // Log usage (client-side only)
    this.logSearch(target, query);

    // Show notification
    this.showNotification("Search opened in new tab");
  }

  randomDork() {
    if (!this.isEnabled) {
      alert("Please accept the disclaimer first!");
      showTab("disclaimer");
      return;
    }

    // Select random category
    const randomCategory =
      this.categories[Math.floor(Math.random() * this.categories.length)];
    this.categorySelect.value = randomCategory;

    // Populate dorks for that category
    this.populateDorks(randomCategory);

    // Select random dork
    if (this.dorks[randomCategory]) {
      const randomIndex = Math.floor(
        Math.random() * this.dorks[randomCategory].length,
      );
      this.dorksSelect.value = randomIndex;

      // Handle operator options
      this.handleDorkSelection();

      // Update preview
      this.updatePreview();

      // Show notification
      const dork = this.dorks[randomCategory][randomIndex];
      this.showNotification(`Random dork selected: ${dork.description}`);
    }
  }

  copyDork() {
    const dorkCode = this.dorkPreview.querySelector("code").textContent;

    navigator.clipboard
      .writeText(dorkCode)
      .then(() => {
        this.showNotification("Dork copied to clipboard!");

        // Visual feedback
        this.copyBtn.innerHTML = '<i class="fas fa-check"></i> COPIED!';
        setTimeout(() => {
          this.copyBtn.innerHTML = '<i class="fas fa-copy"></i> COPY DORK';
        }, 2000);
      })
      .catch((err) => {
        console.error("Failed to copy:", err);
        alert("Failed to copy to clipboard. Please copy manually.");
      });
  }

  clearAll() {
    this.targetInput.value = "";
    this.categorySelect.selectedIndex = 0;
    this.dorksSelect.innerHTML =
      '<option value="">-- SELECT DORK CATEGORY FIRST --</option>';
    this.dorksSelect.disabled = true;
    this.operatorOptionsGroup.style.display = "none";
    this.operatorValues = {};
    this.currentOperator = null;
    this.updatePreview();
    this.targetInput.focus();

    this.showNotification("All fields cleared");
  }

  setupQuickDorks() {
    // Select 8 random dorks from different categories
    const quickDorks = [];
    const usedCategories = new Set();
    
    // Prioritize "Platforms & Frameworks" for demo
    const platformDorks = this.dorks["Platforms & Frameworks"] || [];
    if (platformDorks.length > 0) {
      // Add 2 platform dorks
      for (let i = 0; i < Math.min(2, platformDorks.length); i++) {
        const randomDork = platformDorks[Math.floor(Math.random() * platformDorks.length)];
        quickDorks.push({
          category: "Platforms & Frameworks",
          ...randomDork,
          subcategory: randomDork.category || randomDork.type
        });
      }
    }

    // Get other categories excluding Platforms & Frameworks
    const otherCategories = this.categories.filter(cat => cat !== "Platforms & Frameworks");
    
    while (
      quickDorks.length < 8 &&
      usedCategories.size < otherCategories.length
    ) {
      const randomCategory = otherCategories[Math.floor(Math.random() * otherCategories.length)];
      
      if (!usedCategories.has(randomCategory) && this.dorks[randomCategory]) {
        usedCategories.add(randomCategory);
        const randomDork = this.dorks[randomCategory][
          Math.floor(Math.random() * this.dorks[randomCategory].length)
        ];
        quickDorks.push({
          category: randomCategory,
          ...randomDork
        });
      }
    }

    // Populate quick dorks grid
    this.quickDorksContainer.innerHTML = "";

    quickDorks.forEach((dork) => {
      const dorkElement = document.createElement("div");
      dorkElement.className = "quick-dork enhanced-hover";
      
      // Add category badge if applicable
      let badgeHTML = "";
      if (dork.type) {
        badgeHTML = `<span class="category-badge ${dork.type}">${dork.type}</span>`;
      }
      
      // Add subcategory display
      let subcategoryHTML = "";
      if (dork.subcategory) {
        subcategoryHTML = `<div class="subcategory">${dork.subcategory}</div>`;
      }
      
      dorkElement.innerHTML = `
        <h4 class="hover-text-reveal">
          ${dork.category}
          ${badgeHTML}
        </h4>
        ${subcategoryHTML}
        <code class="hover-text-reveal">${this.escapeHtml(dork.dork)}</code>
        <div class="description">${dork.description}</div>
      `;

      dorkElement.addEventListener("click", () => {
        this.targetInput.value = "example.com";
        this.categorySelect.value = dork.category;
        this.populateDorks(dork.category);

        // Find and select this specific dork
        const dorkIndex = this.dorks[dork.category].findIndex(
          (item) =>
            item.dork === dork.dork &&
            item.description === dork.description
        );

        if (dorkIndex !== -1) {
          this.dorksSelect.value = dorkIndex;
          this.handleDorkSelection();
        }

        this.updatePreview();
        this.showNotification(`Quick dork applied: ${dork.description}`);
      });

      this.quickDorksContainer.appendChild(dorkElement);
    });
  }

  // Category hierarchy method
  getCategoryHierarchy() {
    return {
      "Platforms & Frameworks": {
        "Content Management Systems (CMS)": [
          "WordPress", "Joomla", "Drupal", "TYPO3", "Concrete5",
          "ExpressionEngine", "Craft CMS", "October CMS", "ProcessWire",
          "SilverStripe", "MODX", "Umbraco", "Kentico", "Sitecore",
          "dotCMS", "DNN (DotNetNuke)"
        ],
        "Blogging & Personal Publishing": [
          "Blogger", "Ghost", "Medium", "Tumblr"
        ],
        "E-commerce Platforms": [
          "Shopify", "Magento", "PrestaShop", "WooCommerce"
        ],
        "Website Builders & No-Code Platforms": [
          "Squarespace", "Wix", "Weebly", "Webflow", "Bubble"
        ],
        "Static Site Generators (SSG)": [
          "Hugo", "Jekyll", "Hexo", "Gatsby", "Next.js",
          "Nuxt.js", "Eleventy", "Grav", "Kirby", "Statamic"
        ],
        "Web & Application Frameworks": [
          "Laravel", "Django", "Flask", "Ruby on Rails",
          "Spring Framework", "Node.js", "React", "Vue.js",
          "Angular", "Svelte"
        ],
        "Cloud & Modern Infrastructure": [
          "Serverless & Edge Functions", "GraphQL Endpoints",
          "OAuth / OpenID Configs", "CI/CD Pipelines",
          "Infrastructure-as-Code (IaC)", "Mobile App Backends",
          "WebRTC & STUN/TURN", "Zero Trust / SASE Components"
        ],
        "Data & Compliance Categories": [
          "PII & Healthcare Data", "Financial Records"
        ],
        "Emerging Attack Surfaces": [
          "Firmware Images", "SCADA/OT Systems",
          "Blockchain Nodes", "LLM & AI APIs"
        ]
      }
    };
  }

  updateStats() {
    this.totalDorksSpan.textContent = this.totalDorks || "1000+";
    this.totalCategoriesSpan.textContent = this.categories.length;

    // Update last updated year
    const lastUpdated = document.getElementById("lastUpdated");
    if (lastUpdated) {
      lastUpdated.textContent = new Date().getFullYear();
    }

    // Update current year in footer
    const currentYear = document.getElementById("currentYear");
    if (currentYear) {
      currentYear.textContent = new Date().getFullYear();
    }
  }

  setupHackerText() {
    const hackerText = document.getElementById("hackerText");
    if (!hackerText) return;

    const messages = [
      "ACCESSING GOOGLE DATABASE...",
      "SCANNING FOR VULNERABILITIES...",
      "LOADING DORK COLLECTION...",
      "SECURITY RESEARCH ACTIVE...",
      "USE RESPONSIBLY...",
      "EDUCATIONAL PURPOSES ONLY...",
      "AUTHORIZED TESTING ONLY...",
      "RESPECT PRIVACY LAWS...",
    ];

    let index = 0;

    const updateHackerText = () => {
      hackerText.textContent = messages[index];
      hackerText.style.animation = "none";
      void hackerText.offsetWidth; // Trigger reflow
      hackerText.style.animation = "glitch 3s infinite";

      index = (index + 1) % messages.length;
    };

    updateHackerText();
    setInterval(updateHackerText, 5000);
  }

  setupMatrixBackground() {
    const canvas = document.getElementById("matrix");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$+-*/=%\"'#&_(),.;:?!\\|{}<>[]^~";
    const charArray = chars.split("");
    const rainDrops = [];
    const fontSize = 14;
    const columns = canvas.width / fontSize;

    for (let x = 0; x < columns; x++) {
      rainDrops[x] = Math.random() * canvas.height;
    }

    const drawMatrix = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.04)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#0F0";
      ctx.font = fontSize + "px monospace";

      for (let i = 0; i < rainDrops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
    };

    setInterval(drawMatrix, 35);

    window.addEventListener("resize", () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }

  showNotification(message) {
    // Create notification element
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.innerHTML = `
            <i class="fas fa-info-circle"></i>
            <span>${message}</span>
        `;

    // Style the notification
    notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(0, 30, 0, 0.9);
            color: #0F0;
            padding: 15px 20px;
            border: 1px solid #0F0;
            border-radius: 3px;
            z-index: 1000;
            display: flex;
            align-items: center;
            gap: 10px;
            animation: slideIn 0.3s ease-out;
        `;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.animation = "slideOut 0.3s ease-out";
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }

  logSearch(target, query) {
    // Client-side logging only
    const logs = JSON.parse(localStorage.getItem("dorkingLogs") || "[]");
    logs.unshift({
      timestamp: new Date().toISOString(),
      target: target,
      query: query,
    });

    // Keep only last 100 logs
    if (logs.length > 100) {
      logs.pop();
    }

    localStorage.setItem("dorkingLogs", JSON.stringify(logs));
  }

  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
}

// Tab navigation function
function showTab(tabName) {
  // Hide all tabs
  document.querySelectorAll(".tab-content").forEach((tab) => {
    tab.classList.remove("active");
  });

  // Deactivate all tab buttons
  document.querySelectorAll(".terminal-tab").forEach((tab) => {
    tab.classList.remove("active");
  });

  // Show selected tab
  document.getElementById(`${tabName}-tab`).classList.add("active");

  // Activate selected tab button
  document.querySelectorAll(".terminal-tab").forEach((tab) => {
    if (tab.textContent.includes(tabName.toUpperCase())) {
      tab.classList.add("active");
    }
  });
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.dorkingTool = new GoogleDorkingTool();

  // Add CSS for notifications and operator options
  const style = document.createElement("style");
  style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .operator-options {
            background: rgba(0, 20, 0, 0.8);
            border: 1px solid #0F0;
            border-radius: 3px;
            padding: 15px;
            margin-top: 10px;
        }
        
        .operator-explanation {
            background: rgba(0, 30, 0, 0.5);
            border-left: 3px solid #0FF;
            padding: 10px;
            margin-bottom: 15px;
            font-size: 0.9rem;
            color: #0FF;
        }
        
        .operator-explanation i {
            color: #0F0;
            margin-right: 8px;
        }
        
        .operator-option {
            margin-bottom: 20px;
            padding: 10px;
            background: rgba(0, 10, 0, 0.5);
            border-radius: 3px;
        }
        
        .operator-option:last-child {
            margin-bottom: 0;
        }
        
        .operator-option label {
            display: block;
            color: #0FF;
            margin-bottom: 8px;
            font-family: 'Orbitron', sans-serif;
            font-size: 1rem;
        }
        
        .operator-option label strong {
            color: #FF00FF;
        }
        
        .context {
            color: #888;
            font-size: 0.85rem;
            font-style: italic;
        }
        
        .operator-select, .operator-input {
            width: 100%;
            background: rgba(0, 10, 0, 0.9);
            border: 1px solid #0F0;
            color: #0F0;
            padding: 10px;
            font-family: 'Share Tech Mono', monospace;
            border-radius: 3px;
            font-size: 0.95rem;
        }
        
        .operator-select:focus, .operator-input:focus {
            outline: none;
            border-color: #0FF;
            box-shadow: 0 0 5px rgba(0, 255, 255, 0.5);
        }
        
        .custom-operator-input {
            width: 100%;
            margin-top: 10px;
            background: rgba(0, 10, 0, 0.9);
            border: 1px solid #0F0;
            color: #0F0;
            padding: 10px;
            font-family: 'Share Tech Mono', monospace;
            border-radius: 3px;
            font-size: 0.95rem;
            display: none;
        }
        
        .operator-select option {
            background: #000;
            color: #0F0;
        }
        
        .operator-help {
            margin-top: 8px;
            color: #888;
            font-size: 0.85rem;
            font-style: italic;
            padding-left: 10px;
            border-left: 2px solid #444;
        }
        
        .quick-dork code {
            background: rgba(0, 30, 0, 0.5);
            padding: 5px;
            border-radius: 3px;
            display: block;
            margin: 8px 0;
            font-size: 0.9rem;
            overflow-x: auto;
        }
        
        .dork-preview code {
            background: rgba(0, 30, 0, 0.5);
            padding: 10px;
            border-radius: 3px;
            display: block;
            font-size: 1rem;
            word-break: break-all;
            white-space: pre-wrap;
        }
    `;
  document.head.appendChild(style);
});