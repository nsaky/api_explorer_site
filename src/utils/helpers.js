/**
 * Capitalizes the first letter of a string.
 * @param {string} string 
 * @returns {string}
 */
export const capitalize = (string) => {
  if (!string) return '';
  return string.charAt(0).toUpperCase() + string.slice(1);
};

/**
 * Capitalizes every word in a string (e.g., "golden retriever" -> "Golden Retriever")
 * @param {string} string 
 * @returns {string}
 */
export const capitalizeWords = (string) => {
  if (!string) return '';
  return string.split(' ').map(capitalize).join(' ');
};

/**
 * Extracts breed name from Dog CEO API image URL
 * @param {string} url 
 * @returns {string}
 */
export const extractBreedFromUrl = (url) => {
  try {
    // URL format: https://images.dog.ceo/breeds/hound-english/n02089973_1132.jpg
    const parts = url.split('/');
    const breedPart = parts[parts.indexOf('breeds') + 1];
    // Handle complex names like 'hound-english' -> 'english hound' or just capitalize
    return breedPart.split('-').reverse().map(capitalize).join(' ');
  } catch (e) {
    return 'Unknown Breed';
  }
};
