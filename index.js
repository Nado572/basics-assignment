function getMin(arr) {
    let min = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) min = arr[i];
    }
    return min;
}

function getSecondSmallest(arr) {
    let first = Infinity;
    let second = Infinity;
    for (const n of arr) {
        if (n < first) {
            second = first;
            first = n;
        } else if (n > first && n < second) {
            second = n;
        }
    }
    return second;
}

function containsValue(arr, target) {
    for (const n of arr) {
        if (n === target) {
            console.log("Yes");
            return;
        }
    }
    console.log("No");
}

function calculateEven(arr) {
    let sum = 0;
    for (const n of arr) {
        if (n % 2 === 0) sum += n;
    }
    return sum;
}

function assignGrades(scores) {
    let best = scores[0];
    for (const s of scores) {
        if (s > best) best = s;
    }
    for (let i = 0; i < scores.length; i++) {
        const s = scores[i];
        let grade;
        if (s >= best - 10) grade = "A";
        else if (s >= best - 20) grade = "B";
        else if (s >= best - 30) grade = "C";
        else if (s >= best - 40) grade = "D";
        else grade = "F";
        console.log(`Student ${i + 1} score is ${s} and grade is ${grade}`);
    }
}

function analyzeScores(scores) {
    let total = 0;
    for (const s of scores) total += s;
    const avg = total / scores.length;
    let above = 0;
    let below = 0;
    let equal = 0;
    for (const s of scores) {
        if (s > avg) above++;
        else if (s < avg) below++;
        else equal++;
    }
    console.log(`Above average: ${above}`);
    console.log(`Below average: ${below}`);
    console.log(`Equal average: ${equal}`);
}

function reverseArray(arr) {
    const out = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        out.push(arr[i]);
    }
    console.log(out.join(" "));
}

function getDistinctNumbers(arr) {
    const distinct = [];
    for (const n of arr) {
        if (!distinct.includes(n)) distinct.push(n);
    }
    console.log(`The number of distinct numbers is ${distinct.length}`);
    console.log(`The distinct numbers are: ${distinct.join(" ")}`);
}

function countGeneral(arr) {
    const counts = new Map();
    for (const n of arr) {
        counts.set(n, (counts.get(n) || 0) + 1);
    }
    for (const [num, count] of counts) {
        console.log(`${num}->${count}`);
    }
}

function selectionSort(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        let minIndex = i;
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] < arr[minIndex]) minIndex = j;
        }
        if (minIndex !== i) {
            const temp = arr[i];
            arr[i] = arr[minIndex];
            arr[minIndex] = temp;
        }
    }
    console.log(arr);
    return arr;
}

console.log(getMin([8, 0, 1, 5]));
console.log(getSecondSmallest([1, 9, 0, 5, 4, 2]));
containsValue([8, 0, 1, 5], 1);
console.log(calculateEven([1, 4, 2, 5, -1, 8]));
assignGrades([40, 55, 70, 58]);
analyzeScores([8, 5, 1, 3]);
reverseArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
getDistinctNumbers([1, 2, 3, 2, 1, 6, 3, 4, 5, 2]);
countGeneral([1, 2, 3, 1, 3, 6]);
selectionSort([1, 0, 3, 6, 2, 5]);
