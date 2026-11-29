# Original version below:

# 1.5.1

1.5.1 is a collection of assignment answers that is relevent to the 1.5 chapter in web development. It is based on having one html file with access to the other html files being easy as you can navigate through them by the nav bar.

## 1.5.1

This assignment is complete. It features a singular button that when clicked, displays some information below it that was previously hidden from view. 

## 1.5.2

This assignment is complete. It features 2 buttons and an input area. When the user clicks the green button, a new element is added (appended) to the list of items. When the red button is pressed, it will remove the last element from the list. When the text for an element is pressed, it will turn gray, signalling that it is marked. One potential improvement for the list is adding a button next to every text element than when pressed, removes the specific element instead of having to remove all the list elements after the completed element. Or add a click detection that detects if the user presses right click over the element, it is automatically removed. 

## 1.5.3-1.5.6 and 1.5.8

These assignments are currently incomplete, as I had to focus my efforts on making the calculator function accordingly. I could complete them for you if you wish that I also hand them in. Otherwise, they may stay incomplete. 

## 1.5.7

This is the main project for the 1.5.x assingments. It is a functional basic calculator. The design is decent (though I used AI for the final verison of it's css). It functions well and has support for the basic four mathematical operations but also some other features, like the root of, pi, to the power of and parenthesis. There is a known issue with the calculator as not closing the parenthesis afterwards results in an error. So there is room for improvement in that aspect with the potential to add an auto closing feature to it. Another issue is that the user can press the equal button musltiple times, resulting in an endless stream of error lines. I could fix that as well by clearing the previous operation and only keeping the result of the operation (or error). This limitation may stay for this version. 

The design of the calculator is a bit unique, as instead of having a simple input field that allowes the user to press a keyboard key to simply input what they want to add, I made it so that you have to use the buttons on the calculator to imput the wanted value (though I suppos that I could add an event listener that detects when the user presses a key, and if that key is, for example 1, it will trigger the addNumber function for the value of the button pressed. I might add it. This feature may be implemented in a future version.). Also, the reason for it being called addNumber was due to it's original purpose being to add the number for button it was associated with. But I later realized that it could be used for all of the expressions. But by then, updating the name for all of the expressions would be too tedious, so I kept the original name despite it's use being changed. The perks of keeping the display for the operation as a list and not a string is that I can display the operation with the symbols of the buttons, and not for example the rootof as Math.sqrt for example (even though you could probably fix it really easily as well if you wanted to). It also made the delete button really easy to fix, as it just means removing the last element of the list, and the clear was just cleaning out the entire list. It also addad a layer of protection against the user inputing letters into the function. But some downsides for it being a list is that it added a layer of complexity for the calc button, as it had to loop though the list and convert the relevant symbols into a string to calculate it's value. Though it was simple to implement. It is also that the user needs to use the buttons that are built in to the calculator and can't freely input the values from their keyboard (but it can still be done by implementing the fix I mentioned earlier I think). 

## The code behind the calculator

### init()

Firstly, there is the init() function. It serves to initialize the functionality of the calculator's buttons. The functions is called once the webpage has finished loading by the bottom of the with the window.onload = init function. 

It uses document.getElementById() to access the button it is associated with by it's unique ID. It then assigns it an event handler by using the onclick property. It makes it so that the correct function is executed when the corrosponding button is clicked. 

Most of the buttons are assosiated with the addNumber() function (I will explain it soon). Essentially, it adds a number or mathemiatical symbol to the display area. But there are some other buttons with different functions attached. Those being removeLastChild(), removeAllChild() and calcSum(). 

### addNumber(event)

One of the most important functions is the addNumber(event). 
It starts by creating a variable called value and assigns it the text content of the assosiated button by using event.currentTarget.textContent.

Afterwards, it creates a variable that is called displayCalc and assings it the value of the element with the ID answer. It is the display area for the mathematical function. 

It then creates an element called newElement with document.createElement("p"). Reason as for choosing p and not an actual correct list element is due to wanting to avoid those dots or numbers that would otherwise get in the way. And I still choose to call it a list and not a div due to it essentially serving as a list. 

It later assigns a value to the newElement with newElemen.textContent = value. It sets the text of the new element to the value. 

Afterwards, it appends the new child element to the list asociated displayCalt. 

### removeLastChild()

It works by making the list that the element will be removed from be called removee. It later uses the .removeChild function to remove the last child element. 

### removeAllChild()

Same as removeLastChild for the removee. But instead of using removeChild, it uses replaceChildren to replace them with nothing. 

### calcSum()

This function has 3 different parts, the creation of different varibels, the the loop that converts the list of elements into a string that will be used for calculations and finally the try except segment that appends the final value to the expression and history. 

#### Creation

It starts by creating some elements for the list of values, the history list as well as an empty list of values and an empty string. 

Afterwards, there is a for ... of loop that iterates through all the child elements that are contained within the the answer list. The text content of each current child element is retrieved by the textContent property and appends to the values list by using a push() method. 

#### The loop

The loop consists of for(let x = 0; x < values.length; x++). What it does is loop through the values list when x is less than the full length of the list. Through every iteration, the value of x is increased by 1. 

For every value of x, it checks if x is a mathematical symbol or not. If it is, then it is converted to the correspnding mathematical value that can later be calculated with the eval() function. If it isn't a special character, the value of x is simply added to the string known as expression without being changed. 

#### Try except

This part is contained within a try except (catch error) segment that is designed to calculate the value of the expression and afterwards append it to the end of the calculation, but also the entire mathematical expression to the history segment. 

##### Try

First, for the try part, it assigns result as eval(expression). It calculates the value of expression and makes it be in the variable called result. Afterwards, a new element by the name newElement is created with createElement(). 

Afterwards, the new element is assigned to have the textContent be equal to = and result. Reson for the = beforehand is to make the final visual part show clearly what it equals. Afterwards, it is appended to the answer list that is the visual expression. 

For the next part, the push() method is used to update the values array by appending the text content of newElement so that all parts of the complete mathematical expression is included. 

Afterwards, we loop though the values array again and add the different values of it to the empty string called historyToAdd. When that is complete, a new element is created and it's text content is assigned to be the string rrsulting of the loop. Afterwards, that expression is appended to the history segment to be displayed. 

##### Except

When an error is detected in the try segment, Invalid operation is being printed in the console log. Afterwards, a new element is created and it's text content is assinged to be Error. Afterwards, that is appended to the calculation area. 

# AI version (ignore)

I used AI to fix smaller spelling mistakes and to restructure the text itself to be more easily readable. If you want the original version of the css, remove the comment from these:
/*.lower > button:hover {
    background: var(--accent-hover);
}

.parenthesis > button:hover {
    background: var(--accent-hover);
} */
And remove the lines at the bottom that are stated to be AI generated to make it look better.

# 1.5.x

1.5.x is a collection of assignment answers that are relevant to the 1.5 chapter in web development. It is based on having one HTML file from which the other HTML files can easily be accessed by navigating through the navigation bar.

## 1.5.1

This assignment is complete. It features a single button that, when clicked, displays some information below it that was previously hidden from view.

## 1.5.2

This assignment is complete. It features two buttons and an input area. When the user clicks the green button, a new element is added (appended) to the list of items. When the red button is pressed, it removes the last element from the list. When the text of an element is pressed, it turns gray, signaling that it is marked.

One potential improvement for the list is adding a button next to every text element that, when pressed, removes the specific element instead of having to remove all the list elements after the completed element. Alternatively, I could add click detection that automatically removes an element if the user right-clicks on it.

## 1.5.3–1.5.6 and 1.5.8

These assignments are currently incomplete, as I had to focus my efforts on making the calculator function accordingly.

## 1.5.7

This is the main project for the 1.5.x assignments. It is a functional basic calculator. The design is decent (though I used AI for the final version of its CSS). It functions well and has support for the four basic mathematical operations, but also some other features, such as square roots, pi, exponentiation and parentheses.

There is a known limitation with the calculator, as not closing the parentheses results in an error. There is room for improvement in that aspect, with the potential to add an automatic closing feature. Another issue is that the user can press the equal button multiple times, resulting in an endless stream of error messages. I could fix that as well by clearing the previous operation and only keeping the result of the operation (or error). This limitation may remain in this version.

The design of the calculator is a bit unique, as instead of having a simple input field that allows the user to press a keyboard key to input what they want to add, I made it so that the user has to use the buttons on the calculator to input the desired value. Though I suppose that I could add an event listener that detects when the user presses a key, and if that key is, for example, 1, it could trigger the `addNumber()` function by simulating a click on the corresponding button. This feature may be implemented in a future version.

The reason for the function being called `addNumber()` was that its original purpose was to add the number associated with the button. However, I later realized that it could be used for all mathematical symbols. By then, updating the name for all the associated buttons seemed too tedious, so I kept the original name despite its purpose having changed.

The advantage of keeping the display for the operation as a list rather than a string is that I can display the operation using the symbols of the buttons, rather than, for example, displaying a square root as `Math.sqrt` (even though this could probably be fixed quite easily with a string-based approach as well).

It also made the delete button really easy to implement, as it simply involves removing the last element of the list, while the clear button simply clears the entire list. It also added a layer of input restriction by preventing the user from directly entering letters into the calculator.

However, one downside of using a list is that it added a layer of complexity to the calculation function, as it had to loop through the list and convert the relevant symbols into a string to calculate its value. Though this was relatively simple to implement.

Another downside of the current implementation is that the user needs to use the buttons built into the calculator and cannot freely input values using their keyboard. However, this could still be achieved by implementing the feature I mentioned earlier.

## The code behind the calculator

### init()

Firstly, there is the `init()` function. It serves to initialize the functionality of the calculator's buttons. The function is called once the webpage has finished loading through the `window.onload = init` assignment at the bottom of the JavaScript file.

It uses `document.getElementById()` to access each button through its unique ID. It then assigns an event handler to the button using the `onclick` property. This ensures that the correct function is executed when the corresponding button is clicked.

Most of the buttons are associated with the `addNumber()` function (which I will explain soon). Essentially, it adds a number or mathematical symbol to the display area. However, there are some other buttons with different functions attached to them, those being `removeLastChild()`, `removeAllChild()` and `calcSum()`.

### addNumber(event)

One of the most important functions is `addNumber(event)`.

It starts by creating a variable called `value` and assigning it the text content of the associated button using `event.currentTarget.textContent`.

Afterwards, it creates a variable called `displayCalc` and assigns it a reference to the element with the ID `answer`. This is the display area for the mathematical expression.

It then creates an element called `newElement` using `document.createElement("p")`. The reason for choosing a paragraph element instead of a proper list item was to avoid the dots or numbers that would otherwise get in the way. I still chose to use a list rather than a `div` because it essentially serves as a list. However, using proper list items and removing their bullet points through CSS would have been a more appropriate solution.

It then assigns a value to `newElement` using `newElement.textContent = value`. This sets the text content of the new element to the value retrieved from the button.

Afterwards, it appends the new child element to the list associated with `displayCalc`.

### removeLastChild()

It works by assigning a reference to the list from which the element will be removed to a variable called `removee`. It then uses the `removeChild()` method together with the `lastChild` property to remove the last child of the list.

### removeAllChild()

The creation of the `removee` variable is the same as in `removeLastChild()`. However, instead of using `removeChild()`, it uses `replaceChildren()` without any arguments to replace all the existing child elements with nothing, effectively clearing the entire list.

### calcSum()

This function has three different parts: the creation of different variables and the collection of values, the loop that converts the list of elements into a string that will be used for calculations, and finally the `try...catch` segment that appends the final value to the expression and adds the complete expression to the history.

#### Creation

It starts by creating variables containing references to the answer list and the history list, as well as an empty array of values and an empty string.

Afterwards, there is a `for...of` loop that iterates through all the child elements contained within the answer list. The text content of each child element is retrieved using the `textContent` property and appended to the `values` array using the `push()` method.

#### The loop

The loop consists of `for(let x = 0; x < values.length; x++)`. What it does is loop through the `values` array for as long as `x` is less than the full length of the array. During every iteration, the value of `x` is increased by 1.

For every value of `x`, it checks whether `values[x]` is one of the specified mathematical symbols. If it is, the corresponding JavaScript representation of that symbol is appended to the string so that the expression can later be evaluated using the `eval()` function.

If it is not one of the specified symbols, the value of `values[x]` is simply added to the string known as `expression` without being changed.

#### Try...catch

This part is contained within a `try...catch` segment that is designed to calculate the value of the expression and afterwards append the result to the end of the calculation, as well as append the entire mathematical expression, including its result, to the history segment. It also handles any errors that occur within the `try` segment.

##### Try

For the `try` part, it first assigns `result` the value returned by `eval(expression)`. This calculates the value of the expression and stores it in the variable called `result`. Afterwards, a new element by the name of `newElement` is created using `createElement()`.

The text content of the new element is then assigned to be an equal sign followed by the result. The reason for the equal sign beforehand is to make the final visual expression clearly show what it equals. Afterwards, the new element is appended to the answer list, which represents the visual expression.

For the next part, the `push()` method is used to update the `values` array by appending the text content of `newElement` so that all parts of the complete mathematical expression, including the result, are included.

Afterwards, we loop through the `values` array again and add its different values to the initially empty string called `historyToAdd`. When that is complete, a new element is created and its text content is assigned to be the string resulting from the loop, followed by a comma. Afterwards, that element is appended to the history segment to be displayed.

##### Catch

When an error occurs in the `try` segment, `Invalid operation` is printed in the console log. Afterwards, a new element is created and its text content is assigned to be `Error`. Finally, that element is appended to the calculation area.

### Calculator summary

The calculator is a functional, button-based calculator that supports the four basic mathematical operations, as well as square roots, exponentiation, pi and parentheses. It uses event handlers to execute the corresponding functions when buttons are clicked and DOM manipulation to display the mathematical expression as individual HTML elements.

When a calculation is performed, the text content of these elements is stored in an array. The mathematical symbols are then converted into a JavaScript-compatible expression, which is evaluated using `eval()`. The result is appended to the display, and the complete expression is added to the calculation history. A `try...catch` statement is used to handle potential errors.

Overall, the calculator functions as intended, although there is room for improvement regarding keyboard input, automatic closing of parentheses and handling repeated presses of the equal button. The project demonstrates the use of event handlers, DOM manipulation, arrays, loops, conditional statements and error handling in JavaScript.