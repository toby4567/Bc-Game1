export default function Malian(props) {
    const name = props.name;
    const mage = props.mage;
    const lace = props.lace;    
    return (
        <div>
            <h1>
                Welcome to the Game! {name}
            </h1>
            <h1>
                You are {mage} years old.
            </h1>
            <h3>
                You will be fighting in {lace}.
            </h3>
        </div>
    );
}

