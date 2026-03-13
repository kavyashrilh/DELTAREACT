function doSomething(){
    console.log(" btn was clicked")
}
function handleHover(){
    console.log("hover")
}
export default function Button(){
    return(
        <div><button onClick={doSomething}>Click me!</button>
        <p onMouseOver={handleHover}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Recusandae asperiores nulla hic, nam voluptatem ratione saepe facilis quis. Officiis rem nostrum possimus aperiam ex velit nobis sapiente nemo veritatis ipsam?</p>
        </div>
    );
}