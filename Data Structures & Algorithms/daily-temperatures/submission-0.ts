class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        const result: number[] = new Array(temperatures.length).fill(0);
        const len: number = temperatures.length - 1;
        const stack: number[] = [];
        
        for(let i = 0; i <= len; i++) {
            while(stack.length > 0 && temperatures[i] > temperatures[stack[stack.length-1]]) {
                const lastIndex = stack.pop();
                result[lastIndex] = i - lastIndex;
            }
            stack.push(i);
        }

        return result
    }
}
