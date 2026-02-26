// HR Dashboard - Vanilla JavaScript

// Employee Data
const employees = [
  {
    id: 1,
    name: "Ethan Lee",
    role: "IT Specialist",
    department: "IT",
    avatar: "./images/Ellipse 324.png",
    icon: "./images/Badges.png",
    skills: 4,
  },
  {
    id: 2,
    name: "Emily Baker",
    role: "Marketing Manager",
    department: "Marketing",
    avatar: "./images/Ellipse 324 (1).png",
    icon: "./images/Badges (1).png",
    skills: 4,
  },
  {
    id: 3,
    name: "Micheal Shaun",
    role: "Sales Director",
    department: "Sales",
    avatar: "./images/Ellipse 324 (2).png",
    icon: "./images/Badges (2).png",
    skills: 4,
  },
  {
    id: 4,
    name: "Liam Carter",
    role: "Product Designer",
    department: "Design",
    avatar: "./images/Ellipse 324 (3).png",
    icon: "./images/Badges (3).png",
    skills: 4,
  },
  {
    id: 5,
    name: "Grace Kim",
    role: "Customer Lead",
    department: "Support",
    avatar: "./images/Ellipse 324 (4).png",
    icon: "./images/Badges (4).png",
    skills: 4,
  },
  {
    id: 6,
    name: "Noah Williams",
    role: "Finance Head",
    department: "Finance",
    avatar: "./images/Ellipse 324 (5).png",
    icon: "./images/Badges (5).png",
    skills: 4,
  },
  {
    id: 7,
    name: "Isabella Rossi",
    role: "Operations Manager",
    department: "Operations",
    avatar: "./images/Ellipse 324 (6).png",
    icon: "./images/Badges (6).png",
    skills: 4,
  },
  {
    id: 8,
    name: "Ava Thompson",
    role: "HR Executive",
    department: "HR",
    avatar: "./images/Ellipse 324 (7).png",
    icon: "./images/Badges (7).png",
    skills: 4,
  },
  {
    id: 9,
    name: "James Wilson",
    role: "Developer",
    department: "IT",
    avatar: "./images/Ellipse 324 (2).png",
    icon: "./images/Badges (2).png",
    skills: 4,
  },
  {
    id: 10,
    name: "Sarah Johnson",
    role: "Project Manager",
    department: "Management",
    avatar: "./images/Ellipse 324 (3).png",
    icon: "./images/Badges (3).png",
    skills: 4,
  },
  {
    id: 11,
    name: "David Chen",
    role: "Data Analyst",
    department: "Analytics",
    avatar: "./images/Ellipse 324 (5).png",
    icon: "./images/Badges (5).png",
    skills: 4,
  },
  {
    id: 12,
    name: "Emma Davis",
    role: "Content Strategist",
    department: "Marketing",
    avatar: "./images/Ellipse 324 (6).png",
    icon: "./images/Badges (6).png",
    skills: 4,
  },
];

function toggleDropdown(id) {
    const dropdown = document.getElementById(id);

    if (dropdown.classList.contains("max-h-0")) {
      dropdown.classList.remove("max-h-0", "opacity-100");
      dropdown.classList.add("max-h-40", "opacity-100");
    } else {
      dropdown.classList.remove("max-h-40", "opacity-100");
      dropdown.classList.add("max-h-0", "opacity-100");
    }
  }

// DOM Elements
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const openSidebarBtn = document.getElementById("openSidebarBtn");
const closeSidebarBtn = document.getElementById("closeSidebarBtn");
const employeeGrid = document.getElementById("employeeGrid");
const searchInput = document.getElementById("searchInput");
const toggleViewBtn = document.getElementById("toggleViewBtn");
const timeDisplay = document.getElementById("timeDisplay");

// State
let sidebarOpen = true;
let viewMode = "grid";
let filteredEmployees = [...employees];

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  renderEmployees();
  setupEventListeners();
  updateTime();
  setInterval(updateTime, 1000);
});

// Setup Event Listeners
function setupEventListeners() {
  // Sidebar toggle
  openSidebarBtn.addEventListener("click", openSidebar);
  closeSidebarBtn.addEventListener("click", closeSidebar);
  sidebarOverlay.addEventListener("click", closeSidebar);

  // Search functionality
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    filteredEmployees = employees.filter(
      (emp) =>
        emp.name.toLowerCase().includes(query) ||
        emp.role.toLowerCase().includes(query) ||
        emp.department.toLowerCase().includes(query),
    );
    renderEmployees();
  });

  // View toggle
  toggleViewBtn.addEventListener("click", toggleView);

  // Responsive sidebar handling
  window.addEventListener("resize", handleResize);
}

// Sidebar Functions
function openSidebar() {
  sidebarOpen = true;
  sidebar.classList.remove("closed", "collapsed");
  sidebar.classList.add("open");
  sidebarOverlay.classList.add("visible");
}

function closeSidebar() {
  if (window.innerWidth >= 768) {
    // on desktop, toggle between collapsed and open
    if (sidebar.classList.contains("collapsed")) {
      // currently collapsed -> open it back up
      openSidebar();
    } else {
      // collapse to icons-only
      sidebar.classList.add("collapsed");
      sidebar.classList.remove("open", "closed");
      sidebarOpen = false;
    }
  } else {
    // on mobile, fully close the sidebar
    sidebar.classList.add("closed");
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("visible");
    sidebarOpen = false;
  }

  updateBodyScroll();
}

function handleResize() {
  if (window.innerWidth >= 768) {
    sidebarOverlay.classList.remove("visible");
    document.body.style.overflow = "auto";
    // ensure sidebar is visible and not the mobile-closed variant
    sidebar.classList.remove("closed");
    sidebar.classList.add("open");
  } else {
    // on small screens ensure we don't keep a desktop collapsed state
    sidebar.classList.remove("collapsed");
  }
}

// View Toggle
function toggleView() {
  viewMode = viewMode === "grid" ? "list" : "grid";
  renderEmployees();
}

// Render Employees
function renderEmployees() {
  employeeGrid.innerHTML = "";

  if (filteredEmployees.length === 0) {
    employeeGrid.innerHTML = `
            <div class="empty-state col-span-full">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 12H9m6 0a6 6 0 11-12 0 6 6 0 0112 0z"></path>
                </svg>
                <p>No employees found</p>
            </div>
        `;
    return;
  }

  filteredEmployees.forEach((employee, index) => {
    const card = createEmployeeCard(employee);
    card.style.animationDelay = `${index * 0.05}s`;
    employeeGrid.appendChild(card);
  });
}

// Create Employee Card
function createEmployeeCard(employee) {
  const card = document.createElement("div");
  card.className = "employee-card";

  const skillDots = createSkillDots(employee.skills);

  card.innerHTML = `
        <div class="p-6 flex flex-col items-center text-center border ">
            <!-- Avatar -->
            <div class="relative mb-4">
                <img
                    src="${employee.avatar}"
                    alt="${employee.name}"
                    class="employee-avatar w-[133px] h-[133px]"
                    onerror="this.src='https://via.placeholder.com/150?text=${employee.name.split(" ")[0]}'"
                />
                <!-- Badge Icon -->
    ${
      employee.icon
        ? `
    <img
        src="${employee.icon}"
        alt="badge"
        class="absolute bottom-0 right-0 w-[48px] h-[48px]"
    />
    `
        : ""
    }
            </div>

            <!-- Name -->
            <h3 class="text-lg font-semibold text-gray-800 mb-1">
                ${employee.name}
            </h3>

            <!-- Role -->
            <p class="text-[14px] text-[#947550] font-medium mb-1">
                ${employee.role}
            </p>

            <!-- Skill Dots -->
            <div class="flex gap-1 text-[10px]">
                ${skillDots}
            </div>
        </div>
    `;

  // Add hover effects
  // card.addEventListener('mouseenter', () => {
  //     card.style.transform = 'translateY(-4px)';
  // });

  // card.addEventListener('mouseleave', () => {
  //     card.style.transform = 'translateY(0)';
  // });

  return card;
}

// Create Skill Dots
function createSkillDots(count) {
  const colors = ["filled-1", "filled-2", "filled-3", "filled-4"];
  let dots = "";

  for (let i = 0; i < 4; i++) {
    const className = i < count ? `skill-dot ${colors[i]}` : "skill-dot empty";
    dots += `<div class="${className}" title="Skill ${i + 1}"></div>`;
  }

  return dots;
}

// Update Time
function updateTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  timeDisplay.textContent = `${hours}:${minutes}:${seconds}`;
}

// Navigation Item Click Handlers
document.querySelectorAll(".nav-item").forEach((item, index) => {
  item.addEventListener("click", () => {
    // Remove active class from all items
    document
      .querySelectorAll(".nav-item")
      .forEach((i) => i.classList.remove("active-nav"));
    // Add active class to clicked item
    item.classList.add("active-nav");

    // Close sidebar on mobile after selection
    if (window.innerWidth < 768) {
      closeSidebar();
    }
  });
});

// Set initial active nav item
document.querySelectorAll(".nav-item")[2].classList.add("active-nav");

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // Ctrl/Cmd + K to focus search
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    searchInput.focus();
  }

  // Escape to close sidebar on mobile
  if (e.key === "Escape" && window.innerWidth < 768 && sidebarOpen) {
    closeSidebar();
  }
});

// Pagination
document.getElementById("rowsPerPage").addEventListener("change", (e) => {
  console.log("Rows per page changed to:", e.target.value);
  // Add pagination logic here if needed
});

// Prevent body scroll when sidebar is open on mobile
function updateBodyScroll() {
  if (window.innerWidth < 768 && sidebarOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }
}

// Update body scroll on sidebar toggle
const originalOpenSidebar = openSidebar;
const originalCloseSidebar = closeSidebar;

window.openSidebar = function () {
  originalOpenSidebar();
  updateBodyScroll();
};

window.closeSidebar = function () {
  originalCloseSidebar();
  updateBodyScroll();
};

// Initial setup
updateBodyScroll();
