function generatePDF(data) {
    console.log('Generating PDF with data:', data);

    function sanitizeHTML(html) {
        if (!html) return '';
        return html.replace(/<(?!\/?(b|i|u|strong|em|br|p|div)\b)[^>]*>/gi, '');
    }

    const pdfContent = `
        <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; background: white;">
            <h1 style="color: #0066cc; border-bottom: 2px solid #0066cc; padding-bottom: 10px;">
                Shift Report
            </h1>

            <div style="margin-bottom:20px">
                <strong>Employee Name:</strong> ${data.employeeName || 'N/A'} <br>
                <strong>Employee ID:</strong> ${data.employeeID || 'N/A'} <br>
                <strong>Designation:</strong> ${data.designation || 'N/A'} <br>
                <strong>Team Lead:</strong> ${data.teamLeadName || 'N/A'} <br>
                <strong>Shift:</strong> ${data.shift || 'N/A'} <br>
                <strong>Shift Incharge:</strong> ${data.shiftInchargeName || 'N/A'}
            </div>

            <div style="margin-bottom:20px">
                <h3>Shift Summary</h3>
                <strong>Total Receipts:</strong> ${data.shiftSummary.receiptNumber || 0}<br>
                <strong>Receipts Complete:</strong> ${data.shiftSummary.receiptComplete || 0}<br>
                <strong>Receipts Incomplete:</strong> ${data.shiftSummary.receiptIncomplete || 0}<br>
                <strong>Vehicles Dispatched:</strong> ${data.shiftSummary.vehicleDispatched || 0}<br>
                <strong>Vehicles Pending:</strong> ${data.shiftSummary.vehiclePending || 0}<br>
                <strong>Summary:</strong> ${data.shiftSummary.shiftSummary || ''}
            </div>

            <div style="margin-bottom:20px">
                <h3>Description</h3>
                ${sanitizeHTML(data.description)}
            </div>

            ${data.sections.map(section => `
                <div style="margin-bottom:20px">
                    <h3>${section.title || 'Untitled Section'}</h3>
                    ${sanitizeHTML(section.description)}
                </div>
            `).join('')}

            <div style="margin-top:30px;font-size:12px;color:#888">
                Generated on ${new Date().toLocaleString()}
            </div>

        </div>
    `;

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = pdfContent;

    tempDiv.style.position = 'fixed';
    tempDiv.style.top = '0';
    tempDiv.style.left = '0';
    tempDiv.style.width = '800px';
    tempDiv.style.background = 'white';
    tempDiv.style.zIndex = '-1';

    document.body.appendChild(tempDiv);

    const options = {
        margin: 0.5,
        filename: `Shift-Report-${data.employeeID || 'Report'}.pdf`,
        image: { type: 'jpeg', quality: 1 },
        html2canvas: {
            scale: 2,
            useCORS: true
        },
        jsPDF: {
            unit: 'in',
            format: 'letter',
            orientation: 'portrait'
        }
    };

    setTimeout(() => {
        html2pdf()
            .set(options)
            .from(tempDiv)
            .save()
            .then(() => {
                document.body.removeChild(tempDiv);
                alert("PDF Downloaded Successfully");

                // ✅ Clear form AFTER PDF generated
                clearForm();
            })
            .catch(err => {
                console.error("PDF Error:", err);
                document.body.removeChild(tempDiv);
            });

    }, 500);
}