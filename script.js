// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {
    // Initialize the form
    initializeForm();
});

function initializeForm() {
    // Get form elements
    const form = document.getElementById('releaseForm');
    const addSectionBtn = document.getElementById('addSectionBtn');
    const dynamicSections = document.getElementById('dynamicSections');
    const clearBtn = document.querySelector('.btn-clear');
    const description = document.getElementById('description');
    const releaseDateInput = document.getElementById('releaseDate');

    // Section counter
    let sectionCount = 0;

    // Release date change handler
    releaseDateInput.addEventListener('change', function () {
        console.log('Release Date selected:', this.value);
    });

    // Editor toolbar functionality
    initializeEditor();

    // Add section button click handler
    addSectionBtn.addEventListener('click', function () {
        addNewSection();
        updateSectionsHeader();
    });

    // Clear button click handler
    clearBtn.addEventListener('click', function () {
        if (confirm('Are you sure you want to clear all fields?')) {
            clearForm();
        }
    });

    // Form submit handler
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        handleFormSubmit();
    });

    // File upload click handler
    const fileUpload = document.querySelector('.file-upload');
    fileUpload.addEventListener('click', function () {
        // Create a hidden file input
        const input = document.createElement('input');
        input.type = 'file';
        input.onchange = function (e) {
            const fileName = e.target.files[0]?.name;
            if (fileName) {
                fileUpload.querySelector('span').textContent = fileName;
            }
        };
        input.click();
    });

    // Add new section
    function addNewSection() {
        sectionCount++;

        const sectionHTML = `
            <div class="section-item" data-section="${sectionCount}">
                <div class="form-group">
                    <label for="sectionTitle${sectionCount}">Section Title</label>
                    <input type="text" id="sectionTitle${sectionCount}" placeholder="Enter Release Title">
                </div>
                
                <div class="form-group">
                    <label for="sectionDescription${sectionCount}">Section Description</label>
                    <div class="editor-toolbar">
                        <button type="button" class="toolbar-btn" data-command="bold"><strong>B</strong></button>
                        <button type="button" class="toolbar-btn" data-command="italic"><em>I</em></button>
                        <button type="button" class="toolbar-btn" data-command="underline"><u>U</u></button>
                        <button type="button" class="toolbar-btn" data-command="strikethrough"><s>S</s></button>
                        <select class="toolbar-select" data-command="formatBlock">
                            <option value="p">Normal</option>
                            <option value="h1">Heading 1</option>
                            <option value="h2">Heading 2</option>
                            <option value="h3">Heading 3</option>
                        </select>
                        <button type="button" class="toolbar-btn highlight-btn" data-command="hiliteColor">A</button>
                        <button type="button" class="toolbar-btn" data-command="insertUnorderedList">•</button>
                        <button type="button" class="toolbar-btn" data-command="insertOrderedList">1.</button>
                        <button type="button" class="toolbar-btn" data-command="justifyLeft">≡</button>
                        <button type="button" class="toolbar-btn" data-command="justifyCenter">≡</button>
                        <button type="button" class="toolbar-btn" data-command="justifyRight">≡</button>
                        <button type="button" class="toolbar-btn" data-command="indent">→</button>
                        <button type="button" class="toolbar-btn" data-command="outdent">←</button>
                        <button type="button" class="toolbar-btn" data-command="insertImage">🖼</button>
                        <button type="button" class="toolbar-btn" data-command="createLink">🔗</button>
                    </div>
                    <div id="sectionDescription${sectionCount}" class="editor-content" contenteditable="true"></div>
                </div>
                
                <div class="form-group">
                    <div class="file-upload section-file-upload">
                        <span>Select file to upload</span>
                    </div>
                </div>
            </div>
        `;

        dynamicSections.insertAdjacentHTML('beforeend', sectionHTML);

        // Initialize editor for the new section
        const newSection = dynamicSections.lastElementChild;
        initializeSectionEditor(newSection);

        // Add file upload handler for the new section
        const sectionFileUpload = newSection.querySelector('.section-file-upload');
        sectionFileUpload.addEventListener('click', function () {
            const input = document.createElement('input');
            input.type = 'file';
            input.onchange = function (e) {
                const fileName = e.target.files[0]?.name;
                if (fileName) {
                    sectionFileUpload.querySelector('span').textContent = fileName;
                }
            };
            input.click();
        });
    }

    // Update sections header
    function updateSectionsHeader() {
        const sectionsHeader = document.querySelector('.sections-header span');
        const sections = document.querySelectorAll('.section-item');

        if (sections.length === 0) {
            sectionsHeader.textContent = 'No Sections';
        } else if (sections.length === 1) {
            sectionsHeader.textContent = '1 Section';
        } else {
            sectionsHeader.textContent = `${sections.length} Sections`;
        }
    }

    // Initialize main editor
    function initializeEditor() {
        const toolbar = document.querySelector('.editor-toolbar');
        const toolbarBtns = toolbar.querySelectorAll('.toolbar-btn');
        const toolbarSelects = toolbar.querySelectorAll('.toolbar-select');

        toolbarBtns.forEach(btn => {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                const command = this.getAttribute('data-command');

                if (command === 'hiliteColor') {
                    document.execCommand(command, false, 'yellow');
                } else if (command === 'insertImage') {
                    const url = prompt('Enter image URL:');
                    if (url) document.execCommand(command, false, url);
                } else if (command === 'createLink') {
                    const url = prompt('Enter link URL:');
                    if (url) document.execCommand(command, false, url);
                } else {
                    document.execCommand(command, false, null);
                }

                description.focus();
            });
        });

        toolbarSelects.forEach(select => {
            select.addEventListener('change', function () {
                const command = this.getAttribute('data-command');
                document.execCommand(command, false, this.value);
                description.focus();
            });
        });
    }

    // Initialize section editor
    function initializeSectionEditor(section) {
        const toolbar = section.querySelector('.editor-toolbar');
        const editor = section.querySelector('.editor-content');
        const toolbarBtns = toolbar.querySelectorAll('.toolbar-btn');
        const toolbarSelects = toolbar.querySelectorAll('.toolbar-select');

        toolbarBtns.forEach(btn => {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                const command = this.getAttribute('data-command');

                if (command === 'hiliteColor') {
                    document.execCommand(command, false, 'yellow');
                } else if (command === 'insertImage') {
                    const url = prompt('Enter image URL:');
                    if (url) document.execCommand(command, false, url);
                } else if (command === 'createLink') {
                    const url = prompt('Enter link URL:');
                    if (url) document.execCommand(command, false, url);
                } else {
                    document.execCommand(command, false, null);
                }

                editor.focus();
            });
        });

        toolbarSelects.forEach(select => {
            select.addEventListener('change', function () {
                const command = this.getAttribute('data-command');
                document.execCommand(command, false, this.value);
                editor.focus();
            });
        });
    }

    // Clear form
    function clearForm() {
        form.reset();
        description.innerHTML = '';
        dynamicSections.innerHTML = '';
        sectionCount = 0;
        updateSectionsHeader();

        // Reset file upload text
        document.querySelector('.file-upload span').textContent = 'Select file to upload';
    }

    // Handle form submit
    function handleFormSubmit() {
        const formData = {
            title: document.getElementById('title').value,
            releaseNumber: document.getElementById('releaseNumber').value,
            tag: document.getElementById('tag').value,
            releaseDate: document.getElementById('releaseDate').value,
            description: description.innerHTML,
            sections: []
        };

        // Collect section data
        const sections = document.querySelectorAll('.section-item');
        sections.forEach((section, index) => {
            const sectionNum = index + 1;
            formData.sections.push({
                title: document.getElementById(`sectionTitle${sectionNum}`).value,
                description: document.getElementById(`sectionDescription${sectionNum}`).innerHTML
            });
        });

        console.log('Form Data:', formData);
        alert('Form submitted! Check console for data.');
    }
}
