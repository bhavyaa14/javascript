let secretNum = Math.floor(Math.random() * 20) + 1

let score = 20

let highest = 0

function check() {

    let guess = document.querySelector('#number').value

    if (guess == secretNum) {

        document.querySelector('#secret').innerHTML = guess

        if (score > highest) {

            highest = score

            document.querySelector('#highest').innerText = highest
        }
    }

    else if (guess == "") {

        document.querySelector('#secret').innerHTML = "no number"

    }

    if (guess < secretNum) {

        if (score > 1) {

            document.querySelector('#secret').innerHTML = "Number is low"

            score--

            document.querySelector('#score').innerHTML = score

        }

    }

    else if (guess > secretNum) {

        if (score > 1) {

            document.querySelector('#secret').innerHTML = "Number is high"

            score--

            document.querySelector('#score').innerHTML = score

        }
    }
}