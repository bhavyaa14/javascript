text = "js is easy and js is powerful"

// find the unique words from the text given and add them to a array

result =[]

unique = new Set(text.split(" "))

for (i of unique){  // {"js","is","powerful"} of >> represent iteration using elements

    result.push(i)
}

console.log(result)