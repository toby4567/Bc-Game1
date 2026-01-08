import {useState} from "react";
export default function Welcome(props) {
    const name = props.name;
    const [greeting, setGreeting] = useState(name); 
    // const mage = props.mage;
    // const lace = props.lace;
  return (
    <div>
      <h1>
        Welcome to the Game! {name}
      </h1>

    </div>
  );
} 
// const Welcome = () => {}
