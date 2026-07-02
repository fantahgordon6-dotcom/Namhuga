const yearSpan = document.getElementById('year');
const menuButton = document.querySelector('.mobile-toggle');
const header = document.querySelector('.site-header');
const parentApplicationForm = document.getElementById('parentApplicationForm');
const formMessage = document.getElementById('formMessage');
const fileUploadZone = document.getElementById('fileUploadZone');
const fileUploadInput = document.getElementById('documentUpload');
const uploadedFilesList = document.getElementById('uploadedFilesList');

// Store uploaded files
let uploadedFiles = [];

// Set current year
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Mobile menu toggle
if (menuButton && header) {
  menuButton.addEventListener('click', () => {
    header.classList.toggle('open');
  });
}

// =====================
// FILE UPLOAD HANDLERS
// =====================

// Handle file upload zone click
if (fileUploadZone && fileUploadInput) {
  fileUploadZone.addEventListener('click', () => {
    fileUploadInput.click();
  });

  // Handle file input change
  fileUploadInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
  });

  // Handle drag and drop
  fileUploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    fileUploadZone.classList.add('dragover');
  });

  fileUploadZone.addEventListener('dragleave', () => {
    fileUploadZone.classList.remove('dragover');
  });

  fileUploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    fileUploadZone.classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
  });
}

// Process selected or dropped files
function handleFiles(files) {
  const maxFileSize = 5 * 1024 * 1024; // 5MB
  const allowedExtensions = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png'];

  Array.from(files).forEach((file) => {
    // Validate file size
    if (file.size > maxFileSize) {
      showMessage(`File "${file.name}" is too large (max 5MB)`, 'error');
      return;
    }

    // Validate file type
    const ext = file.name.split('.').pop().toLowerCase();
    if (!allowedExtensions.includes(ext)) {
      showMessage(`File type ".${ext}" is not allowed`, 'error');
      return;
    }

    // Check for duplicates
    if (uploadedFiles.some((f) => f.name === file.name && f.size === file.size)) {
      showMessage(`File "${file.name}" is already uploaded`, 'error');
      return;
    }

    // Add file to array
    uploadedFiles.push(file);
    renderUploadedFiles();
  });
}

// Format file size for display
function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

// Get file icon based on extension
function getFileIcon(filename) {
  const ext = filename.split('.').pop().toLowerCase();
  const icons = {
    pdf: '📄',
    doc: '📝',
    docx: '📝',
    jpg: '🖼️',
    jpeg: '🖼️',
    png: '🖼️',
  };
  return icons[ext] || '📎';
}

// Render uploaded files list
function renderUploadedFiles() {
  uploadedFilesList.innerHTML = '';

  if (uploadedFiles.length === 0) {
    uploadedFilesList.innerHTML = '';
    return;
  }

  const filesContainer = document.createElement('div');
  filesContainer.className = 'files-count';
  filesContainer.innerHTML = `✓ ${uploadedFiles.length} file${uploadedFiles.length !== 1 ? 's' : ''} added`;
  uploadedFilesList.appendChild(filesContainer);

  uploadedFiles.forEach((file, index) => {
    const fileItem = document.createElement('div');
    fileItem.className = 'file-item';

    const fileInfo = document.createElement('div');
    fileInfo.className = 'file-item-name';

    const icon = document.createElement('div');
    icon.className = 'file-item-icon';
    icon.textContent = getFileIcon(file.name);

    const info = document.createElement('div');
    info.className = 'file-item-info';

    const name = document.createElement('div');
    name.className = 'file-item-filename';
    name.textContent = file.name;

    const size = document.createElement('div');
    size.className = 'file-item-size';
    size.textContent = formatFileSize(file.size);

    info.appendChild(name);
    info.appendChild(size);
    fileInfo.appendChild(icon);
    fileInfo.appendChild(info);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'file-item-remove';
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', () => {
      uploadedFiles.splice(index, 1);
      renderUploadedFiles();
    });

    fileItem.appendChild(fileInfo);
    fileItem.appendChild(removeBtn);
    uploadedFilesList.appendChild(fileItem);
  });
}

// =====================
// FORM SUBMISSION
// =====================

if (parentApplicationForm) {
  parentApplicationForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const application = {
      childName: document.getElementById('childName').value.trim(),
      dob: document.getElementById('dob').value,
      parentName: document.getElementById('parentName').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      email: document.getElementById('email').value.trim(),
      className: document.getElementById('className').value.trim(),
      address: document.getElementById('address').value.trim(),
      message: document.getElementById('message').value.trim(),
      documents: uploadedFiles.length > 0 ? uploadedFiles.map((f) => ({
        name: f.name,
        size: f.size,
        type: f.type,
      })) : [],
      submittedAt: new Date().toISOString(),
    };

    // Add to database
    if (window.schoolDB) {
      window.schoolDB.addApplication(application);
    }

    // Reset form and files
    parentApplicationForm.reset();
    uploadedFiles = [];
    renderUploadedFiles();

    // Show success message
    showMessage(
      'Application submitted successfully! The school admin will review it shortly.',
      'success'
    );

    // Scroll to message
    setTimeout(() => {
      formMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  });
}

// Show form message
function showMessage(message, type = 'success') {
  if (formMessage) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
  }
}

// Clear message after 5 seconds
if (formMessage) {
  formMessage.addEventListener('click', () => {
    formMessage.style.display = 'none';
  });
}
