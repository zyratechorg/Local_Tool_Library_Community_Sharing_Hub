/* ==========================================================================
   COMMON TOOL LIBRARY - Main Public JavaScript
   Handles Theme, RTL, Navbar, Catalog Filtering, Search, Reservation Modals & Persistence
   ========================================================================== */

// --- Initial Sample Tool Data (At least 18 records) ---
const INITIAL_TOOLS = [
  {
    id: "tool-01",
    name: "Cordless Drill Kit 18V",
    category: "Power Tools",
    location: "Northside Tool Library",
    availability: "Available",
    image: "assets/images/34.png",
    description: "High-torque 18V cordless drill with 2 rechargeable batteries, charger, and keyless chuck for drilling into wood, metal, and masonry.",
    specs: "18V Lithium-Ion, 0-1500 RPM, 2 Speed Transmission",
    accessories: "2x 2.0Ah Batteries, Rapid Charger, 10-piece Bit Set, Hard Case",
    safety: "Wear safety glasses. Ensure battery is securely clicked in before operation.",
    pickupDate: "Today",
    duration: "3 Days Max"
  },
  {
    id: "tool-02",
    name: "Circular Saw 7-1/4 Inch",
    category: "Power Tools",
    location: "Northside Tool Library",
    availability: "Available",
    image: "assets/images/35.png",
    description: "Heavy-duty circular saw ideal for straight rip and cross cuts in dimensional lumber, plywood, and composite boards.",
    specs: "15 Amp Motor, 5800 RPM, 0-56 Degree Bevel Capacity",
    accessories: "24-Tooth Carbide Blade, Blade Wrench, Edge Guide",
    safety: "Requires eye protection and hearing protection. Keep hands behind blade path.",
    pickupDate: "Today",
    duration: "3 Days Max"
  },
  {
    id: "tool-03",
    name: "Self-Propelled Cordless Lawn Mower 56V",
    category: "Gardening",
    location: "Eastside Branch",
    availability: "Available",
    image: "assets/images/36.png",
    description: "High-performance 56V self-propelled cordless lawn mower with 21-inch cutting deck, dual LED headlights, and grass collection bag for clean neighborhood lawn care.",
    specs: "56V Brushless Motor, 21-inch Steel Deck, Variable Speed Self-Propelled",
    accessories: "5.0Ah ARC Lithium Battery, Rapid Charger, Grass Bag, Mulching Plug",
    safety: "Wear closed-toe work boots. Inspect lawn for stones, branches, and toys prior to mowing.",
    pickupDate: "Today",
    duration: "3 Days Max"
  },
  {
    id: "tool-04",
    name: "Gas Commercial Pressure Washer 3300 PSI",
    category: "Outdoor",
    location: "West End Hub",
    availability: "Reserved",
    image: "assets/images/37.png",
    description: "Commercial-grade gas pressure washer powered by a Honda GX200 engine, delivering 3300 PSI at 2.5 GPM for washing driveways, brick facades, and large decks.",
    specs: "Honda GX200 OHV Engine, 3300 PSI, 2.5 GPM, Welded Steel Frame",
    accessories: "5 Quick-Connect Spray Tips (0°, 15°, 25°, 40°, Soap), 25ft Steel-Braided Hose, Spray Wand",
    safety: "Never direct high-pressure spray towards people, pets, or electrical boxes. Hearing protection required.",
    pickupDate: "Sep 28",
    duration: "3 Days Max"
  },
  {
    id: "tool-05",
    name: "Compact Professional Angle Grinder 4.5\"",
    category: "Power Tools",
    location: "Northside Tool Library",
    availability: "Available",
    image: "assets/images/38.png",
    description: "Ergonomic 4.5-inch angle grinder with two-position side handle, paddle switch, and burst-protection guard for cutting rebar, grinding welds, and rust removal.",
    specs: "11 Amp High-Output Motor, 11,500 RPM, 5/8\"-11 Spindle Thread",
    accessories: "Grinding Guard, Cutting Guard, Anti-Vibration Handle, Spanner Wrench, 3 Abrasive Discs",
    safety: "Full face shield and heavy leather welding gloves MANDATORY. Ensure sparks deflect safely away.",
    pickupDate: "Today",
    duration: "2 Days Max"
  },
  {
    id: "tool-06",
    name: "Precision Woodworking Router Table System",
    category: "Woodworking",
    location: "Eastside Branch",
    availability: "Available",
    image: "assets/images/39.png",
    description: "Cast aluminum router table system with micro-adjustable fence, transparent featherboard safety guards, and integrated vacuum dust extraction port.",
    specs: "2.25 HP Plunge/Fixed Router, 10,000-25,000 RPM, Precision Aluminum Table",
    accessories: "15-piece Carbide Router Bit Set, Dual Featherboards, Miter Gauge, Height Adjust Wrench",
    safety: "Always feed wood against bit rotation. Use push sticks and wear safety goggles with ear protection.",
    pickupDate: "Today",
    duration: "2 Days Max"
  },
  {
    id: "tool-07",
    name: "Dual-Bevel Sliding Compound Miter Saw 12\"",
    category: "Woodworking",
    location: "West End Hub",
    availability: "Available",
    image: "assets/images/40.png",
    description: "Heavy-duty 12-inch sliding compound miter saw equipped with precision LED shadow cut line guide, dual bevel capacity, and extendable rolling stand.",
    specs: "15 Amp Motor, 3800 RPM, 60-Tooth Carbide Blade, Sliding Dual-Rail System",
    accessories: "Mobile Rolling Stand, Material Clamp, Dust Bag, 12\" Fine-Finish Wood Blade",
    safety: "Keep hands at least 6 inches from blade path. Clamp long stock securely before pulling trigger.",
    pickupDate: "Today",
    duration: "3 Days Max"
  },
  {
    id: "tool-08",
    name: "Industrial Wet Tile & Masonry Bridge Saw",
    category: "Power Tools",
    location: "Northside Tool Library",
    availability: "Available",
    image: "assets/images/41.png",
    description: "Professional rail-guided wet tile saw with submersible water cooling pump and plunge head for chip-free cutting of porcelain, ceramic, granite, and pavers.",
    specs: "1.5 HP Direct Drive Motor, 10-inch Diamond Blade, 24\" Rip / 18\" Diagonal Capacity",
    accessories: "Continuous-Rim Diamond Blade, Submersible Water Pump, Angle Guide, Folding Wheel Stand",
    safety: "Ensure water cooling reservoir is filled before cutting. Plug only into GFCI-protected outlets.",
    pickupDate: "Today",
    duration: "2 Days Max"
  },
  {
    id: "tool-09",
    name: "Quiet Portable Inverter Generator 2200W",
    category: "Outdoor",
    location: "Eastside Branch",
    availability: "Checked Out",
    image: "assets/images/42.png",
    description: "Ultra-quiet clean-power inverter generator with Honda EU2200i technology, eco-throttle mode, and parallel capability for sensitive electronics and job sites.",
    specs: "2200 Starting Watts, 1800 Running Watts, Super-Quiet 48-57 dBA, 120V Outlets",
    accessories: "Oil Funnel, Spark Plug Wrench, DC Battery Charging Cables",
    safety: "Operate outdoors ONLY, at least 20 feet from windows and doors to prevent carbon monoxide poisoning.",
    pickupDate: "Oct 02",
    duration: "2 Days Max"
  },
  {
    id: "tool-10",
    name: "360-Degree Self-Leveling Cross-Line Laser Level",
    category: "Electrical",
    location: "Northside Tool Library",
    availability: "Available",
    image: "assets/images/43.png",
    description: "High-visibility green beam 360-degree self-leveling 3-plane laser level with heavy-duty telescopic tripod for precise framing, tiling, and electrical alignments.",
    specs: "3x 360° Green Laser Beams, ±1/9\" accuracy at 33ft, 150ft Working Range with Pulse Mode",
    accessories: "Heavy-Duty Aluminum Tripod, Magnetic Pivoting Base, Target Plate, Hard Case",
    safety: "Do not stare directly into the green laser aperture. Use laser enhancement glasses in bright light.",
    pickupDate: "Today",
    duration: "3 Days Max"
  },
  {
    id: "tool-11",
    name: "Cordless Garden Trimmer & Yard Maintenance Kit",
    category: "Gardening",
    location: "West End Hub",
    availability: "Available",
    image: "assets/images/8.png",
    description: "Complete cordless yard care kit including battery-powered string trimmer/edger, hand trowels, pruning shears, soil rake, and hose reel for garden maintenance.",
    specs: "36V Lithium Battery Trimmer, High-Carbon Steel Bypass Pruners, Ergonomic Hand Tools",
    accessories: "Rechargeable Trimmer, Garden Rake, Hand Trowel, Cultivator Claw, Bypass Pruners, Watering Can",
    safety: "Wear protective garden gloves and safety goggles when operating string trimmer.",
    pickupDate: "Today",
    duration: "4 Days Max"
  },
  {
    id: "tool-12",
    name: "Plumbing & Electrical Diagnostic Testing Kit",
    category: "Plumbing",
    location: "Eastside Branch",
    availability: "Available",
    image: "assets/images/11.png",
    description: "Comprehensive trades testing kit with digital true-RMS multimeter, copper pipe rotary cutter, ratcheting crimper, non-contact voltage tester, and brass fittings.",
    specs: "600V CAT III Digital Multimeter, 1/8\" to 1-1/8\" Tubing Cutter, Ratchet Wire Crimper",
    accessories: "Test Leads with Alligator Clips, Non-Contact Voltage Detector, Thread Seal Tape, Blow-Mold Case",
    safety: "Always verify circuits are de-energized with non-contact tester before handling exposed wires.",
    pickupDate: "Today",
    duration: "3 Days Max"
  },
  {
    id: "tool-13",
    name: "Masonry Trowel, Plastering & Paint Finishing Set",
    category: "Painting",
    location: "Northside Tool Library",
    availability: "Available",
    image: "assets/images/12.png",
    description: "Professional masonry and painting workstation set with stainless steel finishing trowels, brick trowel, HVLP paint cup sprayer, roller tray, and spirit level.",
    specs: "Stainless Steel Tempered Trowel Blades, Ergonomic Soft-Grip Handles, 600W HVLP Sprayer",
    accessories: "Finishing Trowel, Pointing Trowel, Brick Trowel, Paint Rollers, 24\" Spirit Level, Painter's Tape",
    safety: "Wear a dust/mist respirator when spraying paint or mixing mortar and dry cement powders.",
    pickupDate: "Today",
    duration: "3 Days Max"
  },
  {
    id: "tool-14",
    name: "Complete Master Mechanic Tool Chest & Socket Set",
    category: "Hand Tools",
    location: "West End Hub",
    availability: "Available",
    image: "assets/images/10.png",
    description: "Professional rolling tool chest stocked with 72-tooth digital torque wrench, chrome vanadium socket trays, combination wrenches, precision screwdrivers, and pliers.",
    specs: "1/4\", 3/8\", 1/2\" Drive Sockets (Metric & SAE), Digital Torque Wrench 20-150 ft-lbs",
    accessories: "Full Socket Drawer Sets, Extension Bars, Wobble Adapters, Pliers Set, Hex Bit Keys",
    safety: "Never exceed torque ratings. Clean and wipe all tools with lightly oiled rag before returning.",
    pickupDate: "Today",
    duration: "5 Days Max"
  },
  {
    id: "tool-15",
    name: "Plunge Router & Woodworking Chisel Set",
    category: "Woodworking",
    location: "Northside Tool Library",
    availability: "Available",
    image: "assets/images/9.png",
    description: "Master carpentry workstation including electronic plunge router, Japanese mortise chisels, wooden mallet, marking gauge, and hardwood workbench with integrated vises.",
    specs: "12 Amp Electronic Speed Plunge Router, Chrome Vanadium Chisels (1/4\" to 1-1/2\"), Dual Bench Vises",
    accessories: "Set of 6 Bevel-Edge Chisels, Wooden Mallet, Brass Depth Gauge, Clamp Pegs",
    safety: "Keep chisels sharp; dull tools slip and cause injury. Cut away from your body at all times.",
    pickupDate: "Today",
    duration: "5 Days Max"
  },
  {
    id: "tool-16",
    name: "Portable Power Station & Outdoor Expedition Kit",
    category: "Outdoor",
    location: "Eastside Branch",
    availability: "Available",
    image: "assets/images/14.png",
    description: "High-capacity lithium portable power station with AC outlets and USB ports, compact camp stove, rechargeable LED lantern, and tabletop charcoal barbecue grill.",
    specs: "1000Wh LiFePO4 Battery, 1000W Pure Sine Wave Inverter, Multi-Port USB-C PD 100W",
    accessories: "100W Solar Charging Cable, AC Wall Adapter, Butane Camping Stove, Rechargeable Lantern",
    safety: "Never run stoves or combustion grills inside tents or closed spaces. Keep power station dry.",
    pickupDate: "Today",
    duration: "2 Days Max"
  },
  {
    id: "tool-17",
    name: "Cordless Brushless Combo Workshop 4-Tool Kit",
    category: "Power Tools",
    location: "Northside Tool Library",
    availability: "Available",
    image: "assets/images/6.png",
    description: "Comprehensive 18V brushless power tool set featuring high-torque hammer drill, oscillating multi-tool, SDS-plus rotary hammer, and 6-1/2\" cordless circular saw.",
    specs: "18V LXT Brushless Motors, 4 Dedicated Cordless Power Tools, Dual Rapid Charger",
    accessories: "2x 5.0Ah Lithium Batteries, Dual-Port Rapid Charger, Oscillating Blades, Drill Bit Set, Heavy Tool Bag",
    safety: "Remove battery pack before changing saw blades or oscillating accessories.",
    pickupDate: "Today",
    duration: "3 Days Max"
  },
  {
    id: "tool-18",
    name: "Precision Measuring & Laser Alignment Kit",
    category: "Electrical",
    location: "West End Hub",
    availability: "Available",
    image: "assets/images/15.png",
    description: "Metrology and framing precision instrument set featuring green cross-line laser, digital laser distance measure (165ft), digital angle finder, micrometer, and calipers.",
    specs: "Digital Calipers (0.01mm resolution), Laser Distance Measurer, Digital Inclinometer Level",
    accessories: "Laser Target Card, Aluminum Speed Square, Digital Caliper Case, Calibration Gauge",
    safety: "Handle precision measuring calipers and micrometers with care. Avoid dropping optical laser units.",
    pickupDate: "Today",
    duration: "5 Days Max"
  }
];

// --- State Management Helpers ---
function getStoredTools() {
  const data = localStorage.getItem('ctl_tools');
  let tools = INITIAL_TOOLS;
  if (data) {
    try {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        tools = parsed;
      }
    } catch (e) {
      tools = INITIAL_TOOLS;
    }
  }
  // Enforce metadata & image synchronization from INITIAL_TOOLS so all records update dynamically
  tools = tools.map(t => {
    const initMatch = INITIAL_TOOLS.find(it => it.id === t.id);
    if (initMatch) {
      t.name = initMatch.name;
      t.category = initMatch.category;
      t.image = initMatch.image;
      t.description = initMatch.description;
      t.specs = initMatch.specs;
      t.accessories = initMatch.accessories;
      t.safety = initMatch.safety;
    }
    return t;
  });
  localStorage.setItem('ctl_tools', JSON.stringify(tools));
  return tools;
}

function saveStoredTools(tools) {
  localStorage.setItem('ctl_tools', JSON.stringify(tools));
}

function getStoredReservations() {
  const data = localStorage.getItem('ctl_reservations');
  return data ? JSON.parse(data) : [
    {
      id: "res-101",
      toolId: "tool-04",
      toolName: "Variable Speed Jigsaw",
      pickupDate: "2026-09-30",
      returnDate: "2026-10-02",
      location: "Northside Branch",
      status: "Confirmed",
      createdDate: "2026-09-24"
    },
    {
      id: "res-102",
      toolId: "tool-06",
      toolName: "Electric Pressure Washer 2000 PSI",
      pickupDate: "2026-10-06",
      returnDate: "2026-10-08",
      location: "Eastside Branch",
      status: "Confirmed",
      createdDate: "2026-09-24"
    }
  ];
}

function saveStoredReservations(reservations) {
  localStorage.setItem('ctl_reservations', JSON.stringify(reservations));
}

// --- Theme & RTL System Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initRTL();
  initNavbar();
  initCatalogPage();
  initModals();
  initContactForm();
  initCalculator();
  initHome2Sections();
  initFaqAccordion();
  initBackToTopButton();
  initHeroRotatingTool();
});

function initHeroRotatingTool() {
  const container = document.getElementById('hero-rotating-tool');
  if (!container) return;

  const toolsList = [
    { name: 'SPANNER', icon: 'bi-wrench-adjustable' },
    { name: 'SCREWDRIVER', icon: 'bi-screwdriver' },
    { name: 'POWER DRILL', icon: 'bi-tools' },
    { name: 'CIRCULAR SAW', icon: 'bi-disc' },
    { name: 'WOOD HAMMER', icon: 'bi-hammer' }
  ];

  let currentIndex = 0;

  setInterval(() => {
    currentIndex = (currentIndex + 1) % toolsList.length;
    const tool = toolsList[currentIndex];

    container.classList.add('fade-out');

    setTimeout(() => {
      container.innerHTML = `<i class="bi ${tool.icon} animated-tool-icon"></i> ${tool.name}`;
      container.classList.remove('fade-out');
      container.classList.add('fade-in');
    }, 250);

    setTimeout(() => {
      container.classList.remove('fade-in');
    }, 500);
  }, 2400);
}

function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcons(savedTheme);

  // Bind desktop & mobile toggles
  document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      updateThemeIcons(next);
    });
  });
}

function updateThemeIcons(theme) {
  document.querySelectorAll('.theme-toggle-btn i').forEach(icon => {
    icon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
  });
}

function initRTL() {
  const savedRTL = localStorage.getItem('rtl') === 'true';
  if (savedRTL) {
    document.documentElement.setAttribute('dir', 'rtl');
  } else {
    document.documentElement.setAttribute('dir', 'ltr');
  }
  updateRTLButtons(savedRTL);

  document.querySelectorAll('.rtl-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
      const next = !isRTL;
      document.documentElement.setAttribute('dir', next ? 'rtl' : 'ltr');
      localStorage.setItem('rtl', next);
      updateRTLButtons(next);
    });
  });
}

function updateRTLButtons(isRTL) {
  document.querySelectorAll('.rtl-toggle-btn span').forEach(span => {
    span.textContent = isRTL ? 'LTR' : 'RTL';
  });
}

function initNavbar() {
  const mobileBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-nav-drawer');

  if (mobileBtn && drawer) {
    mobileBtn.addEventListener('click', () => {
      drawer.classList.toggle('open');
      const isOpen = drawer.classList.contains('open');
      mobileBtn.querySelector('i').className = isOpen ? 'bi bi-x-lg' : 'bi bi-list';
    });
  }

  // Auto-highlight active navigation link in desktop & mobile menus
  let currentFile = window.location.pathname.split('/').pop().toLowerCase() || 'index.html';
  if (!currentFile || currentFile === '') currentFile = 'index.html';

  const desktopLinks = document.querySelectorAll('.nav-links .nav-link');
  desktopLinks.forEach(link => {
    const href = link.getAttribute('href')?.toLowerCase();
    if (href === currentFile) {
      link.classList.add('active');
    }
  });

  const mobileLinks = document.querySelectorAll('.mobile-menu-list .mobile-menu-link');
  mobileLinks.forEach(link => {
    const href = link.getAttribute('href')?.toLowerCase();
    if (href === currentFile) {
      link.classList.add('active');
    }
  });
}

// --- Public Contact Form Submission ---
function initContactForm() {
  const form = document.getElementById('public-contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value;
      showSuccessToast(`Thank you, ${name}! Your message has been sent to our library team. We will respond within 24 hours.`);
      form.reset();
    });
  }
}

// --- Public Catalog Interaction ---
let currentCategoryFilter = 'All';
let currentSearchQuery = '';

function initCatalogPage() {
  const catalogGrid = document.getElementById('public-catalog-grid');
  if (!catalogGrid) return; // Not on catalog page

  const searchInput = document.getElementById('catalog-search');
  const filterPills = document.querySelectorAll('.filter-pill');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value.toLowerCase().trim();
      renderCatalogGrid();
    });
  }

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategoryFilter = pill.getAttribute('data-category');
      renderCatalogGrid();
    });
  });

  renderCatalogGrid();
}

function renderCatalogGrid() {
  const catalogGrid = document.getElementById('public-catalog-grid');
  if (!catalogGrid) return;

  const tools = getStoredTools();
  const filtered = tools.filter(tool => {
    const matchesCat = currentCategoryFilter === 'All' || tool.category.toLowerCase() === currentCategoryFilter.toLowerCase();
    const matchesSearch = tool.name.toLowerCase().includes(currentSearchQuery) ||
                          tool.description.toLowerCase().includes(currentSearchQuery) ||
                          tool.category.toLowerCase().includes(currentSearchQuery);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    catalogGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; background: var(--bg-surface); border-radius: var(--radius-lg); border: 1.5px solid var(--border-color);">
        <i class="bi bi-search" style="font-size: 2.5rem; color: var(--brand-clay); margin-bottom: 12px; display: block;"></i>
        <h3>No tools found matching your criteria</h3>
        <p>Try clearing filters or searching for different keywords like "drill", "saw", or "lawn".</p>
      </div>
    `;
    return;
  }

  catalogGrid.innerHTML = filtered.map(tool => `
    <div class="tool-card">
      <div class="tool-card-thumb">
        <img src="${tool.image}" alt="${tool.name}" loading="lazy">
      </div>
      <div class="tool-card-body">
        <div class="tool-meta">
          <span class="tool-category">${tool.category}</span>
          <span class="badge ${tool.availability === 'Available' ? 'badge-available' : 'badge-reserved'}">
            <i class="bi bi-dot"></i> ${tool.availability}
          </span>
        </div>
        <h3 style="font-size: 1.15rem;">${tool.name}</h3>
        <p style="font-size: 0.9rem; line-clamp: 2; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
          ${tool.description}
        </p>
        <div class="tool-location">
          <i class="bi bi-geo-alt"></i> ${tool.location}
        </div>
        <div class="tool-actions">
          <button class="btn btn-secondary btn-sm" onclick="openToolDetailModal('${tool.id}')">View Details</button>
          <button class="btn btn-primary btn-sm" onclick="openReserveModal('${tool.id}')">Reserve Tool</button>
        </div>
      </div>
    </div>
  `).join('');
}

// --- Modals System ---
function initModals() {
  const overlays = document.querySelectorAll('.modal-overlay');
  overlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
      }
    });
  });

  const closeBtns = document.querySelectorAll('.modal-close');
  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) modal.classList.remove('active');
    });
  });
}

function openToolDetailModal(toolId) {
  const tools = getStoredTools();
  const tool = tools.find(t => t.id === toolId);
  if (!tool) return;

  const modal = document.getElementById('tool-detail-modal');
  if (!modal) return;

  const body = modal.querySelector('.modal-body');
  body.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 16px;">
      <img src="${tool.image}" alt="${tool.name}" style="width: 100%; height: 260px; object-fit: cover; border-radius: var(--radius-md);">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span class="tool-category">${tool.category}</span>
        <span class="badge ${tool.availability === 'Available' ? 'badge-available' : 'badge-reserved'}">
          <i class="bi bi-dot"></i> ${tool.availability}
        </span>
      </div>
      <h2>${tool.name}</h2>
      <p>${tool.description}</p>
      
      <div style="background: var(--bg-surface-elevated); padding: 16px; border-radius: var(--radius-md); border: 1px solid var(--border-color); display: flex; flex-direction: column; gap: 10px;">
        <div><strong>Specifications:</strong> ${tool.specs}</div>
        <div><strong>Included Accessories:</strong> ${tool.accessories}</div>
        <div><strong>Safety Note:</strong> <span style="color: var(--brand-clay);">${tool.safety}</span></div>
        <div><strong>Pickup Location:</strong> ${tool.location}</div>
        <div><strong>Allowed Borrow Period:</strong> ${tool.duration}</div>
      </div>

      <div style="display: flex; gap: 12px; margin-top: 12px;">
        <button class="btn btn-secondary" style="flex: 1;" onclick="document.getElementById('tool-detail-modal').classList.remove('active')">Close</button>
        <button class="btn btn-primary" style="flex: 1;" onclick="document.getElementById('tool-detail-modal').classList.remove('active'); openReserveModal('${tool.id}');">Reserve Tool</button>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

function openReserveModal(toolId) {
  const tools = getStoredTools();
  const tool = tools.find(t => t.id === toolId);
  if (!tool) return;

  const modal = document.getElementById('reserve-tool-modal');
  if (!modal) return;

  const body = modal.querySelector('.modal-body');
  const todayStr = new Date().toISOString().split('T')[0];
  const nextThreeDays = new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0];

  body.innerHTML = `
    <div style="display: flex; gap: 16px; align-items: center; background: var(--bg-surface-elevated); padding: 12px 16px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
      <img src="${tool.image}" alt="${tool.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: var(--radius-sm);">
      <div>
        <h4 style="margin: 0;">${tool.name}</h4>
        <div style="font-size: 0.85rem; color: var(--text-muted);">${tool.location}</div>
      </div>
    </div>

    <form id="reservation-form" onsubmit="handleReservationSubmit(event, '${tool.id}')">
      <div class="form-group" style="margin-bottom: 16px;">
        <label class="form-label">Pickup Date</label>
        <input type="date" id="pickup-date" class="form-control" value="${todayStr}" min="${todayStr}" required onchange="calculateDuration()">
      </div>

      <div class="form-group" style="margin-bottom: 16px;">
        <label class="form-label">Return Date</label>
        <input type="date" id="return-date" class="form-control" value="${nextThreeDays}" min="${todayStr}" required onchange="calculateDuration()">
      </div>

      <div class="form-group" style="margin-bottom: 16px;">
        <label class="form-label">Pickup Branch</label>
        <select id="pickup-branch" class="form-control" required>
          <option value="${tool.location}" selected>${tool.location} (Default)</option>
          <option value="Northside Tool Library">Northside Tool Library</option>
          <option value="Eastside Branch">Eastside Branch</option>
          <option value="West End Hub">West End Hub</option>
        </select>
      </div>

      <div id="duration-summary" style="background: var(--brand-green-light); color: var(--brand-green); padding: 12px 16px; border-radius: var(--radius-md); font-weight: 600; font-size: 0.9rem; margin-bottom: 20px;">
        Selected Duration: 3 Days
      </div>

      <div style="display: flex; gap: 12px;">
        <button type="button" class="btn btn-secondary" style="flex: 1;" onclick="document.getElementById('reserve-tool-modal').classList.remove('active')">Cancel</button>
        <button type="submit" class="btn btn-primary" style="flex: 1;">Confirm Reservation</button>
      </div>
    </form>
  `;

  modal.classList.add('active');
}

function calculateDuration() {
  const pickup = document.getElementById('pickup-date');
  const returnInput = document.getElementById('return-date');
  const summary = document.getElementById('duration-summary');
  if (!pickup || !returnInput || !summary) return;

  const d1 = new Date(pickup.value);
  const d2 = new Date(returnInput.value);

  if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return;

  if (d2 < d1) {
    summary.style.backgroundColor = 'var(--brand-clay-light)';
    summary.style.color = 'var(--brand-clay)';
    summary.textContent = 'Invalid: Return date must be on or after pickup date.';
    return;
  }

  const diffTime = Math.abs(d2 - d1);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

  summary.style.backgroundColor = 'var(--brand-green-light)';
  summary.style.color = 'var(--brand-green)';
  summary.textContent = `Selected Duration: ${diffDays} Day${diffDays > 1 ? 's' : ''}`;
}

function handleReservationSubmit(e, toolId) {
  e.preventDefault();
  const pickup = document.getElementById('pickup-date').value;
  const returnDate = document.getElementById('return-date').value;
  const branch = document.getElementById('pickup-branch').value;

  if (new Date(returnDate) < new Date(pickup)) {
    alert('Return date must be on or after pickup date.');
    return;
  }

  const tools = getStoredTools();
  const tool = tools.find(t => t.id === toolId);
  if (!tool) return;

  const reservations = getStoredReservations();
  const newRes = {
    id: 'res-' + Math.floor(100 + Math.random() * 900),
    toolId: tool.id,
    toolName: tool.name,
    pickupDate: pickup,
    returnDate: returnDate,
    location: branch,
    status: 'Confirmed',
    createdDate: new Date().toISOString().split('T')[0]
  };

  reservations.unshift(newRes);
  saveStoredReservations(reservations);

  document.getElementById('reserve-tool-modal').classList.remove('active');

  showSuccessToast(`Reservation Request Confirmed! Reserved ${tool.name} from ${pickup} to ${returnDate} at ${branch}.`);
}

function showSuccessToast(message) {
  let toast = document.getElementById('global-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'global-toast';
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      inset-inline-end: 24px;
      background: var(--brand-green);
      color: #FFFFFF;
      padding: 16px 24px;
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-lg);
      z-index: 3000;
      font-weight: 600;
      max-width: 400px;
      animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<i class="bi bi-check-circle-fill" style="margin-inline-end: 8px;"></i> ${message}`;
  toast.style.display = 'block';

  setTimeout(() => {
    toast.style.display = 'none';
  }, 4000);
}

// --- Unique Section: Project Savings & Eco Impact Calculator ---
const PROJECT_PRESETS = {
  garden: {
    title: "Backyard Garden Bed & Landscaping",
    tools: ["Electric Rototiller", "Core Aerator", "Hedge Trimmer", "Pressure Washer"],
    buyCost: 640,
    co2: 48,
    space: 1.4
  },
  carpentry: {
    title: "DIY Dining Table & Woodworking",
    tools: ["18V Cordless Drill", "Circular Saw", "Orbital Sander", "Jigsaw"],
    buyCost: 480,
    co2: 36,
    space: 0.9
  },
  painting: {
    title: "Full Room Painting & Surface Prep",
    tools: ["HVLP Paint Sprayer", "Extension Ladder", "Heat Gun", "Drywall Scraper"],
    buyCost: 350,
    co2: 24,
    space: 0.7
  },
  plumbing: {
    title: "Home Pipe & Bathroom Upgrade",
    tools: ["Ratchet Pipe Threader", "Drain Snake", "PEX Crimper", "Angle Grinder"],
    buyCost: 520,
    co2: 40,
    space: 0.8
  }
};

function initCalculator() {
  const container = document.getElementById('project-calculator');
  if (!container) return;

  const buttons = container.querySelectorAll('.calc-project-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const presetKey = btn.getAttribute('data-preset');
      const data = PROJECT_PRESETS[presetKey] || PROJECT_PRESETS.garden;

      updateCalcDisplay(data);
    });
  });
}

// --- Home 2 Interactive Sections Logic ---
const MAINT_STEPS_DATA = {
  "1": {
    title: "1. Visual & Electrical Ground Testing",
    percent: 100,
    desc: "Every power tool cord, casing, battery latch, and power switch undergoes multi-point insulation testing before returning to shelf storage.",
    checklist: ["Zero fraying on 120V power cords", "Safety trigger switch auto-release verified", "Battery terminal contacts clean & corrosion-free"],
    image: "assets/images/20.png",
    badge: "100% Certified Safety Inspection"
  },
  "2": {
    title: "2. Ultrasonic Cleaning & Degreasing",
    percent: 100,
    desc: "Drill bits, saw blades, and rototiller tines are treated in bio-degradable solvent baths to remove resin, sap, and soil debris.",
    checklist: ["100% Non-toxic bio-wash solution used", "All motor ventilation louvers vacuumed", "Disinfected handles & rubber grips"],
    image: "assets/images/21.png",
    badge: "Bio-Wash Disinfected & Sanitized"
  },
  "3": {
    title: "3. Blade Sharpening & Laser Alignment",
    percent: 96,
    desc: "Circular saw blades, pruners, and mower blades are honed on diamond sharpening wheels to match factory cutting bevel angles.",
    checklist: ["Laser pitch alignment checked", "Blade guard spring tension verified", "Lubricated with food-grade machinery oil"],
    image: "assets/images/16.png",
    badge: "Diamond Precision Sharpened"
  },
  "4": {
    title: "4. Battery Capacity & Load Calibration",
    percent: 98,
    desc: "Lithium-ion batteries undergo full discharge/charge cycle testing to guarantee member work runs at maximum rated Ah capacity.",
    checklist: ["Minimum 95%+ cell capacity retention", "Rapid charger thermal cutoff tested", "Safety case latches inspected"],
    image: "assets/images/17.png",
    badge: "98% Capacity Cell Calibrated"
  }
};

const BRANCH_NODES_DATA = {
  northside: {
    title: "Northside Main Library & Tool Hub",
    address: "142 Workshop Way, Northside District",
    hours: "Monday – Saturday: 8:00 AM – 6:00 PM",
    inventory: "182 Tools Available Today",
    manager: "David Chen (Master Craftsman)",
    phone: "(555) 234-5678",
    specialty: "Heavy Woodworking, Stationary Saws, Landscaping Equipment"
  },
  eastside: {
    title: "Eastside Maker & Repair Workshop",
    address: "88 Maker Alley, Creative Quarter",
    hours: "Tuesday – Sunday: 9:00 AM – 7:00 PM",
    inventory: "145 Tools Available Today",
    manager: "Samantha Wright (Lead Technician)",
    phone: "(555) 345-6789",
    specialty: "Electronics, HVLP Painting, Plumbing & Pipe Threading"
  },
  westend: {
    title: "West End Station & Tool Depot",
    address: "304 Rail Depot Rd, West End Transit Hub",
    hours: "Wednesday – Monday: 8:00 AM – 5:00 PM",
    inventory: "160 Tools Available Today",
    manager: "Carlos Ruiz (Community Coordinator)",
    phone: "(555) 456-7890",
    specialty: "Outdoor & Expedition Kits, Auto Repair, Scaffolding & Ladders"
  }
};

function switchMaintStep(stepNum) {
  const stepStr = String(stepNum);
  const data = MAINT_STEPS_DATA[stepStr] || MAINT_STEPS_DATA["1"];

  const maintBtns = document.querySelectorAll('.maint-step-btn');
  maintBtns.forEach(btn => {
    if (btn.getAttribute('data-maint-step') === stepStr) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  const titleEl = document.getElementById('maint-title');
  const descEl = document.getElementById('maint-desc');
  const fillEl = document.getElementById('maint-progress-fill');
  const valEl = document.getElementById('maint-percent-val');
  const listEl = document.getElementById('maint-checklist');
  const imgEl = document.querySelector('.maint-media-img');
  const badgeEl = document.querySelector('.maint-media-badge');

  if (titleEl) titleEl.textContent = data.title;
  if (descEl) descEl.textContent = data.desc;
  if (fillEl) fillEl.style.width = data.percent + '%';
  if (valEl) valEl.textContent = data.percent + '%';
  if (imgEl && data.image) imgEl.src = data.image;
  if (badgeEl && data.badge) badgeEl.textContent = data.badge;

  if (listEl) {
    listEl.innerHTML = data.checklist.map(item => `
      <li style="display: flex; gap: 8px; align-items: center; font-size: 0.88rem;">
        <span style="color: var(--brand-green); font-weight: 800;">✓</span> ${item}
      </li>
    `).join('');
  }
}

function switchBranchNode(key) {
  const data = BRANCH_NODES_DATA[key] || BRANCH_NODES_DATA.northside;

  const branchNodes = document.querySelectorAll('.branch-node-item');
  branchNodes.forEach(node => {
    if (node.getAttribute('data-branch') === key) {
      node.classList.add('active');
    } else {
      node.classList.remove('active');
    }
  });

  const nameEl = document.getElementById('branch-detail-name');
  const addrEl = document.getElementById('branch-detail-addr');
  const hoursEl = document.getElementById('branch-detail-hours');
  const countEl = document.getElementById('branch-detail-count');
  const mgrEl = document.getElementById('branch-detail-mgr');
  const specEl = document.getElementById('branch-detail-spec');

  if (nameEl) nameEl.textContent = data.title;
  if (addrEl) addrEl.textContent = data.address;
  if (hoursEl) hoursEl.textContent = data.hours;
  if (countEl) countEl.textContent = data.inventory;
  if (mgrEl) mgrEl.textContent = data.manager + ' • ' + data.phone;
  if (specEl) specEl.textContent = data.specialty;
}

function initHome2Sections() {
  const maintBtns = document.querySelectorAll('.maint-step-btn');
  maintBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const stepNum = e.currentTarget.getAttribute('data-maint-step');
      switchMaintStep(stepNum);
    });
  });

  const branchNodes = document.querySelectorAll('.branch-node-item');
  branchNodes.forEach(node => {
    node.addEventListener('click', (e) => {
      const key = e.currentTarget.getAttribute('data-branch');
      switchBranchNode(key);
    });
  });
}

function handleEventRSVP(eventName, eventDate) {
  showSuccessToast(`RSVP Confirmed! You are registered for "${eventName}" on ${eventDate}. Check your email for workshop safety details.`);
}

function initFaqAccordion() {
  const faqHeaders = document.querySelectorAll('.faq-header');
  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const faqItem = header.parentElement;
      const isActive = faqItem.classList.contains('active');

      // Close all other active items
      document.querySelectorAll('.faq-item.active').forEach(item => {
        if (item !== faqItem) item.classList.remove('active');
      });

      // Toggle clicked item
      faqItem.classList.toggle('active', !isActive);
    });
  });
}

function initBackToTopButton() {
  const pathname = window.location.pathname.toLowerCase();
  if (pathname.includes('login.html') || pathname.includes('signup.html') || pathname.includes('dashboard.html')) {
    return; // Exclude login, signup, and dashboard pages
  }

  let backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) {
    backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'back-to-top';
    backToTopBtn.className = 'back-to-top-btn';
    backToTopBtn.setAttribute('title', 'Back to Top');
    backToTopBtn.setAttribute('aria-label', 'Back to Top');
    backToTopBtn.innerHTML = '<i class="bi bi-chevron-up"></i>';
    document.body.appendChild(backToTopBtn);
  }

  const checkScroll = () => {
    if (window.scrollY > 150) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', checkScroll, { passive: true });
  checkScroll();

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

