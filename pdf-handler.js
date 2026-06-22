document.addEventListener('DOMContentLoaded', () => {
    // INSTANTIATE AND OPEN THE SANDBOX PDF SIMULATION PLATFORM
    const toolCards = document.querySelectorAll('.tool-card');
    const modal = document.getElementById('processingModal');
    const modalTitle = document.getElementById('modalToolTitle');
    const closeModalBtn = document.getElementById('closeModalBtn');
    
    // Modal Body State Elements
    const bodyInitial = document.getElementById('modalBodyInitial');
    const bodyWorking = document.getElementById('modalBodyWorking');
    const bodyDone = document.getElementById('modalBodyDone');
    
    // Interactive Modal Operations Action Nodes
    const processMockBtn = document.getElementById('processMockBtn');
    const downloadMockBtn = document.getElementById('downloadMockBtn');
    const fileInputField = document.getElementById('pdfFileInput');

    let processingActiveToolToken = "";

    // Register active layout listeners across the entire catalog block array
    toolCards.forEach(card => {
        card.addEventListener('click', () => {
            const currentLanguageContext = document.documentElement.getAttribute('lang') || 'en';
            processingActiveToolToken = card.querySelector('h3').getAttribute('data-en');
            const visualLocalizedTitle = card.querySelector('h3').getAttribute(`data-${currentLanguageContext}`);
            
            // Set Modal Heading Context Safely
            modalTitle.textContent = visualLocalizedTitle;
            resetModalPipelineStates();
            
            // Render modal structure container to screen viewport
            modal.classList.remove('hidden-element');
        });
    });

    closeModalBtn.addEventListener('click', () => {
        modal.classList.add('hidden-element');
    });

    // Dismiss modal safely if client interface background area triggers
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden-element');
        }
    });

    processMockBtn.addEventListener('click', () => {
        if (!fileInputField.value) {
            alert(document.documentElement.getAttribute('lang') === 'ar' ? "يرجى اختيار ملف صالح للمواصلة" : "Please specify or select a valid target file asset structure first.");
            return;
        }

        // Shift view execution status straight into active layout pipeline
        bodyInitial.classList.add('hidden-element');
        bodyWorking.classList.remove('hidden-element');

        // Simulate local browser context payload operation processing lifecycle
        setTimeout(() => {
            bodyWorking.classList.add('hidden-element');
            bodyDone.classList.remove('hidden-element');
        }, 2200); // Simulated async file buffer compression calculation wait time
    });

    downloadMockBtn.addEventListener('click', () => {
        // Construct standard programmatic document trigger download actions safely
        const simulatedMockBinaryContent = new Blob([`PDFCraft Client Output Build: System generated response mocking payload production processing loop logic context strings matching token signature: ${processingActiveToolToken}`], { type: 'text/plain' });
        const temporaryLinkElementContainer = document.createElement('a');
        
        temporaryLinkElementContainer.href = URL.createObjectURL(simulatedMockBinaryContent);
        temporaryLinkElementContainer.download = `${processingActiveToolToken.toLowerCase().replace(/ /g, "_")}_output_production_success.pdf`;
        
        document.body.appendChild(temporaryLinkElementContainer);
        temporaryLinkElementContainer.click();
        document.body.removeChild(temporaryLinkElementContainer);
    });

    function resetModalPipelineStates() {
        fileInputField.value = "";
        bodyInitial.classList.remove('hidden-element');
        bodyWorking.classList.add('hidden-element');
        bodyDone.classList.add('hidden-element');
    }
});