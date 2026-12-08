class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target: number, position: number[], speed: number[]): number {
        const fleets: number[] = [];

        const cars = position.map((pos, i) => [pos, speed[i]]);
        cars.sort((a, b) => b[0] - a[0]);

        const firstCarT = ((target - cars[0][0]) / cars[0][1]);
        fleets.push(firstCarT);
        cars.shift();

        for(const [pos, spd] of cars) {
            const t = ((target - pos) / spd);
            if(fleets.length && t > fleets[fleets.length - 1]) {
                fleets.push(t);
            }
        }

        return fleets.length;
    }
}
