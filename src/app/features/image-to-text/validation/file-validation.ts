export const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024;
export const ALLOWED_MIME_TYPES: readonly string[] = ['image/jpeg', 'image/png'];

/**
 * Returns an error message, or null if the file is valid
 * @param file Image file to validate
 * @returns Error message (string) or null if no issues found
 */
export function validateImageFile(file: File): string | null {
  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    return 'Only JPEG and PNG images are supported.';
  }
  if (file.size === 0) {
    return 'The selected file is empty.';
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return 'The image must be 2 MB or smaller.';
  }
  return null;
}
