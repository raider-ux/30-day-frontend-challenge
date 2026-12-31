
var hobbies = ['singing', 'dancing', 'sleeping', 'reading', 'gaming'];

// console.log(hobbies[0]);

hobbies.push("partying");
hobbies.pop();
hobbies[3] = "running"

for(let i=0; i<=9; i++) {
    console.log(i+1);
}

const LOOP_NUM = 7
for (let i=1; i<=12; i++) {
    console.log(i*LOOP_NUM)
};

for (const hobby of hobbies) {
    console.log(hobby);
}

let i = 5;
while (!i==0) {
    console.log(i);
    i--
}
console.log("GO");

let numbers = [1,2,3,4,5,6];
let total = 0;
numbers.forEach((value) => {
 total += value;
})
console.log("total: "+total)
