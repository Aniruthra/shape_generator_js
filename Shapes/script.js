document.getElementById('generateBtn').addEventListener('click', function() {
    // 1. Get current values from the inputs
    const shapeType = document.getElementById('shapeSelect').value;
    const count = parseInt(document.getElementById('shapeCount').value);
    const color = document.getElementById('shapeColor').value;
    const displayArea = document.getElementById('displayArea');

    // 2. Create a "batch" wrapper to keep this specific set together
    const batchGroup = document.createElement('div');
    batchGroup.style.display = 'contents'; // Ensures they still flow in a single line

    // 3. Loop to create the new shapes
    for (let i = 0; i < count; i++) {
        const shapeDiv = document.createElement('div');
        
        // Add classes for styling
        shapeDiv.classList.add('shape', shapeType);

        // Apply color (Triangles use borders, others use background)
        if (shapeType === 'triangle') {
            shapeDiv.style.borderBottomColor = color;
        } else {
            shapeDiv.style.backgroundColor = color;
        }

        // Add to the batch
        batchGroup.appendChild(shapeDiv);
    }

    // 4. Append the new batch to the existing display area (No clearing!)
    displayArea.appendChild(batchGroup);
});