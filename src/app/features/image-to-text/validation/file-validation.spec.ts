import { validateImageFile, MAX_FILE_SIZE_BYTES } from './file-validation';

describe('validateImageFile', () => {
  const make = (type: string, size = 10) => new File([new Uint8Array(size)], 'test', { type });

  it('accepts JPEG and PNG', () => {
    expect(validateImageFile(make('image/jpeg'))).toBeNull();
    expect(validateImageFile(make('image/png'))).toBeNull();
  });

  it('rejects other types', () => {
    expect(validateImageFile(make('image/gif'))).not.toBeNull();
  });

  it('rejects empty files', () => {
    expect(validateImageFile(make('image/png', 0))).not.toBeNull();
  });

  it('accepts exactly 2 MB and rejects anything larger', () => {
    expect(validateImageFile(make('image/png', MAX_FILE_SIZE_BYTES))).toBeNull();
    expect(validateImageFile(make('image/png', MAX_FILE_SIZE_BYTES + 1))).not.toBeNull();
  });
});
