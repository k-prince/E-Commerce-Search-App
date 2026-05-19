/**
 *  create a react js application with the name my-react-app using vite, you can use the following command in your terminal, make sure you have node.js installed in your system and npm is also installed, 
 * then run the following command to create a new react app using vite, it will create a new folder with the name my-react-app and set up the react application for you, 
 * you can then navigate to that folder and start the development server to see your app in action
 * 
 * npm create vite@latest my-react-app -- --template react
 * 
 * npm run dev       // to start the development server
 * 
 * Dummy JSON data for products: https://dummyjson.com/docs/products#products-search
 * Debouncing understanding: https://web.archive.org/web/20220117092326/http://demo.nimius.net/debounce_throttle/
 */
import React, {useState, useEffect, useRef} from 'react';

async function fetchProducts(query) {
    console.log("query", query);
    const res = await fetch(`https://dummyjson.com/products/search?q=${query}`);
    const data = await res.json();
    // console.log(data);
    return data;
}

const AutoSuggestion = () => {

    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]); // state variable holds the data and survive the re-render, changes make to result whole UI component get evaluated
    const timerIdRef = useRef(); // useRef is a hook that allows us to create a mutable ref object that persists for the lifetime of the component, it can be used to store a value that does not cause a re-render when it changes, in this case we can use it to store the id of the timeout, so that we can clear the timeout when user types fast and set a new timeout

    // useEffect is executed when it is mounted first time and then whenever the query changes, 
    // it is a hook that allows us to perform side effects in function components, it takes a function as an argument and this 
    // function will be executed after the component is rendered, it also takes a second argument which is an array of dependencies, 
    // if any of the dependencies change, the effect will be re-run, in this case we are passing query as a dependency, so whenever query changes, 
    // the effect will be re-run and make an API call to fetch products based on the new query
    useEffect(() => {
        async function makeApiCall() {
            if (query.trim().length === 0) {
                setResults([]);
                return;
            }
            const data = await fetchProducts(query);
            setResults(data.products);
        }
        // I can make an API call inside Use Effect
        makeApiCall()
    }, [query]);

    // let id = null; // Memory leak if AutoSuggestion gets reloaded due to some reason, the id variable will be re-initialized to null, so we can use useRef hook to store the id variable and it will persist across re-renders, but for simplicity we are using a normal variable here

    // Debounce logic: when user types in the input field, we want to wait for a certain amount of time before making an API call, so that we can avoid making too many API calls when user is typing fast, we can use setTimeout to achieve this, we can set a timeout when user types in the input field and clear the timeout when user types again before the timeout is completed, so that API call is made only when user stops typing for a certain amount of time, in this case we are using 500ms
    const inputChangeHandler = (event) => {
        clearTimeout(timerIdRef.current); // clear the previous timeout, if user is typing fast, it will clear the previous timeout and set a new one, so that API call is made only when user stops typing for 500ms
        timerIdRef.current = setTimeout(() => {
            setQuery(event.target.value); // samsung
        }, 500);        // If user types "s", then "sa", then "sam", then "sams", then "samsu", then "samsun", then "samsung" with less than 500ms gap between each keystroke, the API call will be made only once with the query "samsung" after 500ms of user stops typing, this is how debounce works and it helps in reducing the number of API calls and improving the performance of the application
    }

    return (
        <section className='container'> 
            <h1>E- Commerce: Auto Suggestion</h1>                
            <input type="text" onChange={inputChangeHandler} placeholder='Search Products' />
            <div>
                {results.map((product) => {
                    return (
                        <div key={product.id} className='product'>
                            <img src={product.thumbnail} />
                            <p>{product.description}</p>
                            <h5>Price: {product.price}</h5>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}

export default AutoSuggestion;