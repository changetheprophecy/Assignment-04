function  onlyCharacter( str ) 
{
    if(typeof str === "string")
    {
        let sentence = "";
        let arrays = str.trim().split(" ");
    
        for(let arr of arrays)
        {
            sentence += arr;
        }
        let output = sentence.toUpperCase();
        return output;
    }
    else
        return "Invalid";
}

