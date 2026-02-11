function GreetingCard(props) {
    return (
        <div>
            <h2>Hello {props.children} </h2>
            <p>Welcome!</p>
        </div>
    )
}
export default GreetingCard