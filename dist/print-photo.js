const maxFileSize = 20_000_000;
const maxSide = 10_000;
const maxPixels = 60_000_000;
const previewSide = 960;

function photoType(bytes) {
  const matches = (offset, signature) => signature.every((value, index) => bytes[offset + index] === value);
  if (matches(0, [137, 80, 78, 71, 13, 10, 26, 10])) return 'image/png';
  if (matches(0, [255, 216, 255])) return 'image/jpeg';
  if (matches(0, [82, 73, 70, 70]) && matches(8, [87, 69, 66, 80])) return 'image/webp';
  return '';
}

export async function loadPrintPhoto(file) {
  if (file.size > maxFileSize) throw new Error('Файл больше 20 МБ. Выберите изображение меньшего размера.');
  const type = photoType(new Uint8Array(await file.slice(0, 12).arrayBuffer()));
  if (!type) throw new Error('Подойдут изображения в формате PNG, JPG или WebP.');

  const objectUrl = URL.createObjectURL(new Blob([file], { type }));
  try {
    const image = new Image();
    image.src = objectUrl;
    try {
      await image.decode();
    } catch {
      throw new Error('Не удалось открыть изображение. Попробуйте другой файл.');
    }
    const { naturalWidth: width, naturalHeight: height } = image;
    if (Math.max(width, height) > maxSide || width * height > maxPixels) {
      throw new Error('Уменьшите изображение до 10 000 пикселей по каждой стороне и 60 мегапикселей.');
    }

    // Keep a small raster preview without the original file or its metadata.
    const scale = Math.min(1, previewSide / Math.max(width, height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Не удалось подготовить фото для примерки.');
    context.imageSmoothingQuality = 'high';
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return { width, height, src: canvas.toDataURL('image/webp', 0.88) };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
