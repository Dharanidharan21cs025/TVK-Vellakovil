import imageCompression from 'browser-image-compression';

export interface CompressionResult {
  file: File;
  dataUrl: string;
  originalSizeBytes: number;
  compressedSizeBytes: number;
  originalSizeFormatted: string;
  compressedSizeFormatted: string;
  savedPercent: number;
}

export function formatBytes(bytes: number, decimals = 1): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

/**
 * Automatically compress an uploaded image file (PNG, JPG, WEBP)
 * to a target size (default <= 300KB) while maintaining high visual quality.
 */
export async function compressUploadedFile(
  file: File,
  targetMaxSizeMB = 0.35,
  maxWidthOrHeight = 1280
): Promise<CompressionResult> {
  const originalSizeBytes = file.size;
  const originalSizeFormatted = formatBytes(originalSizeBytes);

  // If it's a PDF or non-image document, read as DataURL directly
  if (file.type === 'application/pdf' || !file.type.startsWith('image/')) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        resolve({
          file,
          dataUrl: reader.result as string,
          originalSizeBytes,
          compressedSizeBytes: originalSizeBytes,
          originalSizeFormatted,
          compressedSizeFormatted: originalSizeFormatted,
          savedPercent: 0,
        });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // Options for browser-image-compression
  const options = {
    maxSizeMB: targetMaxSizeMB,
    maxWidthOrHeight,
    useWebWorker: true,
    fileType: 'image/jpeg',
    initialQuality: 0.85,
  };

  try {
    let compressedFile: File;
    try {
      compressedFile = await imageCompression(file, options);
    } catch {
      // Fallback: If web worker fails, try without web worker
      compressedFile = await imageCompression(file, { ...options, useWebWorker: false });
    }

    const compressedSizeBytes = compressedFile.size;
    const compressedSizeFormatted = formatBytes(compressedSizeBytes);
    const savedPercent = Math.max(
      0,
      Math.round(((originalSizeBytes - compressedSizeBytes) / originalSizeBytes) * 100)
    );

    const dataUrl = await imageCompression.getDataUrlFromFile(compressedFile);

    return {
      file: compressedFile,
      dataUrl,
      originalSizeBytes,
      compressedSizeBytes,
      originalSizeFormatted,
      compressedSizeFormatted,
      savedPercent,
    };
  } catch (error) {
    console.warn('Compression fallback to FileReader:', error);
    // Absolute fallback
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        resolve({
          file,
          dataUrl: reader.result as string,
          originalSizeBytes,
          compressedSizeBytes: originalSizeBytes,
          originalSizeFormatted,
          compressedSizeFormatted: originalSizeFormatted,
          savedPercent: 0,
        });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
}
