export async function generatePassword(req,res)
{
    let { length , useCapital , useDigits , useSymbols} = req.body

    const upperCase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const lowerCase = 'abcdefghijklmnopqrstuvwxyz'
    const number = '0123456789'
    const symbools = '!@#$%^&*()_-=+|\:?/><~`{}[]'

    let word = lowerCase

    if (useCapital){word+=upperCase}
    if (useDigits){word+=number}
    if (useSymbols){word+=symbools}

    let password=''
    for (let i = 0; i < length; i++) 
    {
        let randomIndexForPassword = Math.floor(Math.random() * word.length)
        password += word[randomIndexForPassword]
    }

    res.status(200).json({password:password})
/*
    Math.random() gives a random number between 0 and 1.

Multiplying by word.length gives a random number between 0 and (length of word - 1).

Math.floor() makes it a whole number → valid index inside the string.

So this gives a random index for selecting a character from word.


Takes the character at that random index from word

Adds it to the password variable each loop.
*/

}