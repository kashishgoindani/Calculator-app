import React , {useState} from "react";
export default function Body(){
    const [display , setDisplay] = useState("");
    
    
    const calculate = (input) => 
    {
        try 
    {
        const tokens = input.split(/([+\-*/%])/).filter(Boolean); 

        let stack = [];
        let num = parseFloat(tokens[0]);

        for (let i = 1; i < tokens.length; i += 2) 
        {
            const op = tokens[i];
            let next = parseFloat(tokens[i + 1]);

            if (op === "%") 
            {
                next = next / 100;
            }
            if (op === "*") 
            {
                num *= next;
            }
            else if (op === "/") 
            {
                num /= next;
            }
            else if (op === "+") 
            {
                stack.push(num);
                num = next;
            }
            else if (op === "-") 
            {
                stack.push(num);
                num = -next;
            }
        }
        stack.push(num);

        return stack.reduce((a, b) => a + b, 0);
    } 
    catch 
    {
        return "Error";
    }
};

    const appendValue = (value) => {
        if (value === 'C'){
            setDisplay("");
        }
        else if (value === '=')
        {
            try
            {
                const result = calculate(display);
                setDisplay(result.toString());
            }

            catch
            {
                setDisplay("Error")
            }
        }

        else
        {
            setDisplay(display + value);
        }

    };

    return(
        <>
          <div id = "center">
            <h1>Calculator</h1>
            <textarea id="display" value = {display} placeholder="0"></textarea>
            <div>
                <button id = "double" onClick={() => appendValue('C')}>C</button>
                <button id = "op" onClick={() => appendValue('%')}>%</button>
                <button id = "op" onClick={() => appendValue('/')}>/</button>
            </div>
            
            <div>
                <button id = "num" onClick={() => appendValue('7')}>7</button>
                <button id = "num" onClick={() => appendValue('8')}>8</button>
                <button id = "num" onClick={() => appendValue('9')}>9</button>
                <button id = "op"  onClick={() => appendValue('*')}>*</button>
            </div>

            <div>
                <button id = "num" onClick= {() => appendValue('4')}>4</button>
                <button id = "num" onClick= {() => appendValue('5')}>5</button>
                <button id = "num" onClick= {() => appendValue('6')}>6</button>
                <button id = "op"  onClick= {() => appendValue('-')}>-</button>
            </div>
            
            <div>
                <button id = "num" onClick={ () => appendValue('1')}>1</button>
                <button id = "num" onClick={ () => appendValue('2')}>2</button>
                <button id = "num" onClick={ () => appendValue('3')}>3</button>
                <button id = "op"  onClick={ () => appendValue('+')}>+</button>
            </div>

            <div>
                <button id = "num" onClick= {() => appendValue('0')} >0</button>
                <button id = "num" onClick= {() => appendValue('.')}>.</button>
                <button id = "double" onClick={() => appendValue('=')} >=</button>
            </div>
            
          </div>
        </>
    );
}