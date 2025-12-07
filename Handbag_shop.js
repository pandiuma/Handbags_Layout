const priceFilters = document.querySelectorAll('.price-filter');
const materialFilters = document.querySelectorAll('.material-filter');
const colorFilters = document.querySelectorAll('.color-filter');

function applyFilters() {
    let selectedPrice = document.querySelector('.price-filter:checked');

    let selectedMaterials = [...materialFilters]
        .filter(f => f.checked)
        .map(f => f.value);

    let selectedColors = [...colorFilters]
        .filter(f => f.checked)
        .map(f => f.value);
    products.forEach(product => {
        let price = Number(product.dataset.price);
        let material = product.dataset.material;
        let color = product.dataset.color;

        let priceMatch = true;
        if (selectedPrice) {
            let [min, max] = selectedPrice.value.split('-').map(Number);
            priceMatch = price >= min && price <= max;
        }
        let materialMatch = selectedMaterials.length === 0 ||
            selectedMaterials.includes(material);

        let colorMatch = selectedColors.length === 0 ||
            selectedColors.includes(color);

        product.style.display = (priceMatch && materialMatch && colorMatch)
            ? "block" : "none";
    });
}
priceFilters.forEach(f => f.addEventListener('change', applyFilters));
materialFilters.forEach(f => f.addEventListener('change', applyFilters));
colorFilters.forEach(f => f.addEventListener('change', applyFilters));
clearBtn.addEventListener('click', () => {
    priceFilters.forEach(f => f.checked = false);
    materialFilters.forEach(f => f.checked = false);
    colorFilters.forEach(f => f.checked = false);
    products.forEach(p => p.style.display = "block");
});