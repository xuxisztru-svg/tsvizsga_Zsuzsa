// Egyszerű log decorator - kiírja hogy ki kér étkezést
export function LogMeal(target, propertyKey, descriptor) {
    const original = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`[ÉTKEZÉS] ${this.name} - étkezés igénylés rögzítve`);
        return original.apply(this, args);
    };
    return descriptor;
}
