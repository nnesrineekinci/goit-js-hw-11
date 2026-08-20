export function createGallery(images) {
  return images
    .map(
      image => `
        <li class="gallery-item">
          <a
            class="gallery-link"
            href="${image.largeImageURL}"
          >
            <img
              class="gallery-image"
              src="${image.webformatURL}"
              alt="${image.tags}"
            />
          </a>

          <div class="info">
            <p><b>Likes</b><span>${image.likes}</span></p>
            <p><b>Views</b><span>${image.views}</span></p>
            <p><b>Comments</b><span>${image.comments}</span></p>
            <p><b>Downloads</b><span>${image.downloads}</span></p>
          </div>
        </li>
      `
    )
    .join('');
}