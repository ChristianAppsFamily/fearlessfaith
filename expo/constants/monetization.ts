export const PRO_UPGRADE_PRODUCT_ID =
  "com.christianappempire.fearlessfaith.removeads";

export const PRO_UPGRADE_PRODUCT_IDS = [PRO_UPGRADE_PRODUCT_ID] as const;

export const PRO_ENTITLEMENT_STORAGE_KEY = "@fearlessfaith/pro_entitlement";

export function isProProductId(productId: string): boolean {
  return (PRO_UPGRADE_PRODUCT_IDS as readonly string[]).includes(productId);
}
