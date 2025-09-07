const imageInput = document.getElementById('imageInput');
const sidebar = document.getElementById('sidebar');
const mainImage = document.getElementById('main-image');

let currentZoom = 1;
let currentRotation = 0;
let images = [];
let selectedIndex = -1;

imageInput.addEventListener('change', (e) => {
  sidebar.innerHTML = '';  // Clear previous thumbnails
  images = [];
  selectedIndex = -1;
  currentZoom = 1;
  currentRotation = 0;
  mainImage.src = '';
  mainImage.style.transform = 'none';

  const files = e.target.files;
  if (files.length === 0) {
    mainImage.alt = 'No Image Loaded';
    return;
  }

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    if (!file.type.startsWith('image/')) continue;

    const reader = new FileReader();
    reader.onload = function(event) {
      const imgSrc = event.target.result;
      images.push(imgSrc);

      // Create thumbnail image element
      const thumb = document.createElement('img');
      thumb.src = imgSrc;
      thumb.alt = `Image ${i + 1}`;
      thumb.addEventListener('click', () => {
        selectImage(i);
      });

      sidebar.appendChild(thumb);

      // If first image, select it automatically
      if (images.length === 1) {
        selectImage(0);
      }
    };
    reader.readAsDataURL(file);
  }
});

function selectImage(index) {
  selectedIndex = index;
  mainImage.src = images[index];
  mainImage.alt = `Image ${index + 1}`;
  currentZoom = 1;
  currentRotation = 0;
  mainImage.style.transform = 'none';

  // Update sidebar thumbnails border
  Array.from(sidebar.children).forEach((img, idx) => {
    if (idx === index) img.classList.add('selected');
    else img.classList.remove('selected');
  });
}

function zoomIn() {
  if (selectedIndex === -1) return;
  currentZoom += 0.1;
  applyTransform();
}

function zoomOut() {
  if (selectedIndex === -1) return;
  currentZoom = Math.max(0.1, currentZoom - 0.1);
  applyTransform();
}

function rotateLeft() {
  if (selectedIndex === -1) return;
  currentRotation -= 90;
  applyTransform();
}

function rotateRight() {
  if (selectedIndex === -1) return;
  currentRotation += 90;
  applyTransform();
}

function resetImage() {
  if (selectedIndex === -1) return;
  currentZoom = 1;
  currentRotation = 0;
  applyTransform();
}

function applyTransform() {
  mainImage.style.transform = `scale(${currentZoom}) rotate(${currentRotation}deg)`;
}
