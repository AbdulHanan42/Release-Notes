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
// Remove releaseDateInput reference

    // Section counter
    let sectionCount = 0;

    // Remove release date handler since it's no longer used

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
        
        // Reset employee information fields
        document.getElementById('employeeName').value = '';
        document.getElementById('employeeID').value = '';
        document.getElementById('designation').value = '';
        document.getElementById('teamLeadName').value = '';
        document.getElementById('shift').value = '';
        document.getElementById('shiftInchargeName').value = '';
        
        // Reset shift summary fields
        document.getElementById('receiptNumber').value = '';
        document.getElementById('receiptComplete').value = '';
        document.getElementById('receiptIncomplete').value = '';
        document.getElementById('vehicleDispatched').value = '';
        document.getElementById('vehiclePending').value = '';
        document.getElementById('shiftSummary').value = '';
    }

    // Generate PDF from form data
    function generatePDF(data) {
        console.log('Generating PDF with data:', data); // Debug log

        // Function to sanitize HTML for PDF (allow basic formatting)
        function sanitizeHTML(html) {
            if (!html) return '';
            // Allow basic tags
            return html.replace(/<(?!\/?(b|i|u|strong|em|br|p|div)\b)[^>]*>/gi, '');
        }

        const pdfContent = `
            <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; background: white;">
                <h1 style="color: #0066cc; border-bottom: 2px solid #0066cc; padding-bottom: 10px; margin-bottom: 20px;">Shift Report</h1>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 30px; background: #e8f4f8; padding: 15px; border-radius: 5px; border-left: 4px solid #0066cc;">
                    <div><strong>Employee Name:</strong> ${data.employeeName || 'N/A'}</div>
                    <div><strong>Employee ID:</strong> ${data.employeeID || 'N/A'}</div>
                    <div><strong>Designation:</strong> ${data.designation || 'N/A'}</div>
                    <div><strong>Team Lead:</strong> ${data.teamLeadName || 'N/A'}</div>
                    <div><strong>Shift:</strong> ${data.shift ? 'Shift ' + data.shift : 'N/A'}</div>
                    <div><strong>Shift Incharge:</strong> ${data.shiftInchargeName || 'N/A'}</div>
                </div>
                
                <div style="margin-bottom: 30px; background: #f0f8ff; padding: 15px; border-radius: 5px; border-left: 4px solid #007bff;">
                    <h3 style="color: #007bff; margin-top: 0; margin-bottom: 10px;">Shift Summary</h3>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; color: #555;">
                        <div><strong>Total Receipts:</strong> ${data.shiftSummary.receiptNumber || 0}</div>
                        <div><strong>Receipts Complete:</strong> ${data.shiftSummary.receiptComplete || 0}</div>
                        <div><strong>Receipts Incomplete:</strong> ${data.shiftSummary.receiptIncomplete || 0}</div>
                        <div><strong>Vehicles Dispatched:</strong> ${data.shiftSummary.vehicleDispatched || 0}</div>
                        <div><strong>Vehicles Pending:</strong> ${data.shiftSummary.vehiclePending || 0}</div>
                    </div>
                    ${data.shiftSummary.shiftSummary ? `<div style="margin-top: 10px; line-height: 1.6;"><strong>Summary:</strong> ${data.shiftSummary.shiftSummary}</div>` : ''}
                </div>
                
                <div style="margin-bottom: 30px;">
                    <h2 style="color: #00c853; margin-bottom: 10px;">Description</h2>
                    <div style="line-height: 1.6; color: #555;">${sanitizeHTML(data.description) || 'No description provided.'}</div>
                </div>
                
                ${data.sections.map(section => `
                    <div style="margin-bottom: 30px; border-left: 4px solid #ff6633; padding-left: 15px;">
                        <h3 style="color: #ff6633; margin-bottom: 10px;">${section.title || 'Untitled Section'}</h3>
                        <div style="line-height: 1.6; color: #555;">${sanitizeHTML(section.description) || 'No description provided.'}</div>
                    </div>
                `).join('')}
                
                <div style="text-align: center; margin-top: 40px; color: #999; font-size: 12px;">
                    Generated on ${new Date().toLocaleString()}
                </div>
            </div>
        `;

        console.log('PDF Content HTML:', pdfContent); // Debug log

        // Create a temporary element to hold the content
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = pdfContent;
        tempDiv.style.position = 'absolute';
        tempDiv.style.top = '-10000px';
        tempDiv.style.left = '-10000px';
        tempDiv.style.width = '800px';
        tempDiv.style.opacity = '0';
        document.body.appendChild(tempDiv);

        console.log('Temp div content:', tempDiv.innerHTML); // Debug log

        // PDF options
        const options = {
            margin: 1,
            filename: `Shift-Report-${data.employeeID || 'Report'}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };

        // Generate and download PDF
        html2pdf().set(options).from(tempDiv).save().then(() => {
            // Remove temporary element
            document.body.removeChild(tempDiv);
            alert('PDF downloaded successfully!');
        }).catch(error => {
            console.error('PDF generation failed:', error);
            alert('Failed to generate PDF. Please try again.');
            document.body.removeChild(tempDiv);
        });
    }

    // Handle form submit
    function handleFormSubmit() {
        // Helper function to get content from contenteditable div
        function getContentFromEditor(elementId) {
            const element = document.getElementById(elementId);
            if (!element) {
                console.log(`Element not found: ${elementId}`);
                return '';
            }
            
            // Get innerHTML first (preserves formatting), fallback to textContent
            let content = element.innerHTML.trim();
            if (!content || content === '<br>') {
                content = element.textContent.trim();
            }
            console.log(`Content from ${elementId}:`, content);
            return content;
        }

        const formData = {
            employeeName: document.getElementById('employeeName').value,
            employeeID: document.getElementById('employeeID').value,
            designation: document.getElementById('designation').value,
            teamLeadName: document.getElementById('teamLeadName').value,
            shift: document.getElementById('shift').value,
            shiftInchargeName: document.getElementById('shiftInchargeName').value,
            description: getContentFromEditor('description'),
            shiftSummary: {
                receiptNumber: document.getElementById('receiptNumber').value || 0,
                receiptComplete: document.getElementById('receiptComplete').value || 0,
                receiptIncomplete: document.getElementById('receiptIncomplete').value || 0,
                vehicleDispatched: document.getElementById('vehicleDispatched').value || 0,
                vehiclePending: document.getElementById('vehiclePending').value || 0,
                shiftSummary: document.getElementById('shiftSummary').value
            },
            sections: []
        };

        // Collect section data
        const sections = document.querySelectorAll('.section-item');
        console.log(`Found ${sections.length} sections`);
        
        sections.forEach((section) => {
            const sectionNum = section.getAttribute('data-section');
            console.log(`Processing section with data-section: ${sectionNum}`);
            
            const sectionTitle = document.getElementById(`sectionTitle${sectionNum}`);
            const sectionDesc = document.getElementById(`sectionDescription${sectionNum}`);
            
            console.log(`Section title element:`, sectionTitle);
            console.log(`Section desc element:`, sectionDesc);
            
            if (sectionTitle && sectionDesc) {
                const sectionData = {
                    title: sectionTitle.value,
                    description: getContentFromEditor(`sectionDescription${sectionNum}`)
                };
                console.log(`Section data:`, sectionData);
                formData.sections.push(sectionData);
            } else {
                console.log(`Missing elements for section ${sectionNum}`);
            }
        });

        console.log('Form Data:', formData); // Debug log

        // Generate and download PDF
        generatePDF(formData);

        // Clear the form after submission
        clearForm();
    }
}
