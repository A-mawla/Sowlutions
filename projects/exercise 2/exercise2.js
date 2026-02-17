const readXlsxFile = require('read-excel-file/node')

const schema = {
    id: {
        column: "id",
        type: Number,
        required: true
    },
    cardsuit: {
        column: "cardsuit",
        type: String
    },
    animalname: {
        column: "animalname",
        type: String
    },
    fruit: {
        column: "fruit",
        type: String
    },
    result: {
        column: "result",
        type: Boolean
    }

}

let filteredRows = [];


const probabilityToBeatBoss = async (card, animal, fruit) => {



    readXlsxFile('./prediction.xlsx', { schema }).then(({ rows, errors }) => {
        if (errors.length > 0) {
            console.error('Errors:', errors);
        } else {

            filteredRows = rows;

            // console.log('Filtered Rows:', filteredRows);
        }

        if (!card || !animal || !fruit) {
            return console.log("Please enter all the parameters");
        }
        if (typeof card !== 'string' || typeof animal !== 'string' || typeof fruit !== 'string') {
            return console.log("Please enter valid parameters");
        }
        if (card !== 'Hearts' && card !== 'Clubs' && card !== 'Diamonds' && card !== 'Spades' && card !== 'Joker') {
            return console.log("Invalid card suit");
        }
        if (animal !== 'Lion' && animal !== 'Fox' && animal !== 'Parrot' && animal !== 'Seal' && animal !== 'Snake') {
            return console.log("Invalid animal name");
        }
        if (fruit !== 'Apple' && fruit !== 'Bananas' && fruit !== 'Mango' && fruit !== 'Watermelon' && fruit !== 'Papaya') {
            return console.log("Invalid fruit");
        }
        let totalcount = 0;
        let truecount = 0;
        let falsecount = 0;
        for (let i = 0; i < filteredRows.length; i++) {
            if (filteredRows[i].cardsuit === card && filteredRows[i].animalname === animal && filteredRows[i].fruit === fruit) {
                totalcount++;
                if (filteredRows[i].result === true) {
                    truecount++;
                } else {
                    falsecount++;
                }
            }
        }
        const probability = truecount / totalcount;
        console.log(totalcount, truecount, falsecount);
        console.log((probability ? (probability * 100).toFixed(1) : 0) + '%');
        // console.log(filteredRows);

    }).catch(error => {
        console.error('Error reading Excel file:', error);
    });





}


probabilityToBeatBoss('Hearts', 'Lion', 'Mango');


