// how many times each word appears

// {"javascript": 2,"is":2}

let text = "javascript is easy and javascript is powerful"

count = new Map()

words = text.split(" ")

for (let i of words){

    count.set(i,(count.get(i) || 0) + 1)
}

console.log(count)

// get the current count,if it not exist start from zero and add one