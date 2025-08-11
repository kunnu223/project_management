export const ROLES = {
  ADMIN: "admin",
  MANAGER: "projectManager",
  EMPLOYEE: "employee",
};

export const MENU_ITEMS = {
  [ROLES.ADMIN]: [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Projects", path: "/projects" },
    { name: "Resources", path: "/resources" },
    { name: "Tasks", path: "/tasks" },
  ],
  [ROLES.MANAGER]: [
    { name: "Dashboard", path: "/dashboard" },
    { name: "My Projects", path: "/projects" },
    { name: "Resources", path: "/resources" },
  ],
  [ROLES.EMPLOYEE]: [
    { name: "Dashboard", path: "/dashboard" },
    { name: "My Tasks", path: "/tasks" },
  ],
};
