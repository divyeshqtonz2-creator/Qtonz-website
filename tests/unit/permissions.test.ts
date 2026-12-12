import { describe, expect, it } from "vitest";
import {
  assertCan,
  can,
  canAssignRole,
  canEditPost,
  resolveRequestedPostStatus,
  type PermissionSubject,
} from "@/lib/permissions";

const sa: PermissionSubject = { id: "sa", role: "SUPER_ADMIN" };
const editor: PermissionSubject = { id: "ed", role: "EDITOR" };
const author: PermissionSubject = { id: "au", role: "AUTHOR" };

describe("role capabilities", () => {
  it("super admin can do everything", () => {
    for (const c of ["users.manage", "settings.manage", "audit.view", "inquiries.manage", "content.manage"] as const)
      expect(can(sa, c)).toBe(true);
  });
  it("editor manages content but not users/settings/inquiries by default", () => {
    expect(can(editor, "content.manage")).toBe(true);
    expect(can(editor, "blog.publish")).toBe(true);
    expect(can(editor, "users.manage")).toBe(false);
    expect(can(editor, "settings.manage")).toBe(false);
    expect(can(editor, "inquiries.manage")).toBe(false);
  });
  it("editor can be granted inquiries", () => {
    expect(can({ ...editor, extraPermissions: ["INQUIRIES_MANAGE"] }, "inquiries.manage")).toBe(true);
  });
  it("author can only create posts and upload media", () => {
    expect(can(author, "blog.create")).toBe(true);
    expect(can(author, "media.upload")).toBe(true);
    expect(can(author, "blog.publish")).toBe(false);
    expect(can(author, "content.manage")).toBe(false);
    expect(can(author, "media.manage")).toBe(false);
  });
  it("inactive and missing users have no capabilities", () => {
    expect(can({ ...sa, isActive: false }, "content.manage")).toBe(false);
    expect(can(null, "blog.create")).toBe(false);
    expect(() => assertCan(author, "users.manage")).toThrow(/Forbidden/);
  });
});

describe("post editing rules", () => {
  it("authors edit only their own unpublished posts", () => {
    expect(canEditPost(author, { authorId: "au", status: "DRAFT" })).toBe(true);
    expect(canEditPost(author, { authorId: "au", status: "IN_REVIEW" })).toBe(true);
    expect(canEditPost(author, { authorId: "au", status: "PUBLISHED" })).toBe(false);
    expect(canEditPost(author, { authorId: "other", status: "DRAFT" })).toBe(false);
    expect(canEditPost(editor, { authorId: "other", status: "PUBLISHED" })).toBe(true);
  });
  it("author publish requests become review submissions", () => {
    expect(resolveRequestedPostStatus(author, "PUBLISHED")).toBe("IN_REVIEW");
    expect(resolveRequestedPostStatus(author, "SCHEDULED")).toBe("IN_REVIEW");
    expect(resolveRequestedPostStatus(author, "DRAFT")).toBe("DRAFT");
    expect(resolveRequestedPostStatus(editor, "SCHEDULED")).toBe("SCHEDULED");
  });
});

describe("user management", () => {
  it("prevents self role change and non-admin assignment", () => {
    expect(canAssignRole(sa, "sa", "EDITOR")).toBe(false);
    expect(canAssignRole(sa, "ed", "SUPER_ADMIN")).toBe(true);
    expect(canAssignRole(editor, "au", "EDITOR")).toBe(false);
  });
});
