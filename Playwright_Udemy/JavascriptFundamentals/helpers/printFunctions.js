
export const printConsole = (Comment) => {
    console.log(Comment);
};

export function multiplyByThree (number){
    return number * 3;
}

export class MathOperations {
    square(number){
        return number * number;
    }
}

class printStatements {
    printFirstName(firstName){
        console.log(firstName);
    }

    prinSecondName(secondName){
        console.log(secondName);
    }
}

export  var ps = new printStatements();