// Server-only switch. Restart dev or rebuild after changing the setting.
import "server-only";

export const privatePreview = process.env.PRIVATE_PREVIEW === "1";
