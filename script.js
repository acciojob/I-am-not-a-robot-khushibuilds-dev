//your code here
const imageClasses = ['img1', 'img2', 'img3', 'img4', 'img5'];
const imageContainer = document.getElementById('image-container');
const resetBtn = document.getElementById('reset');
const verifyBtn = document.getElementById('verify');
const para = document.getElementById('para');
const heading = document.getElementById('h');

let selectedImages = [];

// 1. 5 unique + 1 random duplicate image ko shuffle karke render karein
function renderImages() {
  imageContainer.innerHTML = '';
  selectedImages = [];
  para.textContent = '';
  resetBtn.style.display = 'none';
  verifyBtn.style.display = 'none';
  heading.textContent = 'Please click on the identical tiles to verify that you are not a robot.';

  // Random duplicate class chunein
  const randomIndex = Math.floor(Math.random() * imageClasses.length);
  const duplicateClass = imageClasses[randomIndex];

  // Total 6 images ka array banayein aur shuffle karein
  const allImages = [...imageClasses, duplicateClass];
  allImages.sort(() => Math.random() - 0.5);

  allImages.forEach((imgClass, index) => {
    const img = document.createElement('img');
    img.classList.add(imgClass);
    img.dataset.class = imgClass;
    img.dataset.index = index;

    img.addEventListener('click', () => handleImageClick(img));
    imageContainer.appendChild(img);
  });
}

// 2. Image click behavior aur states handle karein
function handleImageClick(img) {
  // Agar image pehle se selected hai (double click), toh ignore karein
  if (selectedImages.includes(img)) {
    return;
  }

  // Agar 2 se zyada images par click ho, toh verify button hide karein aur selection track karein
  img.classList.add('selected');
  selectedImages.push(img);

  // State 2: Kam se kam ek tile click hone par Reset button dikhayein
  if (selectedImages.length >= 1) {
    resetBtn.style.display = 'inline-block';
  }

  // State 3: Sirf exact 2 tiles click hone par hi Verify button dikhayein
  if (selectedImages.length === 2) {
    verifyBtn.style.display = 'inline-block';
  } else {
    verifyBtn.style.display = 'none';
  }
}

// 3. Reset button click: State 1 par wapas jayein
resetBtn.addEventListener('click', () => {
  selectedImages.forEach((img) => img.classList.remove('selected'));
  selectedImages = [];
  resetBtn.style.display = 'none';
  verifyBtn.style.display = 'none';
  para.textContent = '';
});

// 4. Verify button click: Identical check aur result message (State 4)
verifyBtn.addEventListener('click', () => {
  verifyBtn.style.display = 'none';

  if (selectedImages.length === 2) {
    const [firstImg, secondImg] = selectedImages;
    if (firstImg.dataset.class === secondImg.dataset.class) {
      para.textContent = 'You are a human. Congratulations!';
    } else {
      para.textContent = "We can't verify you as a human. You selected the non-identical tiles.";
    }
  }
});

// Page load par images initialize karein
renderImages();
