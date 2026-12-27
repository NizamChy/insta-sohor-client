// A phone photo is several megabytes; an avatar needs a few dozen kilobytes.
export async function compressImage(file: File, max = 600): Promise<Blob> {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Could not read this photo"))),
      "image/jpeg",
      0.85,
    ),
  );
}
