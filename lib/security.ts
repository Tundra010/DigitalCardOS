export function verifyAccess(user: any, record: any) {
  if (!record) return false;

  if (user?.publicMetadata?.role === "admin") return true;
  if (record.user_id && record.user_id === user?.id) return true;
  if (user?.publicMetadata?.orgId && record.org_id === user.publicMetadata.orgId) return true;

  return false;
}
