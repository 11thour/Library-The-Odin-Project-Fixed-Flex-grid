function openFlexContainer() {
  var flexContainer = document.getElementById("flex-container");
  flexContainer.showModal();
}

function closeFlexContainer() {
  var flexContainer = document.getElementById("flex-container");
  flexContainer.close();
}

// Click outside of dialog "flex-container" closes box
document.getElementById("flex-container").addEventListener("click", function (event) {
  if (event.target == document.getElementById("flex-container")) {
    closeFlexContainer();
  }
});

// Remove flex-grid modal and handle toggle button clicks
document.querySelector('.flex-grid-container').addEventListener('click', (event) => {
  const target = event.target;

  if (target.classList.contains('remove-button')) {
    target.closest('.flex-grid').remove();
  } else if (target.classList.contains('toggle-button')) {
    event.stopPropagation(); // Prevent event bubbling
    event.preventDefault(); // Prevent default browser behavior

    const toggleId = target.dataset.toggleId;
    const checkbox = document.querySelector(`[data-toggle-id="${toggleId}"]`);
    checkbox.checked = !checkbox.checked;
  }
});

// Close after submit
const submitButton = document.querySelector('input[type="submit"]');

submitButton.addEventListener('click', function () {
  const flexContainer = document.querySelector('#flex-container');
  flexContainer.close();
});

//////// Title, Author, & Pages ////////////////
async function submitForm(event) {
  event.preventDefault(); // Prevent default form submission

  // Get form data
  const formData = new FormData(event.target);

  // Basic validation
  if (!formData.get('title') || !formData.get('author') || !formData.get('pages')) {
    alert('Complete - Title, Author, & Pages.');
    return;
  }

  try {
    // Get the state of the toggle button in the flex-container
    const originalReadCheckbox = document.getElementById('read');
    const isRead = originalReadCheckbox.checked;

    // Assuming successful submission, clone and append flex-grid
    const flexGridTemplate = document.querySelector('.flex-grid');
    const newFlexGrid = flexGridTemplate.cloneNode(true);

    // Generate a unique ID for the new toggle button (Good practice, keep this!)
    const newToggleId = `toggle-${Date.now()}`;

    // Target the correct element for T-B-C (adjust selector as needed)
    // NOTE: This line seems incorrect/redundant for the desired structure, 
    // but I'm keeping it close to your original intent if needed:
    const newTBCCell = newFlexGrid.querySelector('.flex-grid .col:first-child');
    if (newTBCCell) {
        newTBCCell.classList.add('T-B-C'); 
    }

    const newTitleDisplay = newFlexGrid.querySelector('#title-display');
    const newAuthorDisplay = newFlexGrid.querySelector('#author-display');
    const newPagesDisplay = newFlexGrid.querySelector('#pages-display');
    const newReadCheckbox = newFlexGrid.querySelector('#read2'); 

    // Update the data-toggle-id attributes for the new checkbox and toggle button
    newReadCheckbox.dataset.toggleId = newToggleId;
    // Assuming the toggle button is the element immediately following the checkbox
    const newToggleButton = newReadCheckbox.nextElementSibling;
    if (newToggleButton) {
        newToggleButton.dataset.toggleId = newToggleId;
    }


    newTitleDisplay.textContent = formData.get('title');
    newAuthorDisplay.textContent = formData.get('author');
    newPagesDisplay.textContent = formData.get('pages');
    newReadCheckbox.checked = isRead; // Set the checkbox state based on the original checkbox

    // Set display to 'flex' and remove the 'style="display: none;"' attribute from the cloned element
    newFlexGrid.style.display = 'flex'; 
    newFlexGrid.removeAttribute('style'); // Use the CSS rules instead of inline styles

    // Append the new flex-grid to the container
    document.querySelector('.flex-grid-container').appendChild(newFlexGrid);

    // Reset the form if needed: event.target.reset();

  } catch (error) {
    console.error('Error submitting form:', error);
  }
}
