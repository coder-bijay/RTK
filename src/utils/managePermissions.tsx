type PermissionItem = {
  id: string;
  tags: string[];
  action:
    | "create"
    | "read"
    | "edit"
    | "update"
    | "upload"
    | "delete"
    | "accept"
    | "allow"
    | "block"
    | "decline"
    | "disable"
    | "enable"
    | "export"
    | "import"
    | "link"
    | "reset"
    | "revoke"
    | "schedule"
    | "search"
    | "select"
    | "send"
    | "unblock"
    | "upsert"
    | string;
  active: boolean;
  fields: string[];
  subject: string;
  description: string | null;
};

type PermissionsData = Record<string, PermissionItem[]>;

type ActionPermission = {
  value: boolean;
  id: string;
  tags: string[];
  fields: string[];
  description: string | null;
};

type ModulePermissions = Record<string, ActionPermission> & {
  hasPerm?: boolean;
};

type FormattedPermissions = Record<string, ModulePermissions>;

export const manipulatePermissions = (
  data: PermissionsData,
): FormattedPermissions => {
  const formattedPermissions: FormattedPermissions = {};

  for (const moduleName in data) {
    const permissions = data[moduleName];

    formattedPermissions[moduleName] = {};

    permissions?.forEach((permission) => {
      const actionName = permission.action;

      formattedPermissions[moduleName][actionName] = {
        value: permission.active,
        id: permission.id,
        tags: permission.tags,
        fields: permission.fields,
        description: permission.description,
      };
    });

    // Add hasPerm
    formattedPermissions[moduleName].hasPerm = Object.values(
      formattedPermissions[moduleName],
    ).some(
      (perm) =>
        typeof perm === "object" &&
        perm !== null &&
        "value" in perm &&
        perm.value,
    );
  }

  return formattedPermissions;
};
