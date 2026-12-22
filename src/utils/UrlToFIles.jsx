const getMimeTypeFromName = (name) => {
    if (name.endsWith(".png")) return "image/png";
    if (name.endsWith(".jpg") || name.endsWith(".jpeg")) return "image/jpeg";
    if (name.endsWith(".webp")) return "image/webp";
    return "image/jpeg";
};

export const urlToFile = async (url) => {
  const response = await fetch(url);
  const blob = await response.blob();
  const fileName = url.split("/").pop();
  return new File([blob], fileName, { type: blob.type });
};



// export const urlToFile = async (url, fileName) => {
//     const response = await fetch(url);
//     const blob = await response.blob();
//     return new File([blob], fileName, { type: blob.type });
// };


// export const urlToFile = async (rawUrl, fileName) => {
//     const url = rawUrl.replace(/\\/g, "/");
//     const response = await fetch(url, { mode: "cors" });
//     if (!response.ok) {
//         throw new Error("Failed to fetch file: " + url);
//     }
//     const blob = await response.blob();
//     return new File([blob], fileName, { type: blob.type });
// };
