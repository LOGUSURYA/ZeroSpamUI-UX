export function calculateFinalPrice(price, taxPercentage) {
    const tax = price * taxPercentage;
    return price + tax;
}
// find error
