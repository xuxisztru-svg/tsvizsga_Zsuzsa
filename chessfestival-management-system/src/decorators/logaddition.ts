// Egyszerű log decorator - kiírja hogy ki kér étkezést
export function LogMeal(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const original = descriptor.value;
    descriptor.value = function(...args: any[]) {
        console.log(`[ÉTKEZÉS] ${(this as any).name} - étkezés igénylés rögzítve`);
        return original.apply(this, args);
    };
    return descriptor;
}
