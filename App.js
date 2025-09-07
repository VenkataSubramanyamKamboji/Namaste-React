
const Parent = React.createElement("div",
    {id:"parent"},
    React.createElement("div",
        {id:"child"},
        [
            React.createElement("h1",
            {},"this is h1 !"),
            React.createElement("h2",
            {},"this is h2 !")]))



// const heading = React.createElement("h1",
//     {id:"heading", xyz:'abc'}, //props 
//     "Hello world from react --!");

const root = ReactDOM.createRoot(document.getElementById('root')); //<!--create a root in react-->
console.log(Parent);
root.render(Parent); 