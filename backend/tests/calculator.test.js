import { add, subtract, multiply, divide } from "../utils/calculator.js";
// Group related test cases
describe("Calculator testing", () => {
    test("should add two numbers", () => {
        expect(add(10, 20)).toBe(30);
    });
    test("should subtract two numbers", () => {
        expect(subtract(20, 10)).toBe(10);
    });
    test("should multiply two numbers", () => {
        expect(multiply(10, 20)).toBe(200);
    });
    test("should divide two numbers", () => {
        expect(divide(20, 10)).toBe(2);
    });
     test("should modulus two numbers", () => {
        expect(divide(20, 10)).toBe(2);
     });    
});