/**
 * Qtonz Control Center permission model.
 * Roles give a base set of capabilities; `extraPermissions` on a user can add grants
 * (e.g. an EDITOR allowed to manage inquiries). Every server action / route handler must
 * call `can()` / `assertCan()` — hiding UI is never the security boundary.
 */
export type Role = "SUPER_ADMIN" | "EDITOR" | "AUTHOR";
export type Grant = "INQUIRIES_MANAGE" | "MEDIA_MANAGE" | "BLOG_PUBLISH";

export type Capability =
  | "content.manage" // products, partners, infrastructure, culture, leadership, journey, locations
  | "blog.create"
  | "blog.editAny"
  | "blog.publish"
  | "blog.taxonomy" // categories & tags
  | "media.upload"
  | "media.manage" // edit/delete any asset
  | "inquiries.manage"
  | "settings.manage"
  | "users.manage"
  | "audit.view";

export interface PermissionSubject {
  id: string;
  role: Role;
  extraPermissions?: readonly Grant[];
  isActive?: boolean;
}

const ROLE_CAPABILITIES: Record<Role, readonly Capability[]> = {
  SUPER_ADMIN: [
    "content.manage",
    "blog.create",
    "blog.editAny",
    "blog.publish",
    "blog.taxonomy",
    "media.upload",
    "media.manage",
    "inquiries.manage",
    "settings.manage",
    "users.manage",
    "audit.view",
  ],
  EDITOR: [
    "content.manage",
    "blog.create",
    "blog.editAny",
    "blog.publish",
    "blog.taxonomy",
    "media.upload",
    "media.manage",
  ],
  AUTHOR: ["blog.create", "media.upload"],
};

const GRANT_CAPABILITIES: Record<Grant, readonly Capability[]> = {
  INQUIRIES_MANAGE: ["inquiries.manage"],
  MEDIA_MANAGE: ["media.manage"],
  BLOG_PUBLISH: ["blog.publish"],
};

export function capabilitiesOf(user: PermissionSubject): Set<Capability> {
  if (user.isActive === false) return new Set();
  const caps = new Set<Capability>(ROLE_CAPABILITIES[user.role] ?? []);
  for (const g of user.extraPermissions ?? []) for (const c of GRANT_CAPABILITIES[g] ?? []) caps.add(c);
  return caps;
}

export function can(user: PermissionSubject | null | undefined, capability: Capability): boolean {
  return !!user && capabilitiesOf(user).has(capability);
}

export class ForbiddenError extends Error {
  constructor(capability: string) {
    super(`Forbidden: missing capability "${capability}"`);
    this.name = "ForbiddenError";
  }
}

export function assertCan(
  user: PermissionSubject | null | undefined,
  capability: Capability,
): asserts user is PermissionSubject {
  if (!can(user, capability)) throw new ForbiddenError(capability);
}

/** Authors may edit only their own posts, and never once published (unless they can publish). */
export function canEditPost(
  user: PermissionSubject | null | undefined,
  post: { authorId: string | null; status: string },
): boolean {
  if (!user) return false;
  if (can(user, "blog.editAny")) return true;
  if (!can(user, "blog.create") || post.authorId !== user.id) return false;
  return can(user, "blog.publish") || ["DRAFT", "IN_REVIEW"].includes(post.status);
}

/** Target status an author's "publish" request is downgraded to when they lack blog.publish. */
export function resolveRequestedPostStatus(user: PermissionSubject, requested: string): string {
  if (can(user, "blog.publish")) return requested;
  return requested === "DRAFT" ? "DRAFT" : "IN_REVIEW";
}

/** Only super admins may grant SUPER_ADMIN, and nobody may demote/deactivate themselves. */
export function canAssignRole(actor: PermissionSubject, targetId: string, newRole: Role): boolean {
  if (!can(actor, "users.manage")) return false;
  if (actor.id === targetId && newRole !== actor.role) return false;
  return true;
}
